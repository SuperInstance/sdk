/**
 * Production harbor-daemon TCP integration.
 * Loom's harbor-daemon runs on port 8796 (TCP) + 8797 (HTTP health).
 */
import { Fleet } from './sdk.js';
import { createConnection } from 'net';
import { request } from 'http';
// ---------------------------------------------------------------------------
// Defaults
// ---------------------------------------------------------------------------
const DEFAULT_CONFIG = {
    host: '127.0.0.1',
    port: 8796,
    healthPort: 8797,
    timeoutMs: 5000,
};
// ---------------------------------------------------------------------------
// HarborBridge
// ---------------------------------------------------------------------------
export class HarborBridge {
    config;
    activeSockets;
    constructor(config) {
        this.config = { ...DEFAULT_CONFIG, ...config };
        this.activeSockets = new Set();
    }
    // ---- TCP helpers -------------------------------------------------------
    tcpSend(command) {
        return new Promise((resolve, reject) => {
            let socket;
            let settled = false;
            const cleanup = () => {
                if (socket) {
                    this.activeSockets.delete(socket);
                    socket.destroy();
                }
            };
            const timer = setTimeout(() => {
                if (settled)
                    return;
                settled = true;
                cleanup();
                reject(new Error(`Harbor TCP timeout after ${this.config.timeoutMs}ms`));
            }, this.config.timeoutMs);
            try {
                socket = createConnection({ host: this.config.host, port: this.config.port }, () => {
                    const line = JSON.stringify(command) + '\n';
                    socket.write(line);
                });
            }
            catch (err) {
                settled = true;
                clearTimeout(timer);
                reject(new Error(`Harbor connection failed: ${err.message}`));
                return;
            }
            this.activeSockets.add(socket);
            let buffer = '';
            socket.on('data', (chunk) => {
                buffer += chunk.toString('utf8');
                const nl = buffer.indexOf('\n');
                if (nl !== -1) {
                    if (settled)
                        return;
                    settled = true;
                    clearTimeout(timer);
                    cleanup();
                    const line = buffer.slice(0, nl);
                    try {
                        const parsed = JSON.parse(line);
                        resolve(parsed);
                    }
                    catch {
                        reject(new Error(`Harbor returned malformed JSON: ${line}`));
                    }
                }
            });
            socket.on('error', (err) => {
                if (settled)
                    return;
                settled = true;
                clearTimeout(timer);
                cleanup();
                reject(new Error(`Harbor TCP error: ${err.message}`));
            });
            socket.on('close', () => {
                if (settled)
                    return;
                settled = true;
                clearTimeout(timer);
                cleanup();
                reject(new Error('Harbor connection closed before response'));
            });
        });
    }
    // ---- HTTP health -------------------------------------------------------
    async health() {
        return new Promise((resolve, reject) => {
            const req = request({
                hostname: this.config.host,
                port: this.config.healthPort,
                path: '/health',
                method: 'GET',
                timeout: this.config.timeoutMs,
            }, (res) => {
                let body = '';
                res.on('data', (chunk) => { body += chunk.toString('utf8'); });
                res.on('end', () => {
                    try {
                        resolve(JSON.parse(body));
                    }
                    catch {
                        reject(new Error(`Harbor health returned malformed JSON: ${body}`));
                    }
                });
            });
            req.on('error', (err) => {
                reject(new Error(`Harbor health check failed: ${err.message}`));
            });
            req.on('timeout', () => {
                req.destroy();
                reject(new Error(`Harbor health timeout after ${this.config.timeoutMs}ms`));
            });
            req.end();
        });
    }
    // ---- Bottle operations -------------------------------------------------
    async sendBottle(bottle) {
        await this.tcpSend({
            action: 'send',
            bottle,
        });
    }
    async getBottle(uuid) {
        const res = await this.tcpSend({
            action: 'get',
            uuid,
        });
        return res.bottle ?? null;
    }
    async listBySender(sender) {
        const res = await this.tcpSend({
            action: 'list',
            filter: 'sender',
            sender,
        });
        return res.bottles ?? [];
    }
    async listUndelivered() {
        const res = await this.tcpSend({
            action: 'list',
            filter: 'undelivered',
        });
        return res.bottles ?? [];
    }
    // ---- Fleet attachment --------------------------------------------------
    attach(fleet) {
        // Delegate capability — route through harbor as a bottle
        fleet.registerCapability('delegate', (async (req) => {
            const { sender, role, payload } = req.params;
            const bottle = {
                uuid: crypto.randomUUID(),
                sender,
                role,
                payload,
                created: new Date().toISOString(),
                ttl: 3600,
                delivered: false,
            };
            await this.sendBottle(bottle);
            const response = {
                success: true,
                data: { uuid: bottle.uuid },
                gammaCost: 0.01,
                etaProduced: 0,
            };
            return response;
        }));
        // Crate-info capability — fetch from harbor by sender
        fleet.registerCapability('crate-info', (async (req) => {
            const { sender } = req.params;
            const bottles = await this.listBySender(sender);
            const response = {
                success: true,
                data: { count: bottles.length, bottles },
                gammaCost: 0.01,
                etaProduced: 0,
            };
            return response;
        }));
    }
}
// ---------------------------------------------------------------------------
// Convenience functions
// ---------------------------------------------------------------------------
export async function connectHarbor(config) {
    const bridge = new HarborBridge(config);
    // Verify connectivity with a health check
    await bridge.health();
    return bridge;
}
export async function createHarborFleet(harborAddr, fleetName) {
    const harborHost = harborAddr?.split(':')[0] ?? '127.0.0.1';
    const harborPort = harborAddr ? parseInt(harborAddr.split(':')[1], 10) : undefined;
    const harbor = new HarborBridge({
        host: harborHost,
        ...(harborPort ? { port: harborPort } : {}),
    });
    const fleet = new Fleet({ name: fleetName ?? 'harbor-fleet' });
    harbor.attach(fleet);
    return { fleet, harbor };
}
//# sourceMappingURL=harbor.js.map
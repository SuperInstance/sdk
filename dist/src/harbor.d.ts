/**
 * Production harbor-daemon TCP integration.
 * Loom's harbor-daemon runs on port 8796 (TCP) + 8797 (HTTP health).
 */
import { Fleet } from './sdk.js';
export interface HarborConfig {
    host: string;
    port: number;
    healthPort: number;
    timeoutMs: number;
}
export interface HarborBottle {
    uuid: string;
    sender: string;
    role: string;
    payload: string;
    created: string;
    ttl: number;
    delivered: boolean;
}
export declare class HarborBridge {
    readonly config: HarborConfig;
    private activeSockets;
    constructor(config?: Partial<HarborConfig>);
    private tcpSend;
    health(): Promise<{
        status: string;
        bottles: number;
    }>;
    sendBottle(bottle: HarborBottle): Promise<void>;
    getBottle(uuid: string): Promise<HarborBottle | null>;
    listBySender(sender: string): Promise<HarborBottle[]>;
    listUndelivered(): Promise<HarborBottle[]>;
    attach(fleet: Fleet): void;
}
export declare function connectHarbor(config?: Partial<HarborConfig>): Promise<HarborBridge>;
export declare function createHarborFleet(harborAddr?: string, fleetName?: string): Promise<{
    fleet: Fleet;
    harbor: HarborBridge;
}>;
//# sourceMappingURL=harbor.d.ts.map
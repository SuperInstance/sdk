import type { Fleet } from './sdk.js';
import type { ConservationState } from './types.js';
/** A serializable fleet snapshot for telemetry reporting */
export interface FleetSnapshot {
    fleetName: string;
    timestamp: number;
    agentCount: number;
    activeAgents: number;
    uptime: number;
    convergenceDelta: number;
    conservation: {
        gamma: number;
        eta: number;
        C: number;
        delta: number;
        status: ConservationState['status'];
    };
}
/** Configuration for the telemetry reporter */
export interface TelemetryConfig {
    /** Endpoint URL, e.g. 'http://localhost:8798' or a Worker URL */
    endpoint: string;
    /** Reporting interval in milliseconds (default 5000) */
    intervalMs: number;
    /** Fleet name override (defaults to fleet.name) */
    fleetName: string;
}
/** Conservation alert fired when status changes */
export interface ConservationAlert {
    level: ConservationState['status'];
    /** δ delta from previous report */
    delta: number;
    /** Human-readable message */
    message: string;
    timestamp: number;
}
/**
 * Reports fleet conservation state to an external monitoring endpoint.
 *
 * @example
 * ```typescript
 * const reporter = new TelemetryReporter({
 *   endpoint: 'http://localhost:8798',
 *   intervalMs: 5000,
 *   fleetName: 'my-fleet',
 * });
 * reporter.onAlert((alert) => console.log(alert.message));
 * reporter.attach(fleet);
 * ```
 */
export declare class TelemetryReporter {
    private config;
    private fleet;
    private timer;
    private alertCallbacks;
    private prevStatus;
    private prevDelta;
    private consecutiveFailures;
    private reporting;
    constructor(config: TelemetryConfig);
    /**
     * Attach to a fleet and start periodic reporting.
     * Calling attach while already attached will detach first.
     */
    attach(fleet: Fleet): void;
    /**
     * Stop reporting and detach from the fleet.
     */
    detach(): void;
    /**
     * Register a callback for conservation status changes.
     * Multiple callbacks are supported.
     */
    onAlert(cb: (alert: ConservationAlert) => void): void;
    /**
     * Send a single telemetry report now.
     * Handles connection failures with retry (3x) then exponential backoff.
     */
    reportOnce(): Promise<void>;
    /** Whether the reporter is currently attached and sending */
    get isAttached(): boolean;
    /** Current consecutive failure count */
    get failureCount(): number;
    /** Capture a serializable snapshot from the fleet */
    private captureSnapshot;
    /** Check for status changes and fire alert callbacks */
    private checkAlerts;
    /** POST snapshot to endpoint with up to 3 retries */
    private sendWithRetry;
}
//# sourceMappingURL=telemetry.d.ts.map
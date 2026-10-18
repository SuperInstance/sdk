import type { FleetSnapshot } from './telemetry.js';
/** Aggregate metrics across all observed fleets */
export interface AggregateMetrics {
    totalAgents: number;
    totalActiveAgents: number;
    avgDelta: number;
    fleetCount: number;
    /** Fleets with violated or tight conservation status */
    atRiskFleets: string[];
    /** Oldest snapshot age in ms (0 if none) */
    maxAge: number;
}
/**
 * TelemetryReceiver — aggregates snapshots from multiple fleets.
 *
 * @example
 * ```typescript
 * const receiver = new TelemetryReceiver();
 *
 * // In an HTTP handler:
 * receiver.ingest(parsedSnapshot);
 *
 * // Query:
 * const agg = receiver.getAggregate();
 * console.log(`${agg.fleetCount} fleets, ${agg.totalAgents} agents, avg δ=${agg.avgDelta.toFixed(3)}`);
 * ```
 */
export declare class TelemetryReceiver {
    private fleets;
    /**
     * Ingest a fleet snapshot. Updates if fleet already known.
     * Snapshots older than 60s are automatically pruned on ingest.
     */
    ingest(snapshot: FleetSnapshot): void;
    /** Get the latest snapshot for a specific fleet */
    getFleet(name: string): FleetSnapshot | undefined;
    /** Get all current fleet snapshots */
    getAll(): FleetSnapshot[];
    /** Number of fleets currently tracked */
    get size(): number;
    /**
     * Compute aggregate metrics across all observed fleets.
     */
    getAggregate(): AggregateMetrics;
    /** Remove a fleet from tracking */
    remove(name: string): boolean;
    /** Clear all fleet data */
    clear(): void;
    /** Get list of fleet names currently tracked */
    getFleetNames(): string[];
    /** Remove snapshots older than 60 seconds */
    private pruneStale;
}
//# sourceMappingURL=telemetry-receiver.d.ts.map
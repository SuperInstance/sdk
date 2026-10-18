import type { Fleet } from './sdk.js';
/** Capabilities that agents can request from the fleet */
export type Capability = 'search' | 'budget' | 'validate' | 'conserve' | 'status' | 'crate-info' | 'spawn' | 'delegate' | 'report';
/** A capability request from an agent */
export interface CapabilityRequest {
    capability: Capability;
    params: Record<string, unknown>;
    agentId: string;
}
/** The response from a capability request */
export interface CapabilityResponse {
    success: boolean;
    data?: unknown;
    error?: string;
    gammaCost: number;
    etaProduced: number;
}
/** Handler function type for a capability */
export type CapabilityHandler = (req: CapabilityRequest) => Promise<CapabilityResponse>;
/**
 * CapabilityRouter — the central registry for fleet capabilities.
 *
 * Agents route requests through the router. The router dispatches
 * to the registered handler, tracks γ/η costs, and returns results.
 */
export declare class CapabilityRouter {
    private handlers;
    /** Register a handler for a capability */
    register(capability: Capability, handler: CapabilityHandler): void;
    /** Unregister a capability handler */
    unregister(capability: Capability): void;
    /** Route a capability request to its handler */
    route(request: CapabilityRequest): Promise<CapabilityResponse>;
    /** List all registered capabilities */
    listAvailable(): Capability[];
    /** Check if a capability is registered */
    has(capability: Capability): boolean;
}
/**
 * Search handler — provides SHOAL semantic search results.
 * Works offline with a built-in pattern catalog.
 */
export declare function createSearchHandler(): CapabilityHandler;
/**
 * Budget handler — returns the agent's remaining γ budget and fleet conservation.
 */
export declare function createBudgetHandler(fleet: Fleet): CapabilityHandler;
/**
 * Validate handler — validates ternary signals on {-1, 0, +1} substrate.
 * Checks that signals are valid ternary values and computes aggregate signal.
 */
export declare function createValidateHandler(): CapabilityHandler;
/**
 * Conserve handler — checks the conservation invariant γ + η ≤ C.
 */
export declare function createConserveHandler(fleet: Fleet): CapabilityHandler;
/**
 * Status handler — returns fleet status snapshot.
 */
export declare function createStatusHandler(fleet: Fleet): CapabilityHandler;
/**
 * Report handler — agents report their results back to the fleet.
 * Records γ/η and makes the result available.
 */
export declare function createReportHandler(fleet: Fleet): CapabilityHandler;
//# sourceMappingURL=modular.d.ts.map
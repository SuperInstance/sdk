export { Fleet, Agent } from './sdk.js';
export { Governor } from './governor.js';
export { wrapOpenAI, wrapLangGraph, wrapCrewAI, wrapGeneric, } from './wrapper.js';
export { CapabilityRouter, createSearchHandler, createBudgetHandler, createValidateHandler, createConserveHandler, createStatusHandler, createReportHandler, } from './modular.js';
export { createDelegator, delegate, } from './fleet-delegate.js';
export type { ConservationState, AgentRole, AgentPhase, AgentConfig, AgentState, Task, TaskResult, FleetStatus, GovernorConfig, GovernorDecision, WrappableAgent, WrappedAgent, } from './types.js';
export type { Capability, CapabilityRequest, CapabilityResponse, CapabilityHandler, } from './modular.js';
export type { DelegationRequest, DelegationResult, } from './fleet-delegate.js';
export { HarborBridge, connectHarbor, createHarborFleet } from './harbor.js';
export type { HarborConfig, HarborBottle } from './harbor.js';
export { FleetDashboard } from './dashboard.js';
export type { DashboardOptions } from './dashboard.js';
export { TelemetryReporter } from './telemetry.js';
export { TelemetryReceiver } from './telemetry-receiver.js';
export type { TelemetryConfig, FleetSnapshot, ConservationAlert, } from './telemetry.js';
export type { AggregateMetrics } from './telemetry-receiver.js';
/** C = log₂(3) ≈ 1.585 — the conservation capacity constant */
export declare const C: number;
/** Human-readable conservation law */
export declare const CONSERVATION_LAW = "\u03B3 + \u03B7 \u2264 C where C = log\u2082(3) \u2248 1.585";
/**
 * δ(n) = (1/√n)(1 − 3/(2n)) — convergence rate.
 * Measures coordination overhead cancellation as fleet grows.
 */
export declare function convergenceDelta(n: number): number;
//# sourceMappingURL=index.d.ts.map
import type { CapabilityResponse, Capability } from './modular.js';
import type { Fleet } from './sdk.js';
/**
 * Mutable budget tracker — passed by reference so mutations persist.
 */
export interface BudgetTracker {
    value: number;
}
/**
 * Execute a capability request on behalf of an agent.
 *
 * This function is called by Agent.request() — it enforces budget
 * constraints and records γ/η to the fleet ledger.
 *
 * @param fleet - The fleet instance
 * @param agentId - The requesting agent's ID
 * @param gammaUsed - Mutable tracker for γ used (pass agent's tracker)
 * @param agentGammaBudget - Agent's total γ budget
 * @param capability - Which capability to request
 * @param params - Parameters for the capability
 * @returns The capability response
 */
export declare function executeRequest(fleet: Fleet, agentId: string, gammaUsed: BudgetTracker, agentGammaBudget: number, capability: Capability, params?: Record<string, unknown>): Promise<CapabilityResponse>;
//# sourceMappingURL=agent-request.d.ts.map
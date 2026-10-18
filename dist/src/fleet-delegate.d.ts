import type { Fleet } from './sdk.js';
import type { AgentRole, TaskResult } from './types.js';
import type { CapabilityRequest, CapabilityResponse } from './modular.js';
/** A delegation request from one agent to another */
export interface DelegationRequest {
    fromAgent: string;
    toRole: AgentRole;
    task: string;
    gammaBudget: number;
}
/** The result of a delegation */
export interface DelegationResult {
    success: boolean;
    delegatedTo: string;
    result?: TaskResult;
    error?: string;
}
/**
 * Create a delegation handler for the capability router.
 *
 * When an agent requests the 'delegate' capability, this handler:
 * 1. Finds agents with the requested role
 * 2. Selects the one with the most remaining budget
 * 3. Executes the task on that agent
 * 4. Returns the result to the requesting agent
 */
export declare function createDelegator(fleet: Fleet): (req: CapabilityRequest) => Promise<CapabilityResponse>;
/**
 * Standalone delegation function — can be called directly on the fleet.
 *
 * @param fleet - The fleet instance
 * @param fromAgent - ID of the requesting agent
 * @param toRole - Role to delegate to
 * @param task - Task description
 * @param gammaBudget - γ budget for the delegated work (default 0.1)
 * @returns The delegation result
 */
export declare function delegate(fleet: Fleet, fromAgent: string, toRole: AgentRole, task: string, gammaBudget?: number): Promise<DelegationResult>;
//# sourceMappingURL=fleet-delegate.d.ts.map
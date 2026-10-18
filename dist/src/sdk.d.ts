import type { AgentConfig, AgentState, ConservationState, FleetStatus, GovernorConfig, GovernorDecision, Task, TaskResult, WrappableAgent, WrappedAgent, AgentRole } from './types.js';
import { Governor } from './governor.js';
import { CapabilityRouter } from './modular.js';
import type { Capability, CapabilityHandler, CapabilityResponse } from './modular.js';
import type { DelegationResult } from './fleet-delegate.js';
/**
 * Agent — a fleet member with γ budget and conservation tracking.
 *
 * Agents execute tasks within their budget. Every execution:
 * 1. Checks if the fleet has conservation headroom
 * 2. Runs the task
 * 3. Reports γ/η back to the fleet
 *
 * Agents can also request capabilities from the fleet at runtime
 * via the modular request system.
 */
export declare class Agent {
    readonly id: string;
    readonly name: string;
    readonly role: AgentConfig['role'];
    readonly gammaBudget: number;
    /** Mutable γ tracker — shared with the request system */
    private _gammaUsedTracker;
    private etaProduced;
    private phase;
    private readonly fleet;
    constructor(fleet: Fleet, config: AgentConfig);
    /**
     * Execute a task with conservation governance.
     *
     * Before execution: checks fleet conservation headroom.
     * After execution: records γ/η to fleet ledger.
     * If conservation would be violated: returns error result.
     */
    execute(task: string): Promise<TaskResult>;
    /**
     * Request a capability from the fleet at runtime.
     *
     * This is the modular agent request system — agents dynamically
     * access fleet capabilities without static wiring.
     *
     * @example
     * const results = await agent.request('search', { query: 'rate limiter', topK: 3 });
     * const budget = await agent.request('budget');
     * const valid = await agent.request('validate', { signals: [1, -1, 0] });
     */
    request(capability: Capability, params?: Record<string, unknown>): Promise<CapabilityResponse>;
    /**
     * Delegate a task to another agent in the fleet by role.
     *
     * @example
     * const result = await agent.delegate('researcher', 'research ternary computing', 0.1);
     */
    delegate(toRole: AgentRole, task: string, budget?: number): Promise<DelegationResult>;
    /** Get current agent state snapshot */
    getState(): AgentState;
    /** Remaining γ budget for this agent */
    getBudget(): number;
    /** Set the agent phase */
    setPhase(phase: AgentState['phase']): void;
}
/**
 * Fleet — manages agents, tracks conservation, uses Governor for decisions.
 *
 * The fleet is the top-level governance unit. It maintains a running
 * ledger of γ and η across all agents and enforces the conservation law.
 *
 * The fleet also hosts a CapabilityRouter — the central registry for
 * modular capability requests from agents.
 */
export declare class Fleet {
    readonly name: string;
    readonly governor: Governor;
    readonly createdAt: number;
    private agents;
    private totalGamma;
    private totalEta;
    private router;
    constructor(options: {
        name: string;
        governor?: Partial<GovernorConfig>;
    });
    /** Spawn a new agent in the fleet */
    spawn(config: AgentConfig): Agent;
    /** Get the current fleet status */
    status(): FleetStatus;
    /**
     * Execute a task through the fleet's governance pipeline.
     * The task is routed to an appropriate agent.
     */
    execute(task: Task): Promise<TaskResult>;
    /** Get current governor decision for the fleet */
    getDecision(): GovernorDecision;
    /** Get current conservation state */
    getConservation(): ConservationState;
    /** Register an existing agent (from any framework) into governance */
    registerExisting(agent: WrappableAgent, role: AgentRole): WrappedAgent;
    /**
     * Register a custom capability handler.
     * @example
     * fleet.registerCapability('search', mySearchHandler);
     */
    registerCapability(capability: Capability, handler: CapabilityHandler): void;
    /** Get the fleet's capability router (internal, used by Agent.request) */
    getRouter(): CapabilityRouter;
    /** Record γ/η from task execution (internal, called by Agent) */
    recordTask(gamma: number, eta: number): void;
    /** Total γ consumed across all agents */
    get totalGammaUsed(): number;
    /** Total η produced across all agents */
    get totalEtaProduced(): number;
    /** Get an agent by ID */
    getAgent(id: string): Agent | undefined;
    /** List all agents */
    getAgents(): Agent[];
    /** Register built-in capability handlers */
    private registerBuiltins;
}
//# sourceMappingURL=sdk.d.ts.map
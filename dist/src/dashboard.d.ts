import type { Fleet } from './sdk.js';
export interface DashboardOptions {
    /** Refresh interval in milliseconds (default 1000) */
    refreshMs?: number;
}
/**
 * FleetDashboard — a live terminal UI for fleet conservation status.
 *
 * Renders an auto-updating dashboard showing:
 * - Conservation status (γ, η, δ)
 * - Progress bars for budget usage
 * - Agent table with per-agent γ/budget/phase
 * - Governor decision and recommendations
 * - Uptime and tick counter
 *
 * @example
 * ```typescript
 * const fleet = new Fleet({ name: 'my-fleet' });
 * fleet.spawn({ role: 'builder', gammaBudget: 0.35 });
 * const dash = new FleetDashboard(fleet, { refreshMs: 500 });
 * dash.start();
 * ```
 */
export declare class FleetDashboard {
    private readonly fleet;
    private readonly refreshMs;
    private interval;
    private tick;
    private readonly startTime;
    private stdinListener;
    private sigintListener;
    private running;
    constructor(fleet: Fleet, options?: DashboardOptions);
    /**
     * Start the dashboard — takes over the terminal.
     * Press 'q' or Ctrl-C to exit.
     */
    start(): void;
    /**
     * Stop the dashboard — restores terminal to normal.
     */
    stop(): void;
    /**
     * Build the dashboard as an array of lines (for testing).
     * Does not touch the terminal — safe to call without start().
     */
    renderLines(): string[];
    /**
     * Render one frame to stdout.
     */
    private render;
    /**
     * Build the complete dashboard output.
     */
    private buildDashboard;
    private stripAnsi;
    private emptyLine;
    private innerBoxTop;
    private innerBoxBottom;
    private innerBoxLine;
}
//# sourceMappingURL=dashboard.d.ts.map
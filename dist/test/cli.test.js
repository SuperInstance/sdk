import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('../src/cli.js', import.meta.url));
describe('cli init', () => {
    it('tells the reader to import from this package', () => {
        const dir = mkdtempSync(join(tmpdir(), 'sdk-init-'));
        try {
            const out = execFileSync(process.execPath, [cli, 'init'], { cwd: dir, encoding: 'utf-8' });
            // `superinstance` on npm is someone else's package.
            assert.match(out, /from '@superinstance\/sdk';/);
            assert.doesNotMatch(out, /npx superinstance|from 'superinstance'/);
        }
        finally {
            rmSync(dir, { recursive: true, force: true });
        }
    });
});
//# sourceMappingURL=cli.test.js.map
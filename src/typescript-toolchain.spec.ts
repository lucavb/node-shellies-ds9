import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('TypeScript toolchain', () => {
    it('runs the pinned native compiler for the project typecheck', () => {
        const manifest = JSON.parse(readFileSync('package.json', 'utf8')) as {
            devDependencies: Record<string, string>;
            scripts: Record<string, string>;
        };
        const nativePackage = manifest.devDependencies['typescript-native'];
        expect(nativePackage).toBeDefined();
        expect(nativePackage).toMatch(/^npm:typescript@\d+\.\d+\.\d+$/);
        expect(manifest.scripts['cq:tsc']).toBe('node ./node_modules/typescript-native/bin/tsc --noEmit');

        const version = execFileSync(
            process.execPath,
            [resolve('node_modules/typescript-native/bin/tsc'), '--version'],
            {
                encoding: 'utf8',
            },
        ).trim();
        expect(version).toBe(`Version ${nativePackage.replace('npm:typescript@', '')}`);
    });

    it('does not lock a competing native compiler through an optional peer', () => {
        const lockfile = JSON.parse(readFileSync('package-lock.json', 'utf8')) as {
            packages: Record<string, unknown>;
        };
        expect(lockfile.packages['node_modules/@typescript/native']).toBeUndefined();
    });
});

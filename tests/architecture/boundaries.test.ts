import { describe, it, expect } from 'vitest';
import { glob } from 'glob';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(process.cwd());

async function readSrc(pattern: string): Promise<Array<{ file: string; content: string }>> {
  const files = await glob(pattern, { cwd: ROOT, absolute: true });
  return Promise.all(
    files.map(async (file) => ({ file, content: await readFile(file, 'utf-8') }))
  );
}

describe('module boundaries', () => {
  it('every module with source files has a public-API barrel (index.ts)', async () => {
    const moduleDirs = await glob('src/modules/*', { cwd: ROOT });
    for (const dir of moduleDirs) {
      const barrel = await glob(`${dir}/index.ts`, { cwd: ROOT });
      const files = await glob(`${dir}/**/*.{ts,tsx}`, { cwd: ROOT, ignore: `${dir}/.gitkeep` });
      if (files.length === 0) continue;
      expect(barrel.length, `${dir} must have index.ts`).toBe(1);
    }
  });

  it('no cross-module deep imports', async () => {
    const files = await readSrc('src/modules/**/*.{ts,tsx}');
    const violators: string[] = [];
    for (const { file, content } of files) {
      const deep = content.matchAll(/from\s+['"]@\/modules\/([^/]+)\/[^'"]+['"]/g);
      for (const match of deep) {
        violators.push(`${path.relative(ROOT, file)}: imports from @/modules/${match[1]}/…`);
      }
    }
    expect(violators, violators.join('\n')).toEqual([]);
  });

  it('shared/* does not import from modules/* or app/*', async () => {
    const files = await readSrc('src/shared/**/*.{ts,tsx}');
    const violators: string[] = [];
    for (const { file, content } of files) {
      if (/from\s+['"]@\/modules\//.test(content)) {
        violators.push(`${path.relative(ROOT, file)}: imports @/modules`);
      }
      if (/from\s+['"]@\/app\//.test(content)) {
        violators.push(`${path.relative(ROOT, file)}: imports @/app`);
      }
    }
    expect(violators, violators.join('\n')).toEqual([]);
  });

  it('modules/* does not import from app/*', async () => {
    const files = await readSrc('src/modules/**/*.{ts,tsx}');
    const violators: string[] = [];
    for (const { file, content } of files) {
      if (/from\s+['"]@\/app\//.test(content)) {
        violators.push(`${path.relative(ROOT, file)}: imports @/app`);
      }
    }
    expect(violators, violators.join('\n')).toEqual([]);
  });
});

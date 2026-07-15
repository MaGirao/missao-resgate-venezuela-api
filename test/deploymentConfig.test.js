import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const projectFile = (path) => new URL(`../${path}`, import.meta.url);

test('configuração do Render contém build, start, health check e segredo externo', async () => {
  const renderConfig = await readFile(projectFile('render.yaml'), 'utf8');
  const packageJson = JSON.parse(
    await readFile(projectFile('package.json'), 'utf8'),
  );

  assert.match(renderConfig, /runtime: node/);
  assert.match(renderConfig, /healthCheckPath: \/health/);
  assert.match(renderConfig, /buildCommand: .*prisma:generate.*prisma:deploy/);
  assert.match(renderConfig, /startCommand: pnpm start/);
  assert.match(renderConfig, /key: DATABASE_URL\s+sync: false/);
  assert.equal(renderConfig.includes('postgresql://'), false);
  assert.equal(packageJson.scripts['prisma:deploy'], 'prisma migrate deploy');
  assert.equal(packageJson.packageManager, 'pnpm@11.7.0');
});

test('arquivos sensíveis e caches estão ignorados pelo Git', async () => {
  const gitignore = await readFile(projectFile('.gitignore'), 'utf8');

  assert.match(gitignore, /^\.env$/m);
  assert.match(gitignore, /^node_modules\/$/m);
  assert.match(gitignore, /^\.pnpm-store\/$/m);
});

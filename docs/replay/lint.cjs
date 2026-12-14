const { test } = require('node:test');
const { spawnSync } = require('node:child_process');

test('JHipster npm run eslint', () => {
  console.log(process.version, process.platform, process.arch);
  const lint = spawnSync('npm', ['run', 'eslint'], {
    encoding: 'utf8',
    env: { ...process.env, NODE_OPTIONS: '--require=./docs/replay/trace.cjs' },
  });
  if (lint.error) throw lint.error;
  const output = lint.stdout + lint.stderr;
  console.log(output);
  if (lint.status !== 0) throw new Error(output.replace(/^(Loaded by|SHA256) .*$/gm, '').trim());
  if (!output.includes('/@typescript-eslint/eslint-plugin/dist/rules/no-unused-vars.js')) {
    throw new Error('Missing wrapper load trace');
  }
});

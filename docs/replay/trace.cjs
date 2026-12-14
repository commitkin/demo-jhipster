// Observe the wrapper's own require, including when it gets a cached module.
const { subscribe } = require('node:diagnostics_channel');
const { createRequire } = require('node:module');
const { createHash } = require('node:crypto');
const { readFileSync } = require('node:fs');
const { dirname, join } = require('node:path');

subscribe('tracing:module.require:end', ({ parentFilename, id, result }) => {
  if (id !== '@typescript-eslint/eslint-plugin' ||
      !parentFilename?.includes('/eslint-plugin-unused-imports/dist/')) return;

  const entry = createRequire(parentFilename).resolve(id);
  const dist = dirname(entry);
  const rule = join(dist, 'rules/no-unused-vars.js');
  if (!result?.rules?.['no-unused-vars'] ||
      require.cache[entry]?.exports !== result ||
      require.cache[rule]?.exports.default !== result.rules['no-unused-vars']) return;

  console.log('Loaded by', parentFilename);
  for (const path of [entry, rule, join(dist, 'util/collectUnusedVariables.js'), join(dist, 'util/isTypeOnlyReference.js')]) {
    if (require.cache[path]?.loaded) {
      console.log('SHA256', createHash('sha256').update(readFileSync(path)).digest('hex'), path);
    }
  }
});

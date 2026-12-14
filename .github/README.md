# Commitkin demo for JHipster and typescript-eslint maintainers

[Commitkin](https://www.commitkin.com) runs this JHipster ESLint check against [a change to @typescript-eslint/eslint-plugin](https://github.com/commitkin/demo-typescript-eslint). This is an independent historical replay of [JHipster PR 35415](https://github.com/jhipster/generator-jhipster/pull/35415) and its [failing npm test job](https://github.com/jhipster/generator-jhipster/actions/runs/38149434802/job/114499611975).

## What runs

The snapshot comes from [generator-jhipster 07cc97dc](https://github.com/jhipster/generator-jhipster/tree/07cc97dcbb6a3a340c24026ddd7b0137b321864c). We kept the Apache license and NOTICE, lint inputs, configuration, package.json and package-lock.json. We omitted upstream GitHub automation, editor and devcontainer settings and Renovate configuration.

The original pretest sequence starts with `npm run lint`, which calls `npm run eslint`. Our Node test launches that exact last command, **eslint . --max-warnings 0**. It forwards the output and treats any nonzero exit as a failure. We exclude the remaining type checks and Mocha suite. The harness lives under the existing ESLint exclusion for docs. A diagnostic channel observes the wrapper's own require call, checks the exported rule against Node's module cache and prints the loaded paths and SHA-256 hashes.

## Repeat the comparison

1. Use the pinned Linux x64 Node 24.24.0 image in the [generated workflow](https://github.com/commitkin/demo-jhipster/blob/main/.github/workflows/commitkin-compatibility.yml), with npm 11.21.3.
2. In the producer checkout, run `npm pack --offline` for each revision in turn. Use a fresh copy of this consumer for each run. Substitute the tarball's file URL and SHA-512 integrity at `packages["node_modules/@typescript-eslint/eslint-plugin"]` in a disposable copy of package-lock.json. Keep all other entries. The plugin stays transitive through typescript-eslint 8.71.0.
3. Run `npm ci --include=dev`, then `node --test --test-isolation=none docs/replay/lint.cjs`. Commitkin prepares the npm cache first, installs offline, compares the installed plugin with the packed files and checks the other dependencies across attempts.
4. For the control, replace only `src/util/isTypeOnlyReference.ts` in the candidate with [the fixed file](https://github.com/typescript-eslint/typescript-eslint/blob/706298716de5edb95ff58a1ba8806f88f87423e7/packages/eslint-plugin/src/util/isTypeOnlyReference.ts), recompile using TypeScript 6.0.3, repack and repeat.

The historical update moved the full typescript-eslint family from 8.71.0 to 8.71.1. This comparison isolates the plugin source change in [PR 12892](https://github.com/typescript-eslint/typescript-eslint/pull/12892). Both builds and the fixed control retain 8.71.0.

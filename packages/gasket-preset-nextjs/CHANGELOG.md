# `@gasket/preset-nextjs`

## 7.6.21

### Patch Changes

- Updated dependencies [ee56a80]
  - @gasket/plugin-https-proxy@7.6.1
  - @gasket/plugin-https@7.5.1
  - @gasket/plugin-express@7.5.5
  - @gasket/plugin-intl@7.6.11
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-nextjs@7.8.1

## 7.6.20

### Patch Changes

- Updated dependencies [f078240]
- Updated dependencies [f5fb431]
- Updated dependencies [24e76e5]
  - @gasket/plugin-https@7.5.0
  - @gasket/plugin-https-proxy@7.6.0
  - @gasket/plugin-command@7.6.8
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-docs@7.5.8
  - @gasket/plugin-docusaurus@7.5.3
  - @gasket/plugin-dynamic-plugins@7.5.3
  - @gasket/plugin-express@7.5.5
  - @gasket/plugin-git@7.4.12
  - @gasket/plugin-intl@7.6.11
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-lint@7.4.5
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-nextjs@7.8.1
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.3
  - @gasket/plugin-webpack@7.4.1
  - @gasket/plugin-winston@7.5.0

## 7.6.19

### Patch Changes

- Updated dependencies [56ec63f]
  - @gasket/plugin-docusaurus@7.5.3
  - @gasket/plugin-command@7.6.8
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-docs@7.5.8
  - @gasket/plugin-dynamic-plugins@7.5.3
  - @gasket/plugin-express@7.5.5
  - @gasket/plugin-git@7.4.12
  - @gasket/plugin-https@7.4.3
  - @gasket/plugin-https-proxy@7.5.2
  - @gasket/plugin-intl@7.6.11
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-lint@7.4.5
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-nextjs@7.8.1
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.3
  - @gasket/plugin-webpack@7.4.1
  - @gasket/plugin-winston@7.5.0

## 7.6.18

### Patch Changes

- Updated dependencies [89695e3]
  - @gasket/plugin-https@7.4.3
  - @gasket/plugin-express@7.5.5
  - @gasket/plugin-https-proxy@7.5.2
  - @gasket/plugin-intl@7.6.11
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-nextjs@7.8.1

## 7.6.17

### Patch Changes

- Updated dependencies [457352c]
- Updated dependencies [457352c]
- Updated dependencies [e5eec0f]
  - @gasket/plugin-express@7.5.5
  - @gasket/plugin-winston@7.5.0
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-lint@7.4.5
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-nextjs@7.8.1
  - @gasket/plugin-intl@7.6.11
  - @gasket/plugin-command@7.6.8
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-docs@7.5.8
  - @gasket/plugin-docusaurus@8.0.1
  - @gasket/plugin-dynamic-plugins@7.5.3
  - @gasket/plugin-git@7.4.12
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-https-proxy@7.5.2
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.3
  - @gasket/plugin-webpack@7.4.1

## 7.6.16

### Patch Changes

- Updated dependencies [e5b5a4b]
  - @gasket/plugin-docs@7.5.8
  - @gasket/plugin-express@7.5.4
  - @gasket/plugin-intl@7.6.10
  - @gasket/plugin-lint@7.4.5
  - @gasket/plugin-winston@7.4.3
  - @gasket/utils@7.6.8
  - @gasket/plugin-command@7.6.8
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-docusaurus@8.0.1
  - @gasket/plugin-dynamic-plugins@7.5.3
  - @gasket/plugin-git@7.4.12
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-https-proxy@7.5.2
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-nextjs@7.8.1
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.3
  - @gasket/plugin-webpack@7.4.1

## 7.6.15

### Patch Changes

- @gasket/plugin-nextjs@7.8.1
- @gasket/plugin-intl@7.6.9
- @gasket/plugin-command@7.6.7
- @gasket/plugin-cypress@7.5.4
- @gasket/plugin-docs@7.5.7
- @gasket/plugin-docusaurus@8.0.1
- @gasket/plugin-dynamic-plugins@7.5.3
- @gasket/plugin-express@7.5.3
- @gasket/plugin-git@7.4.11
- @gasket/plugin-https@7.4.2
- @gasket/plugin-https-proxy@7.5.2
- @gasket/plugin-jest@7.5.10
- @gasket/plugin-lint@7.4.4
- @gasket/plugin-logger@7.5.1
- @gasket/plugin-mocha@7.5.7
- @gasket/plugin-typescript@7.4.6
- @gasket/plugin-vitest@7.2.3
- @gasket/plugin-webpack@7.4.1
- @gasket/plugin-winston@7.4.2

## 7.6.14

### Patch Changes

- 680f916: Remove the `build:watch` script from these 20 packages. Each one's `build` script runs `gasket-cjs`, and `build:watch` was `pnpm run build --watch` — but `gasket-cjs` (a Commander CLI) has no `--watch` support and exits with `error: unknown option '--watch'` on every invocation. The script has never worked since these packages moved to `gasket-cjs`; removing it rather than reintroducing watch mode, since no consumer of `gasket-cjs` currently supports it (tracked in PFX-1184, same root cause fixed for the internal fork's equivalent packages in gdcorp-uxp/gasket#2298).
- Updated dependencies [c607816]
- Updated dependencies [680f916]
  - @gasket/plugin-docs@7.5.7
  - @gasket/plugin-intl@7.6.8
  - @gasket/plugin-command@7.6.7
  - @gasket/plugin-docusaurus@8.0.1
  - @gasket/plugin-dynamic-plugins@7.5.3
  - @gasket/plugin-express@7.5.3
  - @gasket/plugin-https-proxy@7.5.2
  - @gasket/plugin-logger@7.5.1
  - @gasket/plugin-nextjs@7.8.1
  - @gasket/plugin-vitest@7.2.3
  - @gasket/utils@7.6.7
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-git@7.4.11
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-webpack@7.4.1
  - @gasket/plugin-winston@7.4.2

## 7.6.13

### Patch Changes

- Updated dependencies [225b798]
  - @gasket/plugin-nextjs@7.8.0
  - @gasket/plugin-intl@7.6.7

## 7.6.12

### Patch Changes

- Updated dependencies [7ca221e]
  - @gasket/plugin-intl@7.6.7
  - @gasket/plugin-nextjs@7.7.7

## 7.6.11

### Patch Changes

- Updated dependencies [ee27a36]
  - @gasket/plugin-logger@7.5.0
  - @gasket/plugin-docs@7.5.6
  - @gasket/plugin-docusaurus@8.0.0
  - @gasket/plugin-express@7.5.2
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-https-proxy@7.5.1
  - @gasket/plugin-intl@7.6.6
  - @gasket/plugin-nextjs@7.7.7
  - @gasket/plugin-webpack@7.4.1
  - @gasket/plugin-winston@7.4.1
  - @gasket/plugin-command@7.6.6
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-dynamic-plugins@7.5.2
  - @gasket/plugin-git@7.4.10
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.2

## 7.6.10

### Patch Changes

- Updated dependencies [ea49a62]
  - @gasket/plugin-webpack@7.4.1
  - @gasket/plugin-nextjs@7.7.7
  - @gasket/plugin-intl@7.6.6
  - @gasket/plugin-jest@7.5.10
  - @gasket/plugin-command@7.6.6
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-docs@7.5.6
  - @gasket/plugin-docusaurus@7.5.2
  - @gasket/plugin-dynamic-plugins@7.5.2
  - @gasket/plugin-express@7.5.2
  - @gasket/plugin-git@7.4.10
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-https-proxy@7.5.1
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.2
  - @gasket/plugin-winston@7.4.0
  - @gasket/utils@7.6.6

## 7.6.9

### Patch Changes

- Updated dependencies [5cbd789]
  - @gasket/plugin-nextjs@7.7.6
  - @gasket/plugin-intl@7.6.5

## 7.6.8

### Patch Changes

- ee86f4a: Upgrade express version
- Updated dependencies [ee86f4a]
  - @gasket/plugin-dynamic-plugins@7.5.2
  - @gasket/plugin-docusaurus@7.5.2
  - @gasket/plugin-command@7.6.5
  - @gasket/plugin-cypress@7.5.4
  - @gasket/plugin-express@7.5.2
  - @gasket/plugin-nextjs@7.7.5
  - @gasket/plugin-vitest@7.2.2
  - @gasket/plugin-https@7.4.2
  - @gasket/plugin-mocha@7.5.7
  - @gasket/plugin-docs@7.5.5
  - @gasket/plugin-intl@7.6.5
  - @gasket/plugin-jest@7.5.9
  - @gasket/plugin-git@7.4.10
  - @gasket/utils@7.6.6
  - @gasket/plugin-https-proxy@7.5.1
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-webpack@7.4.0
  - @gasket/plugin-winston@7.4.0

## 7.6.7

### Patch Changes

- Updated dependencies [788cda7]
  - @gasket/plugin-https-proxy@7.5.1

## 7.6.6

### Patch Changes

- fdd8860: Avoid **dirname and **filename const names
- Updated dependencies [fdd8860]
- Updated dependencies [fdd8860]
  - @gasket/plugin-nextjs@7.7.4
  - @gasket/plugin-dynamic-plugins@7.5.1
  - @gasket/plugin-docusaurus@7.5.1
  - @gasket/plugin-express@7.5.1
  - @gasket/plugin-vitest@7.2.1
  - @gasket/plugin-https@7.4.1
  - @gasket/plugin-mocha@7.5.6
  - @gasket/plugin-docs@7.5.4
  - @gasket/plugin-intl@7.6.4
  - @gasket/utils@7.6.5
  - @gasket/plugin-jest@7.5.8
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-https-proxy@7.5.0
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-command@7.6.4
  - @gasket/plugin-cypress@7.5.3
  - @gasket/plugin-git@7.4.9
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-webpack@7.4.0
  - @gasket/plugin-winston@7.4.0

## 7.6.5

### Patch Changes

- Updated dependencies [217acaa]
  - @gasket/plugin-nextjs@7.7.3
  - @gasket/plugin-intl@7.6.3
  - @gasket/plugin-jest@7.5.8

## 7.6.4

### Patch Changes

- Updated dependencies [31bf06b]
  - @gasket/plugin-docs@7.5.3
  - @gasket/plugin-intl@7.6.2
  - @gasket/plugin-command@7.6.3
  - @gasket/plugin-cypress@7.5.3
  - @gasket/plugin-docusaurus@7.5.0
  - @gasket/plugin-dynamic-plugins@7.5.0
  - @gasket/plugin-express@7.5.0
  - @gasket/plugin-git@7.4.8
  - @gasket/plugin-https@7.4.0
  - @gasket/plugin-https-proxy@7.5.0
  - @gasket/plugin-jest@7.5.7
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-mocha@7.5.5
  - @gasket/plugin-nextjs@7.7.2
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.0
  - @gasket/plugin-webpack@7.4.0
  - @gasket/plugin-winston@7.4.0
  - @gasket/utils@7.6.4

## 7.6.3

### Patch Changes

- db09b09: Improve JSDocs
- Updated dependencies [db09b09]
  - @gasket/plugin-nextjs@7.7.2
  - @gasket/plugin-mocha@7.5.5
  - @gasket/plugin-docs@7.5.2
  - @gasket/plugin-intl@7.6.1
  - @gasket/plugin-jest@7.5.7
  - @gasket/utils@7.6.4
  - @gasket/plugin-docusaurus@7.5.0
  - @gasket/plugin-command@7.6.2
  - @gasket/plugin-cypress@7.5.3
  - @gasket/plugin-dynamic-plugins@7.5.0
  - @gasket/plugin-express@7.5.0
  - @gasket/plugin-git@7.4.8
  - @gasket/plugin-https@7.4.0
  - @gasket/plugin-https-proxy@7.5.0
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-vitest@7.2.0
  - @gasket/plugin-webpack@7.4.0
  - @gasket/plugin-winston@7.4.0

## 7.6.2

### Patch Changes

- Updated dependencies [38c31a9]
  - @gasket/plugin-nextjs@7.7.1
  - @gasket/plugin-jest@7.5.6
  - @gasket/plugin-intl@7.6.0

## 7.6.1

### Patch Changes

- @gasket/plugin-command@7.6.1
- @gasket/plugin-cypress@7.5.3
- @gasket/plugin-docs@7.5.1
- @gasket/plugin-docusaurus@7.5.0
- @gasket/plugin-dynamic-plugins@7.5.0
- @gasket/plugin-express@7.5.0
- @gasket/plugin-git@7.4.7
- @gasket/plugin-https@7.4.0
- @gasket/plugin-https-proxy@7.5.0
- @gasket/plugin-intl@7.6.0
- @gasket/plugin-jest@7.5.5
- @gasket/plugin-lint@7.4.4
- @gasket/plugin-logger@7.4.0
- @gasket/plugin-mocha@7.5.4
- @gasket/plugin-nextjs@7.7.0
- @gasket/plugin-typescript@7.4.6
- @gasket/plugin-vitest@7.2.0
- @gasket/plugin-webpack@7.4.0
- @gasket/plugin-winston@7.4.0
- @gasket/utils@7.6.3

## 7.6.0

### Minor Changes

- 7d1d8bf: Remove createRequire & new URL of package.json files
- 9b1bb5b: ESM port

### Patch Changes

- Updated dependencies [7d1d8bf]
- Updated dependencies [9b1bb5b]
- Updated dependencies [e899e2e]
  - @gasket/plugin-dynamic-plugins@7.5.0
  - @gasket/plugin-https-proxy@7.5.0
  - @gasket/plugin-docusaurus@7.5.0
  - @gasket/plugin-command@7.6.0
  - @gasket/plugin-express@7.5.0
  - @gasket/plugin-webpack@7.4.0
  - @gasket/plugin-winston@7.4.0
  - @gasket/plugin-logger@7.4.0
  - @gasket/plugin-nextjs@7.7.0
  - @gasket/plugin-vitest@7.2.0
  - @gasket/plugin-docs@7.5.0
  - @gasket/plugin-intl@7.6.0
  - @gasket/plugin-https@7.4.0
  - @gasket/plugin-jest@7.5.5
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-mocha@7.5.4
  - @gasket/utils@7.6.3
  - @gasket/plugin-cypress@7.5.3
  - @gasket/plugin-git@7.4.7
  - @gasket/plugin-typescript@7.4.6

## 7.5.6

### Patch Changes

- Updated dependencies [0d1c0a0]
  - @gasket/plugin-intl@7.5.10
  - @gasket/plugin-nextjs@7.6.4

## 7.5.5

### Patch Changes

- f5e6942: Include EXAMPLES.md when publishing
- d794a98: convert testing framework in esm packages to vitest
- da18ea5: Add code examples
- Updated dependencies [f5e6942]
- Updated dependencies [9d86fd2]
- Updated dependencies [d794a98]
- Updated dependencies [da18ea5]
- Updated dependencies [c76c388]
- Updated dependencies [a89a978]
  - @gasket/plugin-dynamic-plugins@7.4.2
  - @gasket/plugin-https-proxy@7.4.2
  - @gasket/plugin-docusaurus@7.4.6
  - @gasket/plugin-typescript@7.4.6
  - @gasket/plugin-command@7.5.3
  - @gasket/plugin-cypress@7.5.3
  - @gasket/plugin-express@7.4.4
  - @gasket/plugin-webpack@7.3.9
  - @gasket/plugin-winston@7.3.8
  - @gasket/plugin-logger@7.3.8
  - @gasket/plugin-nextjs@7.6.4
  - @gasket/plugin-vitest@7.1.2
  - @gasket/plugin-https@7.3.12
  - @gasket/plugin-docs@7.4.8
  - @gasket/plugin-intl@7.5.9
  - @gasket/plugin-jest@7.5.5
  - @gasket/plugin-lint@7.4.4
  - @gasket/plugin-git@7.4.7
  - @gasket/utils@7.6.3
  - @gasket/plugin-mocha@7.5.4

## 7.5.4

### Patch Changes

- f2ff987: Tune eslint9 configs
- Updated dependencies [f2ff987]
  - @gasket/plugin-express@7.4.3
  - @gasket/plugin-webpack@7.3.8
  - @gasket/plugin-logger@7.3.7
  - @gasket/plugin-nextjs@7.6.3
  - @gasket/plugin-https@7.3.11
  - @gasket/plugin-docs@7.4.7
  - @gasket/plugin-intl@7.5.8
  - @gasket/utils@7.6.2
  - @gasket/plugin-jest@7.5.4
  - @gasket/plugin-lint@7.4.3
  - @gasket/plugin-mocha@7.5.4
  - @gasket/plugin-docusaurus@7.4.5
  - @gasket/plugin-https-proxy@7.4.1
  - @gasket/plugin-winston@7.3.7
  - @gasket/plugin-command@7.5.2
  - @gasket/plugin-cypress@7.5.2
  - @gasket/plugin-dynamic-plugins@7.4.1
  - @gasket/plugin-git@7.4.6
  - @gasket/plugin-typescript@7.4.5
  - @gasket/plugin-vitest@7.1.1

## 7.5.3

### Patch Changes

- Updated dependencies [026d359]
  - @gasket/plugin-lint@7.4.3

## 7.5.2

### Patch Changes

- 5d38a2e: Eslint version 9
- Updated dependencies [5d38a2e]
  - @gasket/plugin-dynamic-plugins@7.4.1
  - @gasket/plugin-https-proxy@7.4.1
  - @gasket/plugin-docusaurus@7.4.5
  - @gasket/plugin-typescript@7.4.5
  - @gasket/plugin-command@7.5.1
  - @gasket/plugin-cypress@7.5.2
  - @gasket/plugin-express@7.4.2
  - @gasket/plugin-webpack@7.3.7
  - @gasket/plugin-winston@7.3.6
  - @gasket/plugin-logger@7.3.6
  - @gasket/plugin-nextjs@7.6.2
  - @gasket/plugin-vitest@7.1.1
  - @gasket/plugin-https@7.3.10
  - @gasket/plugin-mocha@7.5.4
  - @gasket/plugin-docs@7.4.6
  - @gasket/plugin-intl@7.5.7
  - @gasket/plugin-jest@7.5.4
  - @gasket/plugin-lint@7.4.2
  - @gasket/plugin-git@7.4.5
  - @gasket/utils@7.6.1

## 7.5.1

### Patch Changes

- Updated dependencies [d0a34d9]
- Updated dependencies [696b43f]
- Updated dependencies [871b8fe]
  - @gasket/plugin-https@7.3.9
  - @gasket/plugin-docusaurus@7.4.4
  - @gasket/plugin-webpack@7.3.6
  - @gasket/plugin-express@7.4.1
  - @gasket/plugin-https-proxy@7.4.0
  - @gasket/plugin-logger@7.3.5
  - @gasket/plugin-nextjs@7.6.1
  - @gasket/plugin-intl@7.5.6
  - @gasket/plugin-command@7.5.0
  - @gasket/plugin-cypress@7.5.1
  - @gasket/plugin-docs@7.4.5
  - @gasket/plugin-dynamic-plugins@7.4.0
  - @gasket/plugin-git@7.4.4
  - @gasket/plugin-jest@7.5.3
  - @gasket/plugin-lint@7.4.1
  - @gasket/plugin-mocha@7.5.3
  - @gasket/plugin-typescript@7.4.4
  - @gasket/plugin-vitest@7.1.0
  - @gasket/plugin-winston@7.3.5

## 7.5.0

### Minor Changes

- 660cf7a: Update CJS transpilation to use @gasket/cjs

### Patch Changes

- Updated dependencies [660cf7a]
  - @gasket/plugin-dynamic-plugins@7.4.0
  - @gasket/plugin-https-proxy@7.4.0
  - @gasket/plugin-command@7.5.0
  - @gasket/plugin-nextjs@7.6.0
  - @gasket/plugin-vitest@7.1.0
  - @gasket/utils@7.6.0
  - @gasket/plugin-cypress@7.5.1
  - @gasket/plugin-docs@7.4.5
  - @gasket/plugin-docusaurus@7.4.3
  - @gasket/plugin-express@7.4.1
  - @gasket/plugin-git@7.4.4
  - @gasket/plugin-https@7.3.8
  - @gasket/plugin-intl@7.5.5
  - @gasket/plugin-jest@7.5.3
  - @gasket/plugin-lint@7.4.1
  - @gasket/plugin-logger@7.3.5
  - @gasket/plugin-mocha@7.5.3
  - @gasket/plugin-typescript@7.4.4
  - @gasket/plugin-webpack@7.3.5
  - @gasket/plugin-winston@7.3.5

## 7.4.9

### Patch Changes

- Updated dependencies [06999d5]
  - @gasket/utils@7.5.0
  - @gasket/plugin-command@7.4.3
  - @gasket/plugin-git@7.4.3
  - @gasket/plugin-cypress@7.5.1
  - @gasket/plugin-docs@7.4.4
  - @gasket/plugin-docusaurus@7.4.3
  - @gasket/plugin-dynamic-plugins@7.3.8
  - @gasket/plugin-express@7.4.1
  - @gasket/plugin-https@7.3.8
  - @gasket/plugin-https-proxy@7.3.12
  - @gasket/plugin-intl@7.5.4
  - @gasket/plugin-jest@7.5.3
  - @gasket/plugin-lint@7.4.1
  - @gasket/plugin-logger@7.3.5
  - @gasket/plugin-mocha@7.5.3
  - @gasket/plugin-nextjs@7.5.6
  - @gasket/plugin-typescript@7.4.4
  - @gasket/plugin-vitest@7.0.3
  - @gasket/plugin-webpack@7.3.5
  - @gasket/plugin-winston@7.3.5

## 7.4.8

### Patch Changes

- @gasket/plugin-intl@7.5.4
- @gasket/plugin-nextjs@7.5.6
- @gasket/plugin-command@7.4.2
- @gasket/plugin-cypress@7.5.1
- @gasket/plugin-docs@7.4.3
- @gasket/plugin-docusaurus@7.4.3
- @gasket/plugin-dynamic-plugins@7.3.8
- @gasket/plugin-express@7.4.1
- @gasket/plugin-git@7.4.2
- @gasket/plugin-https@7.3.8
- @gasket/plugin-https-proxy@7.3.12
- @gasket/plugin-jest@7.5.3
- @gasket/plugin-lint@7.4.1
- @gasket/plugin-logger@7.3.5
- @gasket/plugin-mocha@7.5.3
- @gasket/plugin-typescript@7.4.4
- @gasket/plugin-vitest@7.0.3
- @gasket/plugin-webpack@7.3.5
- @gasket/plugin-winston@7.3.5

## 7.4.7

### Patch Changes

- 8dba71e: Update workspace dependencies from workspace:\* to workspace:^.
- Updated dependencies [8dba71e]
  - @gasket/plugin-dynamic-plugins@7.3.8
  - @gasket/plugin-https-proxy@7.3.12
  - @gasket/plugin-docusaurus@7.4.3
  - @gasket/plugin-typescript@7.4.4
  - @gasket/plugin-command@7.4.2
  - @gasket/plugin-cypress@7.5.1
  - @gasket/plugin-express@7.4.1
  - @gasket/plugin-webpack@7.3.5
  - @gasket/plugin-winston@7.3.5
  - @gasket/plugin-logger@7.3.5
  - @gasket/plugin-nextjs@7.5.6
  - @gasket/plugin-vitest@7.0.3
  - @gasket/plugin-https@7.3.8
  - @gasket/plugin-mocha@7.5.3
  - @gasket/plugin-docs@7.4.3
  - @gasket/plugin-intl@7.5.3
  - @gasket/plugin-jest@7.5.3
  - @gasket/plugin-lint@7.4.1
  - @gasket/plugin-git@7.4.2
  - @gasket/utils@7.4.2

## 7.4.6

### Patch Changes

- 9a98fd0: - Better windows OS support when using create-gasket-app
  - Updated create-gasket-app docs to include @latest dist tag
- Updated dependencies [7642bea]
- Updated dependencies [9a98fd0]
  - @gasket/plugin-typescript@7.4.3
  - @gasket/plugin-https-proxy@7.3.11
  - @gasket/plugin-nextjs@7.5.5
  - @gasket/plugin-https@7.3.7
  - @gasket/plugin-mocha@7.5.2
  - @gasket/plugin-jest@7.5.2
  - @gasket/utils@7.4.1
  - @gasket/plugin-intl@7.5.2
  - @gasket/plugin-command@7.4.1
  - @gasket/plugin-cypress@7.5.0
  - @gasket/plugin-docs@7.4.2
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-express@7.4.0
  - @gasket/plugin-git@7.4.1
  - @gasket/plugin-lint@7.4.0
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-vitest@7.0.2
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.4.5

### Patch Changes

- Updated dependencies [2b90013]
  - @gasket/plugin-nextjs@7.5.4
  - @gasket/plugin-intl@7.5.1

## 7.4.4

### Patch Changes

- Updated dependencies [388c23f]
- Updated dependencies [c46c389]
  - @gasket/plugin-typescript@7.4.2
  - @gasket/plugin-nextjs@7.5.3
  - @gasket/plugin-mocha@7.5.1
  - @gasket/plugin-jest@7.5.1
  - @gasket/plugin-https-proxy@7.3.10
  - @gasket/plugin-https@7.3.6
  - @gasket/plugin-intl@7.5.1
  - @gasket/plugin-express@7.4.0
  - @gasket/plugin-logger@7.3.4

## 7.4.3

### Patch Changes

- @gasket/plugin-intl@7.5.1
- @gasket/plugin-nextjs@7.5.2
- @gasket/plugin-command@7.4.0
- @gasket/plugin-cypress@7.5.0
- @gasket/plugin-docs@7.4.1
- @gasket/plugin-docusaurus@7.4.2
- @gasket/plugin-dynamic-plugins@7.3.7
- @gasket/plugin-express@7.4.0
- @gasket/plugin-git@7.4.0
- @gasket/plugin-https@7.3.5
- @gasket/plugin-https-proxy@7.3.9
- @gasket/plugin-jest@7.5.0
- @gasket/plugin-lint@7.4.0
- @gasket/plugin-logger@7.3.4
- @gasket/plugin-mocha@7.5.0
- @gasket/plugin-typescript@7.4.1
- @gasket/plugin-vitest@7.0.2
- @gasket/plugin-webpack@7.3.4
- @gasket/plugin-winston@7.3.4

## 7.4.2

### Patch Changes

- 116aa96: Fix local script watcher
- Updated dependencies [116aa96]
  - @gasket/plugin-https-proxy@7.3.9
  - @gasket/plugin-typescript@7.4.1
  - @gasket/plugin-nextjs@7.5.2
  - @gasket/plugin-vitest@7.0.2
  - @gasket/plugin-docs@7.4.1
  - @gasket/plugin-intl@7.5.0
  - @gasket/plugin-command@7.4.0
  - @gasket/plugin-cypress@7.5.0
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-express@7.4.0
  - @gasket/plugin-git@7.4.0
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-jest@7.5.0
  - @gasket/plugin-lint@7.4.0
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-mocha@7.5.0
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.4.1

### Patch Changes

- Updated dependencies [c456fba]
  - @gasket/plugin-https-proxy@7.3.8
  - @gasket/plugin-nextjs@7.5.1
  - @gasket/plugin-vitest@7.0.1
  - @gasket/plugin-intl@7.5.0
  - @gasket/plugin-command@7.4.0
  - @gasket/plugin-cypress@7.5.0
  - @gasket/plugin-docs@7.4.0
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-express@7.4.0
  - @gasket/plugin-git@7.4.0
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-jest@7.5.0
  - @gasket/plugin-lint@7.4.0
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-mocha@7.5.0
  - @gasket/plugin-typescript@7.4.0
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.4.0

### Minor Changes

- 30833cb: add generated code for vitest and include vitest plugin in dependencies

### Patch Changes

- Updated dependencies [30833cb]
- Updated dependencies [30833cb]
  - @gasket/plugin-typescript@7.4.0
  - @gasket/plugin-command@7.4.0
  - @gasket/plugin-cypress@7.5.0
  - @gasket/plugin-express@7.4.0
  - @gasket/plugin-nextjs@7.5.0
  - @gasket/plugin-mocha@7.5.0
  - @gasket/plugin-docs@7.4.0
  - @gasket/plugin-intl@7.5.0
  - @gasket/plugin-jest@7.5.0
  - @gasket/plugin-lint@7.4.0
  - @gasket/plugin-git@7.4.0
  - @gasket/utils@7.4.0
  - @gasket/plugin-vitest@1.0.0
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-https-proxy@7.3.7
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.3.12

### Patch Changes

- Updated dependencies [63ba7ba]
- Updated dependencies [0c8f998]
- Updated dependencies [63ba7ba]
  - @gasket/plugin-nextjs@7.4.4
  - @gasket/plugin-docs@7.3.9
  - @gasket/utils@7.3.5
  - @gasket/plugin-typescript@7.3.5
  - @gasket/plugin-intl@7.4.2
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-command@7.3.9
  - @gasket/plugin-cypress@7.4.1
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-express@7.3.5
  - @gasket/plugin-git@7.3.5
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-https-proxy@7.3.7
  - @gasket/plugin-jest@7.4.2
  - @gasket/plugin-lint@7.3.6
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-mocha@7.4.1
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.3.11

### Patch Changes

- 6041519: Add npm exports support to loading presets in the cli
- Updated dependencies [6041519]
  - @gasket/plugin-dynamic-plugins@7.3.7
  - @gasket/plugin-https-proxy@7.3.7
  - @gasket/plugin-command@7.3.8
  - @gasket/plugin-docs@7.3.8
  - @gasket/plugin-intl@7.4.1
  - @gasket/plugin-nextjs@7.4.3
  - @gasket/plugin-cypress@7.4.1
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-express@7.3.5
  - @gasket/plugin-git@7.3.4
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-jest@7.4.2
  - @gasket/plugin-lint@7.3.6
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-mocha@7.4.1
  - @gasket/plugin-typescript@7.3.4
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.3.10

### Patch Changes

- db3bf54: Add CJS transpile to ESM packages
- Updated dependencies [db3bf54]
  - @gasket/plugin-dynamic-plugins@7.3.6
  - @gasket/plugin-https-proxy@7.3.6
  - @gasket/plugin-command@7.3.7
  - @gasket/plugin-cypress@7.4.1
  - @gasket/plugin-docs@7.3.7
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-express@7.3.5
  - @gasket/plugin-git@7.3.4
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-intl@7.4.1
  - @gasket/plugin-jest@7.4.2
  - @gasket/plugin-lint@7.3.6
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-mocha@7.4.1
  - @gasket/plugin-nextjs@7.4.3
  - @gasket/plugin-typescript@7.3.4
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4

## 7.3.9

### Patch Changes

- eb403a8: Audit ts-ignores.
- Updated dependencies [3abfe68]
- Updated dependencies [e7ee793]
- Updated dependencies [0b6c4f6]
- Updated dependencies [eb403a8]
  - @gasket/plugin-nextjs@7.4.3
  - @gasket/plugin-intl@7.4.1
  - @gasket/plugin-lint@7.3.6
  - @gasket/plugin-dynamic-plugins@7.3.5
  - @gasket/plugin-https-proxy@7.3.5
  - @gasket/plugin-docusaurus@7.4.2
  - @gasket/plugin-typescript@7.3.4
  - @gasket/plugin-command@7.3.6
  - @gasket/plugin-cypress@7.4.1
  - @gasket/plugin-express@7.3.5
  - @gasket/plugin-webpack@7.3.4
  - @gasket/plugin-winston@7.3.4
  - @gasket/plugin-logger@7.3.4
  - @gasket/plugin-https@7.3.5
  - @gasket/plugin-mocha@7.4.1
  - @gasket/plugin-docs@7.3.6
  - @gasket/plugin-jest@7.4.2
  - @gasket/plugin-git@7.3.4
  - @gasket/utils@7.3.4

## 7.3.8

### Patch Changes

- Updated dependencies [a490392]
- Updated dependencies [a490392]
  - @gasket/plugin-nextjs@7.4.2
  - @gasket/plugin-docusaurus@7.4.1
  - @gasket/plugin-intl@7.4.0
  - @gasket/plugin-command@7.3.5
  - @gasket/plugin-cypress@7.4.0
  - @gasket/plugin-docs@7.3.5
  - @gasket/plugin-dynamic-plugins@7.3.4
  - @gasket/plugin-express@7.3.4
  - @gasket/plugin-git@7.3.3
  - @gasket/plugin-https@7.3.4
  - @gasket/plugin-https-proxy@7.3.4
  - @gasket/plugin-jest@7.4.1
  - @gasket/plugin-lint@7.3.5
  - @gasket/plugin-logger@7.3.3
  - @gasket/plugin-mocha@7.4.0
  - @gasket/plugin-typescript@7.3.3
  - @gasket/plugin-webpack@7.3.3
  - @gasket/plugin-winston@7.3.3

## 7.3.7

### Patch Changes

- Updated dependencies [d5ee612]
- Updated dependencies [ea983c6]
  - @gasket/plugin-nextjs@7.4.1
  - @gasket/plugin-jest@7.4.1
  - @gasket/plugin-intl@7.4.0

## 7.3.6

### Patch Changes

- Updated dependencies [cc6b554]
- Updated dependencies [0ac6483]
  - @gasket/plugin-docusaurus@7.4.0
  - @gasket/plugin-cypress@7.4.0
  - @gasket/plugin-nextjs@7.4.0
  - @gasket/plugin-mocha@7.4.0
  - @gasket/plugin-intl@7.4.0
  - @gasket/plugin-jest@7.4.0
  - @gasket/plugin-express@7.3.4
  - @gasket/plugin-command@7.3.5
  - @gasket/plugin-docs@7.3.5
  - @gasket/plugin-dynamic-plugins@7.3.4
  - @gasket/plugin-git@7.3.3
  - @gasket/plugin-https@7.3.4
  - @gasket/plugin-https-proxy@7.3.4
  - @gasket/plugin-lint@7.3.5
  - @gasket/plugin-logger@7.3.3
  - @gasket/plugin-typescript@7.3.3
  - @gasket/plugin-webpack@7.3.3
  - @gasket/plugin-winston@7.3.3
  - @gasket/utils@7.3.3

## 7.3.5

### Patch Changes

- Updated dependencies [0e54d9d]
  - @gasket/plugin-nextjs@7.3.5
  - @gasket/plugin-intl@7.3.3

## 7.3.4

### Patch Changes

- b667c4e: Downgrade eslint-plugin-jest version due to conflicting peer dependency between versions of @typescript-eslint/eslint-plugin.
- Updated dependencies [b667c4e]
  - @gasket/plugin-dynamic-plugins@7.3.4
  - @gasket/plugin-https-proxy@7.3.4
  - @gasket/plugin-docusaurus@7.3.3
  - @gasket/plugin-typescript@7.3.3
  - @gasket/plugin-command@7.3.4
  - @gasket/plugin-cypress@7.3.3
  - @gasket/plugin-express@7.3.3
  - @gasket/plugin-webpack@7.3.3
  - @gasket/plugin-winston@7.3.3
  - @gasket/plugin-logger@7.3.3
  - @gasket/plugin-nextjs@7.3.4
  - @gasket/plugin-https@7.3.4
  - @gasket/plugin-mocha@7.3.4
  - @gasket/plugin-docs@7.3.4
  - @gasket/plugin-intl@7.3.3
  - @gasket/plugin-jest@7.3.4
  - @gasket/plugin-lint@7.3.5
  - @gasket/plugin-git@7.3.3
  - @gasket/utils@7.3.3

## 7.3.3

### Patch Changes

- 7812607: Updates to support using syncpack.
- Updated dependencies [7812607]
  - @gasket/plugin-dynamic-plugins@7.3.3
  - @gasket/plugin-https-proxy@7.3.3
  - @gasket/plugin-docusaurus@7.3.2
  - @gasket/plugin-typescript@7.3.2
  - @gasket/plugin-command@7.3.3
  - @gasket/plugin-cypress@7.3.2
  - @gasket/plugin-express@7.3.2
  - @gasket/plugin-webpack@7.3.2
  - @gasket/plugin-winston@7.3.2
  - @gasket/plugin-logger@7.3.2
  - @gasket/plugin-nextjs@7.3.3
  - @gasket/plugin-https@7.3.3
  - @gasket/plugin-mocha@7.3.3
  - @gasket/plugin-docs@7.3.3
  - @gasket/plugin-intl@7.3.2
  - @gasket/plugin-jest@7.3.3
  - @gasket/plugin-lint@7.3.4
  - @gasket/plugin-git@7.3.2
  - @gasket/utils@7.3.2

## 7.3.2

### Patch Changes

- 41e5c6d: Remove Catalog and Workspace alias usage.
- 0561cd5: Updates to use user-selected package manager. Update all packages to use catalog dep versions.
- Updated dependencies [f716c9e]
- Updated dependencies [41e5c6d]
- Updated dependencies [0561cd5]
  - @gasket/plugin-https-proxy@7.3.2
  - @gasket/plugin-express@7.3.1
  - @gasket/plugin-dynamic-plugins@7.3.2
  - @gasket/plugin-docusaurus@7.3.1
  - @gasket/plugin-typescript@7.3.1
  - @gasket/plugin-command@7.3.2
  - @gasket/plugin-cypress@7.3.1
  - @gasket/plugin-webpack@7.3.1
  - @gasket/plugin-winston@7.3.1
  - @gasket/plugin-logger@7.3.1
  - @gasket/plugin-nextjs@7.3.1
  - @gasket/plugin-https@7.3.2
  - @gasket/plugin-mocha@7.3.2
  - @gasket/plugin-docs@7.3.2
  - @gasket/plugin-intl@7.3.1
  - @gasket/plugin-jest@7.3.1
  - @gasket/plugin-lint@7.3.2
  - @gasket/plugin-git@7.3.1
  - @gasket/utils@7.3.1

## 7.3.1

### Patch Changes

- Updated dependencies [87ea998]
- Updated dependencies [cd76a80]
  - @gasket/plugin-dynamic-plugins@7.3.1
  - @gasket/plugin-https-proxy@7.3.1
  - @gasket/plugin-command@7.3.1
  - @gasket/plugin-https@7.3.1
  - @gasket/plugin-mocha@7.3.1
  - @gasket/plugin-lint@7.3.1
  - @gasket/plugin-intl@7.3.0
  - @gasket/plugin-nextjs@7.3.0
  - @gasket/plugin-cypress@7.3.0
  - @gasket/plugin-docs@7.3.1
  - @gasket/plugin-docusaurus@7.3.0
  - @gasket/plugin-express@7.3.0
  - @gasket/plugin-git@7.3.0
  - @gasket/plugin-jest@7.3.0
  - @gasket/plugin-logger@7.3.0
  - @gasket/plugin-typescript@7.3.0
  - @gasket/plugin-webpack@7.3.0
  - @gasket/plugin-winston@7.3.0

## 7.3.0

### Minor Changes

- 29f72a5: Migrated packages to use PNPM and changesets. Fixed issues with types and dependencies.

### Patch Changes

- Updated dependencies [29f72a5]
  - @gasket/plugin-dynamic-plugins@7.3.0
  - @gasket/plugin-https-proxy@7.3.0
  - @gasket/plugin-docusaurus@7.3.0
  - @gasket/plugin-typescript@7.3.0
  - @gasket/plugin-command@7.3.0
  - @gasket/plugin-cypress@7.3.0
  - @gasket/plugin-express@7.3.0
  - @gasket/plugin-webpack@7.3.0
  - @gasket/plugin-winston@7.3.0
  - @gasket/plugin-logger@7.3.0
  - @gasket/plugin-nextjs@7.3.0
  - @gasket/plugin-https@7.3.0
  - @gasket/plugin-mocha@7.3.0
  - @gasket/plugin-docs@7.3.0
  - @gasket/plugin-intl@7.3.0
  - @gasket/plugin-jest@7.3.0
  - @gasket/plugin-lint@7.3.0
  - @gasket/plugin-git@7.3.0
  - @gasket/utils@7.3.0

### 7.2.3

- Remove metadata plugin ([#1034])

## 7.2.0

- Move default plugins into presets ([#1014])

## 7.1.0

- Aligned version releases across all packages

## 7.0.4

- Adjust link references ([#946])

## 7.0.0

- See [Version 7 Upgrade Guide] for overall changes
- Convert to ESM ([#736])
- Add preset hooks `presetPrompt` and `presetConfig`
- Add tests
- Update dependencies

## 6.10.0

- TypeScript definitions for config & lifecycles ([#311])

## 6.0.0

- Upgrade dependencies to 6.0.0

## 5.0.0

- Open Source Release

## 1.0.0

- Initial release.

[Version 7 Upgrade Guide]: /docs/upgrade-to-7.md
[#311]: https://github.com/godaddy/gasket/pull/311
[#736]: https://github.com/godaddy/gasket/pull/736
[#946]: https://github.com/godaddy/gasket/pull/946
[#1014]: https://github.com/godaddy/gasket/pull/1014
[#1034]: https://github.com/godaddy/gasket/pull/1034

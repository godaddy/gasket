# `@gasket/plugin-middleware`

## 7.5.8

### Patch Changes

- 3eb6597: Wait for the `middleware` lifecycle in the `express` and `fastify` hooks, so plugins timed after this one register routes behind lifecycle middleware

## 7.5.7

### Patch Changes

- 457352c: Document `trustProxy` as a hop count instead of `true` throughout examples, since `true` trusts the whole `X-Forwarded-For` chain and lets a client spoof `request.ip`.

## 7.5.6

### Patch Changes

- e5b5a4b: Bump runtime dependencies to their latest patch/minor releases: @swc/core, compression, debug, glob, http2-express, is-plain-object, js-yaml, morgan, negotiator, rimraf, semver, winston

## 7.5.5

### Patch Changes

- ea49a62: Upgrade dependencies

## 7.5.4

### Patch Changes

- ee86f4a: Upgrade express version

## 7.5.3

### Patch Changes

- fdd8860: Avoid **dirname and **filename const names

## 7.5.2

### Patch Changes

- 756d0db: Remove @fastify/express from fastify plugin, move to devDep in middleware plugin

## 7.5.1

### Patch Changes

- db09b09: Improve JSDocs

## 7.5.0

### Minor Changes

- 9b1bb5b: ESM port

## 7.4.7

### Patch Changes

- f5e6942: Include EXAMPLES.md when publishing
- da18ea5: Add code examples

## 7.4.6

### Patch Changes

- f2ff987: Tune eslint9 configs

## 7.4.5

### Patch Changes

- 5d38a2e: Eslint version 9

## 7.4.4

### Patch Changes

- 84fd13d: Fix types so they are compatible with Express handlers

## 7.4.3

### Patch Changes

- 8dba71e: Update workspace dependencies from workspace:\* to workspace:^.

## 7.4.2

### Patch Changes

- 116aa96: Fix local script watcher

## 7.4.1

### Patch Changes

- c456fba: bump dependencies

## 7.4.0

### Minor Changes

- 30833cb: add generated code for vitest and include vitest plugin in dependencies

## 7.3.7

### Patch Changes

- 29fe550: Add support for mixed middleware formats in applyMiddlewaresToApp.

## 7.3.6

### Patch Changes

- eb403a8: Audit ts-ignores.

## 7.3.5

### Patch Changes

- 4d470bd: Fix usage of middlewareInclusionRegex

## 7.3.4

### Patch Changes

- b667c4e: Downgrade eslint-plugin-jest version due to conflicting peer dependency between versions of @typescript-eslint/eslint-plugin.

## 7.3.3

### Patch Changes

- 7812607: Updates to support using syncpack.

## 7.3.2

### Patch Changes

- f716c9e: move middleware types to the middleware plugin
- 41e5c6d: Remove Catalog and Workspace alias usage.
- 0561cd5: Updates to use user-selected package manager. Update all packages to use catalog dep versions.

## 7.3.1

### Patch Changes

- 87ea998: Add missing dep to lint plugin, adjust TS type exports

## 7.3.0

### Minor Changes

- 29f72a5: Migrated packages to use PNPM and changesets. Fixed issues with types and dependencies.

## 7.1.0

- Aligned version releases across all packages

## 7.0.0

- See [Version 7 Upgrade Guide] for overall changes
- Initial release.

[Version 7 Upgrade Guide]: /docs/upgrade-to-7.md

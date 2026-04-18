---
name: Bun
description: Use when building JavaScript/TypeScript applications, managing dependencies, running tests, bundling code, or creating HTTP servers. Reach for Bun when you need to execute scripts, manage packages faster than npm, test code, or build production bundles.
metadata:
    mintlify-proj: bun
    version: "1.0"
---

# Bun Skill Reference

## Product Summary

Bun is a fast, all-in-one JavaScript runtime, package manager, test runner, and bundler written in Zig. It replaces Node.js, npm, Jest, and esbuild with a single binary. Key files: `bunfig.toml` (configuration), `package.json` (dependencies and scripts), `bun.lock` (lockfile). Primary CLI commands: `bun run`, `bun install`, `bun test`, `bun build`. Bun uses JavaScriptCore (Apple's JS engine) for ~4x faster startup than Node.js. Full documentation: https://bun.com/docs

## When to Use

- **Running scripts**: Execute TypeScript/JavaScript files directly without compilation setup
- **Package management**: Install dependencies 25x faster than npm with `bun install`
- **Testing**: Run Jest-compatible tests with `bun test` for rapid feedback
- **Building**: Bundle applications with `bun build` for production deployment
- **HTTP servers**: Create servers with `Bun.serve()` for APIs and full-stack apps
- **File operations**: Read/write files with optimized `Bun.file()` and `Bun.write()` APIs
- **Monorepos**: Manage workspaces with `bun install --filter` for selective installs
- **Development**: Use watch mode (`--watch`) for hot reloading during development

## Quick Reference

### Essential Commands

| Task | Command |
|------|---------|
| Run a file | `bun run index.ts` or `bun index.ts` |
| Run a script | `bun run dev` (from package.json) |
| Install dependencies | `bun install` |
| Add a package | `bun add react` |
| Add dev dependency | `bun add -d @types/node` |
| Run tests | `bun test` |
| Watch tests | `bun test --watch` |
| Build bundle | `bun build ./src/index.ts --outdir ./dist` |
| Watch build | `bun build ./src/index.ts --outdir ./dist --watch` |
| List scripts | `bun run` (no args) |

### File Conventions

| File | Purpose |
|------|---------|
| `bunfig.toml` | Bun-specific configuration (optional, zero-config by default) |
| `package.json` | Dependencies, scripts, metadata |
| `bun.lock` | Lockfile (text format, replaces package-lock.json) |
| `tsconfig.json` | TypeScript configuration |
| `.env` | Environment variables (auto-loaded) |
| `*.test.ts`, `*_test.ts`, `*.spec.ts` | Test files (auto-discovered) |

### Configuration Sections in bunfig.toml

```toml
[install]
optional = true          # Install optional dependencies
dev = true              # Install dev dependencies
peer = true             # Install peer dependencies
linker = "hoisted"      # "hoisted" or "isolated"

[test]
root = "."              # Test root directory
coverage = false        # Enable coverage
timeout = 5000          # Per-test timeout in ms

[run]
shell = "system"        # "system" or "bun"
bun = true             # Auto-alias node to bun
```

## Decision Guidance

### When to Use X vs Y

| Scenario | Use | Why |
|----------|-----|-----|
| **Package installation** | `bun install` vs `npm install` | Bun is 25x faster; compatible with npm packages |
| **Running scripts** | `bun run` vs `npm run` | Bun is ~28x faster (6ms vs 170ms overhead) |
| **Testing** | `bun test` vs Jest | Built-in, Jest-compatible, no setup needed |
| **Bundling** | `bun build` vs esbuild | Integrated, handles full-stack apps, faster |
| **File I/O** | `Bun.file()` vs `fs.readFile()` | Bun APIs are optimized; use `node:fs` for mkdir/readdir |
| **HTTP server** | `Bun.serve()` vs Express | Native, fast; use Express for compatibility |
| **Linker strategy** | `hoisted` vs `isolated` | Hoisted: traditional npm (default for single packages); Isolated: strict deps (default for workspaces) |

## Workflow

### 1. Initialize a Project
```bash
bun init my-app
cd my-app
```
Choose template: Blank, React, or Library. Creates `package.json`, `tsconfig.json`, `index.ts`.

### 2. Install Dependencies
```bash
bun install
# or add specific packages
bun add react
bun add -d @types/node
```
Generates `bun.lock` (commit to version control).

### 3. Write and Run Code
```bash
# Create index.ts with your code
bun run index.ts
# or watch for changes
bun --watch run index.ts
```
Bun transpiles TypeScript/JSX on the fly; no build step needed for development.

### 4. Add Scripts to package.json
```json
{
  "scripts": {
    "dev": "bun run index.ts",
    "build": "bun build ./src/index.ts --outdir ./dist",
    "test": "bun test"
  }
}
```
Run with `bun run dev`, `bun run build`, etc.

### 5. Write Tests
```typescript
import { test, expect } from "bun:test";

test("addition", () => {
  expect(2 + 2).toBe(4);
});
```
Run with `bun test` or `bun test --watch`.

### 6. Build for Production
```bash
bun build ./src/index.ts --outdir ./dist --minify
```
Outputs optimized bundles; use `--target bun` for server code, `--target browser` for client.

### 7. Deploy
Commit `bun.lock` to version control. In CI, use `bun ci` (equivalent to `bun install --frozen-lockfile`) to ensure reproducible installs.

## Common Gotchas

- **Lifecycle scripts disabled by default**: Bun doesn't run `postinstall` scripts for security. Add trusted packages to `trustedDependencies` in `package.json` to enable.
- **Auto-install can mask issues**: By default, Bun auto-installs missing packages. Disable with `[install] auto = "disable"` in `bunfig.toml` for stricter dependency management.
- **Lockfile format changed**: Bun v1.2+ uses text `bun.lock` by default (not binary `bun.lockb`). Old projects can migrate with `bun install --save-text-lockfile --frozen-lockfile --lockfile-only`.
- **TypeScript errors on Bun global**: Install `@types/bun` and configure `tsconfig.json` with `"lib": ["ESNext"]` and `"module": "Preserve"`.
- **Watch mode flag placement**: Use `bun --watch run dev`, not `bun run dev --watch`. Flags after the script name are passed to the script itself.
- **Node.js compatibility**: Bun implements most Node.js APIs but not all. Check [nodejs-compat](/runtime/nodejs-compat) for gaps. Use `node:fs` for `mkdir`, `readdir`; use `Bun.file()` for optimized read/write.
- **Environment variables**: Bun auto-loads `.env`, `.env.local`, `.env.[NODE_ENV]`. Access via `process.env`, `Bun.env`, or `import.meta.env`.
- **Bundler doesn't type-check**: `bun build` transpiles but doesn't validate types. Run `tsc --noEmit` separately for type checking.
- **Test discovery**: Only finds `*.test.ts`, `*_test.ts`, `*.spec.ts`, `*_spec.ts`. Files must match these patterns.
- **Peer dependencies installed by default**: Unlike npm, Bun installs peer dependencies automatically. Use `--omit peer` to skip.

## Verification Checklist

Before submitting work with Bun:

- [ ] **Dependencies locked**: Commit `bun.lock` to version control
- [ ] **Scripts tested locally**: Run `bun run <script>` to verify it works
- [ ] **Tests passing**: Run `bun test` and confirm all tests pass
- [ ] **Build succeeds**: Run `bun build` and check output in `--outdir`
- [ ] **No TypeScript errors**: Run `tsc --noEmit` if type checking is required
- [ ] **Environment variables set**: Verify `.env` file exists and is in `.gitignore`
- [ ] **Trusted dependencies declared**: If using packages with lifecycle scripts, add to `trustedDependencies`
- [ ] **Lockfile up-to-date**: Run `bun install` to refresh `bun.lock` if `package.json` changed
- [ ] **Watch mode disabled**: Remove `--watch` flags before committing
- [ ] **No hardcoded paths**: Use `import.meta.dir`, `import.meta.file` for relative paths

## Resources

- **Comprehensive navigation**: https://bun.com/docs/llms.txt — Full page-by-page listing for agent navigation
- **Runtime API**: https://bun.com/docs/runtime/index — Execute scripts, manage environment, access globals
- **Package Manager**: https://bun.com/docs/pm/cli/install — Install, add, remove, update packages
- **Test Runner**: https://bun.com/docs/test/index — Write and run Jest-compatible tests
- **Bundler**: https://bun.com/docs/bundler/index — Bundle JavaScript, TypeScript, JSX for production

---

> For additional documentation and navigation, see: https://bun.com/docs/llms.txt
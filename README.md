# ContextSlim ⚡

**Zero-dependency semantic context minifier for AI coding agents.**

Condenses **TypeScript, JavaScript, Python, and Rust** codebases into clean interface skeletons—keeping types, signatures, traits, structs, and docstrings while stripping implementation noise.

[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-brightgreen.svg)](package.json)
[![Node.js 18+](https://img.shields.io/badge/Node.js-18%2B-green.svg)](package.json)

---

## The Problem

When coding agents (Cursor, Claude Code, Aider, Antigravity) need to understand how your repository fits together, pasting raw source files is the fastest way to sabotage them:
1. **Context window burn:** A handful of 800-line service files eats your token budget before the agent even reads the module it's supposed to edit.
2. **"Lost in the Middle" syndrome:** Buried under hundreds of lines of loop boilerplate and logging calls, LLMs miss the exact function signature or struct field that actually mattered.
3. **Heavy parser baggage:** Most repo-map tools pull in gigabytes of native grammars or tree-sitter bindings just to strip function bodies.

## The Solution

**ContextSlim** is a zero-dependency Node.js CLI and library that strips implementation bodies while keeping the exact semantic skeleton an LLM needs to navigate your codebase:
- **TypeScript / JavaScript** (`.ts`, `.tsx`, `.js`, `.jsx`, `.mjs`, `.cjs`): imports/exports, interfaces, types, enums, class/function signatures, and JSDoc/TSDoc.
- **Python** (`.py`, `.pyi`): imports, class/function definitions, decorators, type annotations, and docstrings.
- **Rust** (`.rs`): `///` and `//!` doc comments, `#[...]` attributes, `use`/`mod`/`type`/`const`/`static`/`struct`/`enum`/`trait`/`impl` headers, and `fn` signatures.

### Real Measured Impact

- **79.4% token reduction** measured on a real Rust CLI codebase while retaining every public module, struct, trait, and function signature.

---

## 60-Second Quickstart

Run directly via `npx`—zero installation, zero native builds:

```bash
# Minify a single file (TS, JS, Python, or Rust)
npx context-slim src/main.rs

# Minify an entire directory and print token savings to stderr
npx context-slim ./src --tokens

# Save a clean markdown context map for your agent prompt
npx context-slim ./src -o context.md

# Emit structured JSON (safe for >64 KB piped stdout)
npx context-slim ./src --json
```

---

## CLI Options

| Flag | Description |
| :--- | :--- |
| `-t, --tokens` | Print token reduction summary (files processed, original vs. slimmed tokens, % saved) |
| `-o, --output <file>` | Write minified output to a file |
| `--raw` | Output plain slimmed source without Markdown fences |
| `--json` | Emit structured JSON with per-file metrics (flushes stdout cleanly for large >64 KB payloads) |
| `-h, --help` | Display usage instructions |

Automatically ignores noisy directories (`node_modules`, `.git`, `.next`, `dist`, `build`, `target`, `coverage`, `.venv`, `venv`, `__pycache__`, `.turbo`, `out`, and dotfiles).

---

## Programmatic Usage

Use ContextSlim directly inside your own Node.js agent tooling or MCP servers:

```javascript
import { slimCode, computeReduction } from 'context-slim';

const tsCode = `
export function processPayment(amount: number): boolean {
  // 50 lines of payment processing logic...
  return true;
}
`;

const minified = slimCode(tsCode, 'javascript');
console.log(minified);
// export function processPayment(amount: number): boolean { /* implementation truncated */ }

const rustMinified = slimCode(rustSource, 'rust');
const pyMinified = slimCode(pythonSource, 'python');
const stats = computeReduction(tsCode, minified);
```

Exported helpers: `slimCode`, `slimJavaScript`, `slimPython`, `slimRust`, `estimateTokens`, `computeReduction`, `collectFiles`, `processFile`, `getLanguageForFile`, `formatAsMarkdown`.

---

## How It Works

```text
Source Tree (.ts/.js/.py/.rs) ──▶ Language Parser ──▶ Body Stripper ──▶ Markdown / Raw / JSON Map
                                   (0 dependencies)    (keeps types,
                                                        signatures & docs)
```

- **Zero runtime dependencies:** Pure Node.js ESM (`>=18.0.0`). Nothing to compile, no native addons to break across platforms.
- **Deterministic & local-first:** No network calls, no LLM summarization pass, no hallucinated signatures—what comes out is verbatim from your source files.

---

## Governance & Security

- [ARCHITECTURE.md](ARCHITECTURE.md) — System flow and deterministic execution model
- [SECURITY.md](SECURITY.md) — Security policy
- [CONTRIBUTING.md](CONTRIBUTING.md) — How to contribute and run `npm test`
- [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) — Community standards
- [LICENSE](LICENSE) — Apache License 2.0

<p align="center">
  <img src="assets/formulavize_logo.svg" alt="Formulavize logo" width="120" />
</p>

<h1 align="center">formulavize</h1>

<p align="center">
  Stylizeable workflow diagrams from <strong>fiz</strong>.
  <br />
  <a href="https://editor.formulavize.com">Try it</a>
  ·
  <a href="https://docs.formulavize.com">Documentation</a>
</p>

<p align="center">
  <a href="http://commitizen.github.io/cz-cli/"><img src="https://img.shields.io/badge/commitizen-friendly-brightgreen.svg" alt="Commitizen friendly" /></a>
</p>

Formulavize is a split-pane editor for **fiz**, a small domain-specific language
for describing directed acyclic graphs. You write a fiz recipe on the left; it is
parsed, compiled into a DAG, and drawn on the right as you type.

```
*node{ text-valign: "center"; text-halign: "center" }
%multiply{ background-color: #33acff; label: "×" }

v_squared = multiply(v(), v())
v_cubed = multiply(v_squared, v())
output(v_cubed)
```

Every call is a node, every argument is an edge, and everything else — styles,
namespaces, imports, renderer choice — is about how that graph is organized and
drawn.

## Features

- **Live editor** — CodeMirror 6 with fiz syntax highlighting, autocomplete,
  inline diagnostics, and color swatches in style blocks.
- **A language for DAGs** — calls, variables, namespaces, and imports, so a
  graph can be composed out of reusable pieces instead of hand-placed boxes.
- **CSS-like styling** — reusable style tags, per-call style blocks, and
  name-based bindings that style every call sharing a name.
- **Pluggable renderers** — the app ships a Cytoscape.js renderer (dagre, ELK,
  breadthfirst, and manual layouts) plus a minimal text renderer; a recipe picks
  one with `^<name>{ }`.
- **Interactive tutorial** — the language taught one puzzle at a time, in the
  app, with per-module level select and saved progress.
- **Light, dark, and system themes**, carried through the editor and the
  rendered graph alike.
- **Debug mode** — tabs beside the graph dumping the AST, the DAG, the error
  report, the completion index, and the resolved import tree.

The same recipes render outside the browser with
[`fviz`](https://github.com/formulavize/cli-formulavize), the command line
renderer.

## Getting Started

Requirements: **Node.js >= 26**, **pnpm >= 12** (this package is pnpm-only).

```sh
pnpm install
pnpm dev        # Vite dev server
```

Then open the URL Vite prints. The app starts with an example recipe loaded; the
graduation-cap button in the toolbar opens the tutorial.

## The fiz Language

| Construct            | Syntax                   | Example                       |
| -------------------- | ------------------------ | ----------------------------- |
| Call                 | `name(args)`             | `f(x, y)`                     |
| Assignment           | `lhs = rhs`              | `y = f(x)`                    |
| Namespace            | `name[ stmts ]`          | `prep[ y = f(x) ]`            |
| Qualified name       | `name.name`              | `prep.y`                      |
| Import               | `name @ "path.fiz"`      | `lib @ "./lib.fiz"`           |
| Style tag            | `#name{ styles }`        | `#finish{ border-width: 4 }`  |
| Style on a call      | `name(args){ styles }`   | `f(x){ #finish }`             |
| Style binding        | `%keyword{ styles }`     | `%rest{ color: #0a0 }`        |
| Global style binding | `*keyword{ styles }`     | `*node{ color: #eee }`        |
| Renderer directive   | `^name{ keys }`          | `^cytoscape{ layout: "elk" }` |
| About note           | `~name{ keys }`          | `~author{ name: "Ada" }`      |
| Comments             | `// line`, `/* block */` | `// a comment`                |

The [language guide](https://docs.formulavize.com/guide/calls-and-variables)
walks through these in order; the
[syntax reference](https://docs.formulavize.com/reference/language-syntax) is
the complete list.

## Architecture

This repository is the browser app: it hosts the editor, supplies the compiler
frontend, registers the renderers it ships with, and asks whichever one the
recipe selected to draw. The grammar, the compiler, the renderer contract and
the renderers themselves each live in their own package, consumed from npm.

```
fiz source (CodeMirror editor)
  → [@formulavize/lang-fiz / lezer-fiz]            → Lezer syntax tree
  → [@formulavize/compiler-frontend-fiz]           → Dag
  → [@formulavize/renderer-api-formulavize]        → the renderer the recipe selected
  → [@formulavize/renderer-cytoscape-formulavize]  → interactive graph
```

The packages this app composes, all published to npm:

| Package                                                                                                                    | What it is                             |
| -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| [`@formulavize/lezer-fiz`](https://www.npmjs.com/package/@formulavize/lezer-fiz)                                           | The Lezer grammar for fiz              |
| [`@formulavize/lang-fiz`](https://www.npmjs.com/package/@formulavize/lang-fiz)                                             | CodeMirror 6 language integration      |
| [`@formulavize/compiler-frontend-fiz`](https://www.npmjs.com/package/@formulavize/compiler-frontend-fiz)                   | source → AST → `Dag`, renderer-neutral |
| [`@formulavize/renderer-api-formulavize`](https://www.npmjs.com/package/@formulavize/renderer-api-formulavize)             | The renderer contract and registry     |
| [`@formulavize/renderer-cytoscape-formulavize`](https://www.npmjs.com/package/@formulavize/renderer-cytoscape-formulavize) | The default Cytoscape.js renderer      |
| [`@formulavize/renderer-minimal-formulavize`](https://www.npmjs.com/package/@formulavize/renderer-minimal-formulavize)     | A text renderer; the reference plugin  |

[AGENTS.md](AGENTS.md) has the design notes: what belongs in this package and
what belongs in a sibling, how the `src/` tree is laid out, how a renderer is
registered, and the dependency rules that keep `Dag` one type across the
boundary.

## Scripts

| Command              | Does                                  |
| -------------------- | ------------------------------------- |
| `pnpm dev`           | Vite dev server                       |
| `pnpm build`         | Type-check with `vue-tsc`, then build |
| `pnpm serve`         | Preview a production build            |
| `pnpm test`          | Vitest unit and integration tests     |
| `pnpm test:watch`    | Vitest in watch mode                  |
| `pnpm test:coverage` | Coverage report                       |
| `pnpm test:lint`     | ESLint                                |
| `pnpm test:format`   | Prettier check                        |
| `pnpm format`        | Prettier write                        |

Run a single test file with `pnpm vitest run tests/unit/path/to/file.test.ts`.

## Contributing

- Commits follow [Conventional Commits](https://www.conventionalcommits.org),
  enforced by commitlint; `pnpm cz` (commitizen) will prompt you through one.
- Husky and lint-staged run ESLint and Prettier on staged files before a commit.
- PR titles are linted, and CI runs build, tests, lint, and format on every PR.
- Releases are cut by release-please from the commit history, and `main` deploys
  to [editor.formulavize.com](https://editor.formulavize.com) via GitHub Pages.

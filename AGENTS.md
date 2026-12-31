# AGENTS.md

Design notes for `@formulavize/editor-formulavize`. Read this before changing
how the app compiles, registers renderers, or installs — it is the browser-side
**host** of a boundary whose other side lives in five sibling packages, and most
of what can go wrong here is a dependency resolving twice rather than a bug in
this code.

## Project overview

This package is the split-pane web app: a CodeMirror editor on the left, a
rendered graph on the right. It is the **host** on the browser side of the
renderer boundary — the role `cliMain.ts` plays in `cli-formulavize`. It
supplies the single copy of the compiler frontend, registers the renderers it
ships with, and asks whichever one the recipe resolved to for a drawing.

What it is _not_ is where any of those things live. Three refactors moved them
out, each with its history intact:

| Was                                              | Is now                                        |
| ------------------------------------------------ | --------------------------------------------- |
| `src/compiler/`                                  | `@formulavize/compiler-frontend-fiz`          |
| `src/rendererApi/`                               | `@formulavize/renderer-api-formulavize`       |
| `src/renderers/cyDag/`                           | `@formulavize/renderer-cytoscape-formulavize` |
| `src/renderers/minExample/`                      | `@formulavize/renderer-minimal-formulavize`   |
| `src/cli/`, `src/renderers/headlessRenderers.ts` | `@formulavize/cli-formulavize`                |

None of those paths exist any more. **Do not reintroduce one**: a feature the
app and the CLI both need belongs in the compiler frontend, the contract, or a
renderer, not here and in the CLI twice.

`main` deploys to [editor.formulavize.com](https://editor.formulavize.com).

## Setup

Node >= 26, pnpm >= 12. The `preinstall` script runs `only-allow pnpm`, so npm
and yarn are refused outright.

```sh
pnpm install
```

If this repo is checked out inside an outer pnpm workspace — a local
development overlay that links the sibling repos side by side — installing
needs `--ignore-workspace`, or pnpm walks up, finds that outer root and writes
**its** lockfile, leaving this repo's untouched and stale:

```sh
pnpm install --ignore-workspace                  # install
pnpm install --ignore-workspace --lockfile-only  # after editing package.json
```

That flag also discards this repo's `pnpm-workspace.yaml` along with its
`packages:`, so such an install can end in `ERR_PNPM_IGNORED_BUILDS`, or refuse
a freshly published version, **over entries the file plainly lists**. The
install itself completed; the error is local noise. Those two settings can
therefore only be verified the way CI reads them — copy the repo somewhere it
stands alone and run `pnpm install --frozen-lockfile` there:

```sh
rsync -a --exclude node_modules --exclude dist --exclude coverage \
  ./ /tmp/ci-check/ && cd /tmp/ci-check && pnpm install --frozen-lockfile
```

That is also the way around a lockfile refresh that `minimumReleaseAge` has
blocked after a sibling publish: resolving in the copy honours
`minimumReleaseAgeExclude`, and the resulting `pnpm-lock.yaml` can be copied
back.

**This repo has its own `pnpm-workspace.yaml` and `pnpm-lock.yaml`, and that
pair is what CI installs from** (`actions/checkout` of this repo alone, then
`pnpm install --frozen-lockfile`). A dependency, an `allowBuilds` entry or a
`minimumReleaseAgeExclude` entry added only to an outer workspace root works
locally and fails in CI. When working inside one, run `pnpm install` from that
root as well after editing `package.json`, so its lockfile stays in sync too.

## Build and test commands

```sh
pnpm dev           # vite dev server
pnpm build         # vue-tsc --noEmit, then vite build
pnpm serve         # preview a production build
pnpm test          # vitest run
pnpm test:watch    # vitest
pnpm test:coverage # vitest run --coverage
pnpm test:lint     # eslint .
pnpm test:format   # prettier . --check
pnpm format        # prettier . --write
```

`pnpm build` type-checks first and the two are chained with `&&`, so a type
error fails the build — and the deploy — before anything is emitted. `vue-tsc`
pins `typescript` to 6; see "Pending: replace vue-tsc with
`@vue/content-mapper`" below.

## Package boundary

**This package is the browser host and the editing experience.** Keep out:

- **Compiler internals.** Source goes in through `Compiler`; what comes back is
  an AST, a `Dag` and a list of diagnostics. Nothing here constructs or mutates
  either tree.
- **Any renderer's vocabulary.** The app never names a cytoscape property, a
  layout key or an ELK option prefix. `rendererPropertyCompleter.ts` offers
  whatever the active renderer's `completions` returns, and a directive block's
  `key: value` pairs are passed through whole — that `layout` narrows the rest
  is the renderer's business, not this layer's.
- **The renderer contract itself.** `IRenderer`, `RendererPlugin`,
  `ExportFormat` and the registry are `renderer-api-formulavize`'s. A renderer
  cannot implement a contract that lives inside the app consuming it.
- **`node:*` and anything terminal-shaped.** No file system, no argument
  parsing, no headless rendering stack. That is `cli-formulavize`.

**Registering a renderer touches exactly one existing file**:
`src/renderers/defaultRenderers.ts`. Add the package as a dependency, import
its plugin, append it to the list — first entry is the default, used when a
recipe selects none. `renderer-minimal-formulavize` is the worked reference.
A renderer that the CLI ships too is registered in **both** that list and
`cli-formulavize`'s `src/headlessRenderers.ts`.

### Dependency rules

The compiler frontend's peers — `@codemirror/language`, `@codemirror/lint`,
`@codemirror/state`, `@lezer/common`, `@formulavize/lang-fiz` — are
**dependencies of this package**, because the host is what supplies them. Keep
them declared even where only the compiler reaches for one.

**Never let a second copy of `@lezer/common` or `@codemirror/state` resolve.**
Two copies break `instanceof` on `Tree` and `TreeCursor`, and two copies of the
compiler frontend make `Dag` two unrelated types (`TS2345 … separate
declarations of a private property 'id'`). Check with:

```sh
ls -d node_modules/.pnpm/@formulavize+compiler-frontend-fiz*  # exactly one
```

Both renderer packages are pinned at `^1.0.1` or later, where `vue` became an
**optional** peer. Unlike the CLI, this app genuinely needs Vue — it imports
each renderer's `.` entry, component and all — so the optionality costs it
nothing and the range exists to keep the CLI's install Vue-free.

`jsdom` is a **devDependency**, for the three test files that opt into
`@vitest-environment jsdom`. The headless rendering stack (`jsdom` plus
`@napi-rs/canvas` as optional peers of the cytoscape renderer) belongs to the
CLI; nothing here imports a `./headless` subpath.

**There is no router.** The app is a single view; `vue-router` was a declared
dependency that nothing imported and was removed. Do not re-add it without an
actual route — note that Vuetify references `vue-router` in its `.d.ts` files,
but `vue-tsc` type-checks clean without it as long as no component uses `to`.

Local edits to a sibling package are **not** picked up here: this repo lists no
`packages:` of its own, and where an outer overlay does list them it keeps
`link-workspace-packages` off, so every `@formulavize/*` dep resolves from the
registry rather than from a checkout. `workspace:*` does not work
either — this repo is its own workspace root with no `packages:` key, so
`pnpm build` reports the sibling is "not present in the workspace", and linking
development directories is worse than useless because each carries its own copy
of the compiler frontend. To verify against something unpublished, pack it:

```sh
cd ../renderer-api-formulavize && pnpm pack --pack-destination /tmp/tb
# point this package's dep at file:/tmp/tb/<name>-<version>.tgz
cd ../editor-formulavize && pnpm install --ignore-workspace
```

Swap the range back to `^x.y.z` before committing.

## Architecture

```
fiz source (CodeMirror editor)
  → [@formulavize/lang-fiz / lezer-fiz]            → Lezer syntax tree
  → [@formulavize/compiler-frontend-fiz]           → AST → Dag
  → [@formulavize/renderer-api-formulavize]        → the renderer the recipe selected
  → [@formulavize/renderer-cytoscape-formulavize]  → interactive graph
```

| Path                    | Holds                                                            |
| ----------------------- | ---------------------------------------------------------------- |
| `src/App.vue`           | The wiring point: layout, debug tabs, popups, tutorial lifecycle |
| `src/main.ts`           | Vuetify setup, tab components, telemetry init, mount             |
| `src/components/`       | Editor, graph view, toolbar, popups, text dumps, confetti        |
| `src/composables/`      | `useCompilation`, `useRendererRegistry`, `useAppTheme`           |
| `src/renderers/`        | `defaultRenderers.ts` — the one renderer registration list       |
| `src/autocomplete/`     | The completion index and its CodeMirror sources                  |
| `src/editor/`           | CodeMirror extensions that are not completions                   |
| `src/tutorial/`         | Lesson plan, puzzlets, progress, the default example recipe      |
| `src/analytics/`        | Summary statistics computed from a compilation                   |
| `src/telemetry/`        | Anonymous, bounded usage events                                  |
| `src/optionsStore.ts`   | Persisted user options, on `versionedStore.ts`                   |
| `src/versionedStore.ts` | Versioned `localStorage` wrapper                                 |

### App.vue is wiring, not logic

It holds the splitpanes layout, the debug tabs, the popups and the tutorial
lifecycle, and delegates everything else to composables. Work that grows here
belongs in a composable instead.

Debug mode swaps the single graph pane for tabs that dump the AST, the DAG, the
error report, the completion index and the resolved import tree. Those dumps are
the compiler's own `debugDumpTree` / `debugDumpDag` / `makeErrorReport` — the
app formats nothing itself.

### The composables

- **`useCompilation`** owns the compile cycle. Two orderings in it are load
  bearing and commented in place: the completion index is rebuilt only when the
  AST dump actually changed, and `await nextTick()` hands diagnostics to the
  editor **before** the tutorial callback runs, because positions computed for
  one document cannot be applied to a document the tutorial header has already
  moved on from.
- **`useRendererRegistry`** adds nothing but Vue reactivity on top of
  `RendererRegistry`, so the editor and the CLI resolve renderers identically.
  `markRaw` keeps Vue from walking into renderer components and completion
  tables, which are plain data the app only reads.
- **`useAppTheme`** resolves `light | dark | system` against
  `prefers-color-scheme`, then applies it twice: Vuetify's own theme, and a
  `dark` class on `<html>` that the CSS custom properties in `App.vue` key off.
  The resolved theme is also passed down to the renderer as `isDark`.

### Renderers are hosted, never named

`GraphView.vue` knows only `RendererComponent` and `IRenderer`. It mounts
whatever component it is handed via `<component :is>`, and `export()` delegates
to that renderer's own implementation. An absent renderer component leaves the
canvas empty rather than failing to mount.

### TextEditor and the tutorial header

Tutorial mode reserves the top of the document for instructions and a worked
example, protected by a transaction filter and two `StateField`s tracking how
far the header and examples sections reach. Every programmatic write carries
the annotations in `programmaticWriteAnnotations`, which both bypass that
protection and set `Transaction.addToHistory.of(false)` — the tutorial types one
character at a time, and an undo of the editor's own typing animation is never
what ctrl-z is being asked for. `history()` sits in a `Compartment` so that
replacing the whole document can reset it.

### Autocomplete

`autocompletionFactory.ts` walks the AST into a `CompletionIndex` of tokens and
context scenarios; `autocompleter.ts` turns those into CodeMirror sources; and
`rendererPropertyCompleter.ts` offers the active renderer's declared
properties, filtered by element type inside a global style binding and by
renderer name inside a `^<name>{ }` block.

Two rules keep it honest:

- **It decides nothing the compiler already decides.** `processImports` asks
  `astUtility.getDeclaredImports`, the same answer `getImportsFromRecipe` is
  built on, so the completions and the debug import dump cannot disagree about a
  form one of them forgot. A `DeclaredImport` carries `isAssigned` because the
  two forms scope differently, and what is offered follows what the dag
  resolves: an alias becomes a namespace whether written bare or assigned; a
  bare import with no alias flattens into the importing scope; an assigned
  import with no alias lands in an unnamed scope nothing reaches into, so only
  the assigned variable is offered.
- **It decides nothing the renderer decides.** Directive properties are
  whatever `completions` returned. `scrapeDeclaredProps` reads the keys already
  written in a block straight from the text so a renderer can narrow its own
  offering before the debounced compile catches up — the values are read as
  written and never interpreted.

### Editor extensions

`colorPicker.ts` puts an `<input type="color">` swatch beside every style value
that names a color. One pass covers all three forms a fiz recipe can write one
in, because lezer-fiz groups `ColorLiteral` and `StringLiteral` under
`StyleValue`; a pick is written back in the form the recipe used, keeping its
quoting and carrying any alpha through untouched.

It replaced `@uiw/codemirror-extensions-color`, whose other branches
(`CallExpression` for `rgb()`/`hsl()`, `ValueName` for a bare `red`) are CSS
grammar node names a fiz tree never contains. **Which properties hold colors is
decided by name** (`color`, `*-color`, `*-colors`), not asked of the renderer,
which is what keeps this renderer-neutral.

### Tutorial

A `Lesson` is `LudicModule`s of `Puzzlet`s, each puzzlet a set of typed
instruction/example animation steps plus `successCriteria` checked against each
`Compilation`. `lessonPlan.ts` assembles the modules; intro and outro are
defined inline there.

Progress is a **single flat puzzlet index** in `localStorage`, so inserting or
reordering a module changes what a saved index means — bump
`TUTORIAL_PROGRESS_VERSION` when that happens and stale progress is discarded.
`VersionedStore` does that discarding generally: a version mismatch returns the
defaults, and every `localStorage` access is wrapped, so a blocked or absent
store degrades to defaults rather than throwing.

### Analytics and telemetry are separate things

- `src/analytics/` computes structural, namespace, styling, variable and import
  statistics from a `Compilation`. It is **currently exercised only by its
  tests** — nothing in the app or the telemetry path calls `createSummaryStats`
  yet.
- `src/telemetry/` sends anonymous pageviews and a handful of named events via
  Swetrix. The rules there are strict and worth preserving: **never pass user
  text** — event metadata is bounded enums, booleans or small integers, never
  fiz source, compiler output, error messages, import URLs or a typed export
  file name. The Swetrix project ID is public browser-side config, not a
  credential. All formulavize sites report into one project, so each pageview
  carries a `site` meta tag to keep this app's `/` distinct from the landing
  page's. The `typeof window === "undefined"` guard is not cosmetic: vitest runs
  in the node environment by default, which makes every call inert under test
  with no mock.

## Pending: replace vue-tsc with `@vue/content-mapper`

`typescript` is held at `^6`, and **ncu proposes `^7` on every run: reject it**
(`ncu --reject typescript`) until the steps below are taken. Two things hold it
there:

- `vue-tsc` 3 loads `typescript/lib/tsc`, which TypeScript 7 no longer ships,
  so `pnpm build` fails with `ERR_PACKAGE_PATH_NOT_EXPORTED` (its
  `typescript: >=5.0.0` peer range does not say so). Its replacement is
  `@vue/content-mapper`, Vue language tools v4: a TypeScript 7.1 content mapper
  that `tsc` itself loads.
- `typescript-eslint` peers `typescript <6.1.0` (8.79.0, as of 2026-12-31).

The renderer packages carry the same plan for the first blocker; they emit
declarations, this app only type-checks, so this one is simpler on that side
and harder on the ESLint side.

### When to do it

ncu does not report `@vue/content-mapper`, since it is not a dependency yet.
When ncu offers `typescript` 7, check both blockers by hand:

```sh
npm view @vue/content-mapper dist-tags
npm view typescript-eslint peerDependencies
```

Act once the mapper's `latest` is a 4.x **without** a prerelease suffix — at
the time of writing, `latest` points at `4.0.0-alpha.0`, so the tag alone is
not proof — and vuejs/language-tools#6170, the v4 PR, has merged. Re-read the
package README's "Configuration" section first: it states the TypeScript and
Node versions it needs (7.1 or later, and Node 20.19 or 22.12 or later, as of
alpha.21).

The ESLint blocker decides how TypeScript 7 arrives:

- **`typescript-eslint` accepts TypeScript 7 by then:** move `typescript`
  itself to `^7` and skip the alias below.
- **It still does not:** keep `typescript` on `^6` for ESLint, and install
  TypeScript 7.1 beside it under the alias `@typescript/native`, which the
  mapper's README documents for exactly this case — it takes `typescript` when
  that is 7.1 or later, and `@typescript/native` otherwise.

### Steps

1. `pnpm remove vue-tsc`, then
   `pnpm add -D @vue/content-mapper@^4 "@typescript/native@npm:typescript@^7.1"`
   (or `typescript@^7` in place of the alias; see above).
2. In `tsconfig.json`, beside `compilerOptions` (not inside it), add:

   ```jsonc
   "contentMappers": [
     { "package": "@vue/content-mapper", "extensions": [".vue"], "include": ["src/**/*"] }
   ]
   ```

   `include` keeps a dependency's compiled `.vue` files out of the mapper,
   which the README warns would otherwise hide types that only their
   declarations export.

3. Change `build` to
   `node node_modules/@typescript/native/bin/tsc --runExternalCode --noEmit && vite build`
   (plain `tsc` if `typescript` itself is on 7). Name the binary explicitly
   with the alias: both packages ship a `tsc` bin, and which one
   `node_modules/.bin/tsc` points at is not something to rely on. The flag is
   what lets `tsc` run the mapper, which is code from `node_modules` executing
   inside the type checker. ESLint is unaffected: it loads `typescript` as a
   library, which stays on 6.
4. Fix what v4's template checks report. Its checks are always strict, and a
   trial found 8 errors that `vue-tsc` 3 lets through:
   - **`<tabs>` / `<tab>` in `App.vue` (7 errors).** `main.ts` registers them
     globally from `vue3-tabs-component`, whose import is untyped (its
     `exports` map names no types), so v4 does not know them as components.
     Declaring them clears all 7; this was tested:

     ```ts
     // src/globalComponents.d.ts
     import type { DefineComponent } from "vue";

     declare module "vue" {
       interface GlobalComponents {
         tabs: DefineComponent<{ options?: Record<string, unknown> }>;
         tab: DefineComponent<{ name: string }>;
       }
     }
     ```

   - **`v-model="scalingPct"` in `ExportOptionsPopup.vue` (1 error).**
     `scalingPct` starts as `100` in `data()`, so it is typed `number`, but a
     `v-text-field` writes strings into it. `v-model.number` does not clear it:
     it types the value `string | number`, which is accurate, since Vue falls
     back to the raw string for input that is not numeric, an empty field
     included. Type it `number | string` and convert where it is used
     (`scalingFactor: Number(this.scalingPct) / 100`, and the `scalingRules`).

5. Delete `src/shims-vue.d.ts` and its entry in the `ignores` of
   `eslint.config.mjs`. The mapper types `.vue` imports itself; the trial
   reported the same errors with and without the shim.
6. Update the docs that name `vue-tsc`: the `pnpm build` line under "Build and
   test commands", the Vuetify `vue-router` note under "Dependency rules", and
   the `pnpm build` row in `README.md`. Then delete this section.

### Verifying

```sh
pnpm build && pnpm test && pnpm test:lint && pnpm test:format
ls dist/assets | grep -E 'cytoscape-(elk|dagre)-'   # both chunks still split
```

The type-check has to fail on a real error, since `pnpm build` gates the
deploy: introduce one in a `.vue` template and confirm `pnpm build` stops.

A trial on a scratch copy on 2026-12-31 (TypeScript 7.1.2 as
`@typescript/native`, `typescript` 6.0.3, `@vue/content-mapper`
4.0.0-alpha.21) type-checked the app in about half a second with the 8 errors
above, 1 once the global components were declared; ESLint passed and
`vite build` succeeded.

## Testing instructions

`tests/unit/` mirrors `src/`; `tests/integration/` covers the composables and
renderer registration; `tests/samples/` holds `.fiz` fixtures. Vitest picks up
`tests/**/*.test.ts`, and tests import through the `src/*` alias
(`src/optionsStore`), not relatively.

```sh
pnpm test
pnpm vitest run tests/unit/path/to/file.test.ts   # one file
```

The default environment is **node**, which is why telemetry is inert and why
anything needing a DOM opts in per file with `@vitest-environment jsdom` —
three files do (`tests/unit/editor/colorPickerView.test.ts`,
`tests/unit/components/textEditor.test.ts`,
`tests/integration/renderers/defaultRenderers.test.ts`). That, and nothing
else, is what `jsdom` is a devDependency for.

CI runs three workflows on every PR — build, tests, and lint plus format — each
installing with `--frozen-lockfile`.

## Commit and PR guidelines

Conventional commits, enforced by commitlint; `pnpm cz` prompts through one.
Husky and lint-staged run ESLint and Prettier on staged files. PR titles are
linted too. Commits feed release-please, which opens the version-bump PR.

release-please runs from a manifest config: `release-please-config.json`
holds the settings and `.release-please-manifest.json` the current version,
which each release PR bumps along with `package.json`. Do not edit either
version by hand. `include-component-in-tag` is `false` so tags stay plain
`vX.Y.Z`, like `v1.17.2`; manifest mode otherwise defaults to
`editor-formulavize-vX.Y.Z`, which would not match the existing tags. The app
is not published to npm, so unlike `lezer-fiz` and `lang-fiz` the workflow has
no publish job; a release is only a tag, a GitHub release and `CHANGELOG.md`.

## Deployment

`.github/workflows/deploy.yaml` publishes to GitHub Pages on every push to
`main`. Two details matter when touching the build:

- `vite.config.ts` reads `BASE_PATH`, which the workflow fills from
  `actions/configure-pages`, so a project site served from a subpath gets
  matching asset URLs. Unset — dev, or the custom domain — means root.
- `public/CNAME` pins the custom domain. It ships as a build asset; removing it
  moves the site back to the `github.io` URL.

After a build, confirm the layout extensions are still code-split: `dist/assets/`
must contain separate `cytoscape-elk-*.js` and `cytoscape-dagre-*.js` chunks.
They load through dynamic `import()` inside the cytoscape renderer, and that is
the only thing keeping elkjs out of the main bundle.

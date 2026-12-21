import { describe, test, expect, vi, beforeEach, afterEach } from "vitest";
import { effectScope, nextTick, watch } from "vue";
import { flushPromises } from "@vue/test-utils";
import { EditorState } from "@codemirror/state";
import { fizLanguage } from "@formulavize/lang-fiz";
import { Dag } from "@formulavize/compiler-frontend-fiz/dag";
import { RecipeTreeNode } from "@formulavize/compiler-frontend-fiz/ast";
import { CompletionIndex } from "src/autocomplete/autocompletion";
import { useCompilation } from "src/composables/useCompilation";

function createEditorStateFromSource(source: string): EditorState {
  return EditorState.create({
    doc: source,
    extensions: [fizLanguage],
  });
}

describe("useCompilation", () => {
  let scope: ReturnType<typeof effectScope>;

  // Watchers must be created inside an effect scope so their reactive
  // effects are disposed with the test rather than leaking into the next one.
  function setupCompilation(...args: Parameters<typeof useCompilation>) {
    const compilation = scope.run(() => useCompilation(...args));
    if (!compilation) throw new Error("effect scope was stopped before setup");
    return compilation;
  }

  // Compilation is watcher driven and asynchronous, so let both the reactive
  // update and the compiler promise resolve before asserting.
  async function settle(): Promise<void> {
    await nextTick();
    await flushPromises();
  }

  beforeEach(() => {
    scope = effectScope();
  });

  afterEach(() => {
    scope.stop();
  });

  test("initializes with default values", () => {
    const { curAst, curDag, curErrors, curDiagnostics, curImportDump } =
      setupCompilation(() => false);

    expect(curAst.value).toBeInstanceOf(RecipeTreeNode);
    expect(curDag.value).toBeInstanceOf(Dag);
    expect(curErrors.value).toEqual([]);
    expect(curDiagnostics.value).toEqual([]);
    expect(curImportDump.value).toBe("(no imports)");
  });

  test("updateEditorState triggers compilation", async () => {
    const { updateEditorState, curDag } = setupCompilation(() => false);

    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    expect(curDag.value.getNodeList()).toHaveLength(1);
    expect(curDag.value.getNodeList()[0].name).toBe("f");
  });

  test("compilation with multiple nodes produces correct DAG", async () => {
    const { updateEditorState, curDag } = setupCompilation(() => false);

    updateEditorState(createEditorStateFromSource("a = f(); b = g(a);"));
    await settle();

    expect(curDag.value.getNodeList()).toHaveLength(2);
    expect(curDag.value.getEdgeList()).toHaveLength(1);
  });

  test("compilation errors produce diagnostics", async () => {
    const { updateEditorState, curErrors, curDiagnostics } = setupCompilation(
      () => false,
    );

    // Reference an undefined variable
    updateEditorState(createEditorStateFromSource("f(undefinedVar)"));
    await settle();

    expect(curErrors.value.length).toBeGreaterThan(0);
    expect(curDiagnostics.value.length).toBeGreaterThan(0);
  });

  test("onCompilationComplete callback is called", async () => {
    const callback = vi.fn();
    const { updateEditorState } = setupCompilation(() => false, callback);

    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    expect(callback).toHaveBeenCalledTimes(1);
    expect(callback.mock.calls[0][0].DAG.getNodeList()).toHaveLength(1);
  });

  // The editor applies arriving diagnostics to whatever document it is holding
  // at the time, and CodeMirror maps applied diagnostics through later changes
  // itself. So the diagnostics have to reach it before anything else reacts to
  // this compilation: tutorial mode rewrites the editor's header from the
  // callback below, and positions computed for the pre-rewrite document cannot
  // be placed in the rewritten one.
  test("diagnostics reach their watchers before onCompilationComplete", async () => {
    const order: string[] = [];
    const { updateEditorState, curDiagnostics } = setupCompilation(
      () => false,
      () => order.push("compilation-complete"),
    );
    // Flushed like the editor's own watcher on the prop this ref feeds.
    scope.run(() => watch(curDiagnostics, () => order.push("diagnostics")));

    updateEditorState(createEditorStateFromSource("f(undefinedVar)"));
    await settle();
    order.length = 0;

    // The second compilation is the one that pins the order. Its AST dump is
    // unchanged, so the completion index is not rebuilt and none of the awaits
    // between publishing the diagnostics and the callback run -- which is the
    // state a tutorial header rewrite leaves things in, since a comment does
    // not change the dump either.
    updateEditorState(createEditorStateFromSource("f(undefinedVar) // note"));
    await settle();

    expect(order).toEqual(["diagnostics", "compilation-complete"]);
  });

  test("repaint re-triggers compilation with same content", async () => {
    const callback = vi.fn();
    const { updateEditorState, repaint } = setupCompilation(
      () => false,
      callback,
    );

    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    expect(callback).toHaveBeenCalledTimes(1);

    repaint();
    await settle();

    expect(callback).toHaveBeenCalledTimes(2);
  });

  test("shouldDumpImports controls import dump generation", async () => {
    // When shouldDumpImports returns false, import dump stays at default
    const resultFalse = setupCompilation(() => false);
    resultFalse.updateEditorState(createEditorStateFromSource("f()"));
    await settle();
    expect(resultFalse.curImportDump.value).toBe("(no imports)");

    // When shouldDumpImports returns true, dumpImportTree is called
    // (still returns "(no imports)" for source with no imports, but the
    // code path is exercised)
    const resultTrue = setupCompilation(() => true);
    resultTrue.updateEditorState(createEditorStateFromSource("f()"));
    await settle();
    expect(resultTrue.curImportDump.value).toBe("(no imports)");
  });

  test("completion index is updated after compilation", async () => {
    const { updateEditorState, curCompletionIndex } = setupCompilation(
      () => false,
    );

    expect(curCompletionIndex.value).toBeInstanceOf(CompletionIndex);

    updateEditorState(createEditorStateFromSource("a = f()"));
    await settle();

    // After compilation, the completion index should be rebuilt
    expect(curCompletionIndex.value).toBeInstanceOf(CompletionIndex);
  });

  test("error reporter is updated with new document", async () => {
    const { updateEditorState, curErrorReporter } = setupCompilation(
      () => false,
    );

    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    // Error reporter should be created with the new document
    expect(curErrorReporter.value).toBeDefined();
  });

  test("completion index is reused when AST structure is unchanged", async () => {
    const { updateEditorState, curCompletionIndex } = setupCompilation(
      () => false,
    );

    // First compilation
    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    const firstIndex = curCompletionIndex.value;

    // Second compilation with trailing space — same AST structure
    updateEditorState(createEditorStateFromSource("f() "));
    await settle();

    // Reference identity should be preserved (no rebuild)
    expect(curCompletionIndex.value).toBe(firstIndex);
  });

  test("completion index is rebuilt when AST structure changes", async () => {
    const { updateEditorState, curCompletionIndex } = setupCompilation(
      () => false,
    );

    updateEditorState(createEditorStateFromSource("f()"));
    await settle();

    const firstIndex = curCompletionIndex.value;

    // Different AST structure — new node added
    updateEditorState(createEditorStateFromSource("f(); g()"));
    await settle();

    expect(curCompletionIndex.value).not.toBe(firstIndex);
  });

  test("empty source compiles without errors", async () => {
    const { updateEditorState, curErrors, curDag } = setupCompilation(
      () => false,
    );

    updateEditorState(createEditorStateFromSource(""));
    await settle();

    expect(curErrors.value).toEqual([]);
    expect(curDag.value.getNodeList()).toHaveLength(0);
  });
});

// @vitest-environment jsdom
import { describe, test, expect, beforeEach, afterEach, vi } from "vitest";
import { mount, VueWrapper } from "@vue/test-utils";
import type { Diagnostic } from "@codemirror/lint";
import TextEditor from "src/components/TextEditor.vue";

// @codemirror/lint runs its source once the document has been idle for this
// long. Diagnostics no longer go through it, which is what these tests pin.
const LINT_IDLE_DELAY_MS = 750;
// Shorter than the lint delay, so a document rewritten on this cadence never
// reaches an idle window -- what tutorial mode used to do on every compilation.
const HEADER_REWRITE_INTERVAL_MS = 310;
const DEBOUNCE_MS = 1;

let wrapper: VueWrapper | null = null;

interface TextEditorMethods {
  setEditorText: (text: string) => void;
  setTutorialHeaderText: (text: string) => void;
  setExamplesText: (text: string) => void;
}

type MountedEditor = VueWrapper & {
  vm: VueWrapper["vm"] & TextEditorMethods;
};

function mountEditor(props: Record<string, unknown> = {}): MountedEditor {
  wrapper = mount(TextEditor, {
    attachTo: document.body,
    props: {
      codeDiagnostics: [] as Diagnostic[],
      editorDebounceDelay: DEBOUNCE_MS,
      ...props,
    },
  });
  return wrapper as MountedEditor;
}

// The text each error marker is drawn over, which is what shows whether a
// marker sits on the token the compiler reported or on a stale offset.
function markerTexts(): string[] {
  return Array.from(
    document.body.querySelectorAll(".cm-lintRange-error"),
    (el) => el.textContent ?? "",
  );
}

function errorMarkers(): number {
  return markerTexts().length;
}

function notFound(from: number): Diagnostic {
  return {
    from,
    to: from + 1,
    message: "Variable 'x' not found",
    severity: "error",
  };
}

function emitCount(editor: MountedEditor): number {
  return (editor.emitted("update-editorstate") ?? []).length;
}

interface EditorViewHandle {
  state: { doc: { toString: () => string } };
  dispatch: (spec: unknown) => void;
}

function editorView(editor: MountedEditor): EditorViewHandle {
  return (editor.vm as unknown as { editorView: EditorViewHandle }).editorView;
}

beforeEach(() => {
  // Only the timers the diagnostics and debounce paths use. CodeMirror's own
  // measure cycle runs off requestAnimationFrame, which stays real.
  vi.useFakeTimers({
    toFake: [
      "setTimeout",
      "clearTimeout",
      "setInterval",
      "clearInterval",
      "Date",
    ],
  });
});

afterEach(() => {
  wrapper?.unmount();
  wrapper = null;
  document.body.innerHTML = "";
  vi.useRealTimers();
});

describe("TextEditor diagnostics", () => {
  // Regression: diagnostics used to be read by a linter() source, which only
  // runs after the idle delay. No timer is advanced here, so a marker can only
  // appear if arriving diagnostics are applied directly.
  test("applies diagnostics as they arrive, without a lint tick", async () => {
    const editor = mountEditor();
    editor.vm.setEditorText("g(x); h(x)\n");
    await editor.setProps({ codeDiagnostics: [notFound(2), notFound(8)] });

    expect(errorMarkers()).toBe(2);
  });

  test("keeps the markers once the lint idle delay elapses", async () => {
    const editor = mountEditor();
    editor.vm.setEditorText("g(x); h(x)\n");
    await editor.setProps({ codeDiagnostics: [notFound(2), notFound(8)] });

    // A reinstated pull source would overwrite these with whatever it returned.
    await vi.advanceTimersByTimeAsync(LINT_IDLE_DELAY_MS * 2);

    expect(errorMarkers()).toBe(2);
  });

  // Regression: in tutorial mode the document changed every ~310ms, which
  // pushed the lint timer forward by 750ms each time, so it never ran and no
  // marker was ever drawn even though the compiler had reported the errors.
  test("applies diagnostics while the document never goes idle", async () => {
    const editor = mountEditor({ tutorialMode: true });
    editor.vm.setEditorText("g(x); h(x)\n");

    for (let pass = 0; pass < 10; pass++) {
      // Same length every pass, so the diagnostics land on the same two 'x'.
      const header = `/* pass ${pass}\n======= */\n`;
      editor.vm.setTutorialHeaderText(header);
      await editor.setProps({
        codeDiagnostics: [
          notFound(header.length + 2),
          notFound(header.length + 8),
        ],
      });
      await vi.advanceTimersByTimeAsync(HEADER_REWRITE_INTERVAL_MS);

      expect(errorMarkers()).toBe(2);
    }
  });

  // Diagnostics are published to the editor before the tutorial rewrites its
  // header, so the rewrite is CodeMirror's to account for: it maps the applied
  // markers through the change instead of leaving them at the offsets the
  // compiler gave for the shorter document. useCompilation's ordering test
  // pins the half of this that lives on the other side of the prop.
  test("markers follow the text when the header is rewritten", async () => {
    const editor = mountEditor({ tutorialMode: true });
    const header = "/* step 1\n======= */\n";
    editor.vm.setTutorialHeaderText(header);
    editor.vm.setExamplesText("g(x); h(x)\n");
    await editor.setProps({
      codeDiagnostics: [
        notFound(header.length + 2),
        notFound(header.length + 8),
      ],
    });
    expect(markerTexts()).toEqual(["x", "x"]);

    // Four characters longer, so an unmapped marker would slide into the header.
    editor.vm.setTutorialHeaderText("/* step 1 (1)\n======= */\n");

    expect(markerTexts()).toEqual(["x", "x"]);
  });

  test("clears markers when the compiler reports no errors", async () => {
    const editor = mountEditor();
    editor.vm.setEditorText("g(x); h(x)\n");
    await editor.setProps({ codeDiagnostics: [notFound(2)] });
    expect(errorMarkers()).toBe(1);

    await editor.setProps({ codeDiagnostics: [] });

    expect(errorMarkers()).toBe(0);
  });
});

describe("TextEditor tutorial header", () => {
  // Regression: the tutorial rewrites its header after every compilation.
  // Replacing a range with identical text is a document change in CodeMirror,
  // so this used to emit a new editor state, which compiled again, which
  // rewrote the header again -- a loop with no user input in it.
  test("rewriting the header with identical text is a no-op", async () => {
    const editor = mountEditor({ tutorialMode: true });
    const header = "/* fiz Tutorial (7/33)\n==================== */\n";
    editor.vm.setTutorialHeaderText(header);
    editor.vm.setExamplesText("g(x); h(x)\n");
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS);
    const emitsBefore = emitCount(editor);

    editor.vm.setTutorialHeaderText(header);
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS);

    expect(emitCount(editor)).toBe(emitsBefore);
  });

  test("rewriting the header with changed text still updates the document", async () => {
    const editor = mountEditor({ tutorialMode: true });
    editor.vm.setTutorialHeaderText("/* [ ] goal\n==== */\n");
    editor.vm.setExamplesText("g(x); h(x)\n");
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS);
    const emitsBefore = emitCount(editor);

    editor.vm.setTutorialHeaderText("/* [x] goal\n==== */\n");
    await vi.advanceTimersByTimeAsync(DEBOUNCE_MS);

    expect(emitCount(editor)).toBe(emitsBefore + 1);
    expect(errorMarkers()).toBe(0);
  });

  // The skipped dispatch also skips setReadOnlyHeaderLengthEffect, so the
  // tracked header length has to still be right afterwards.
  test("the header stays read-only after an identical rewrite is skipped", () => {
    const editor = mountEditor({ tutorialMode: true });
    const header = "/* fiz Tutorial (7/33)\n==================== */\n";
    editor.vm.setTutorialHeaderText(header);
    editor.vm.setTutorialHeaderText(header);

    const view = editorView(editor);
    view.dispatch({ changes: { from: 0, to: 2, insert: "XX" } });

    expect(view.state.doc.toString().startsWith(header)).toBe(true);
  });

  // The skipped dispatch still has to carry its effects. A header rewrite
  // resets the examples position, and the first setExamplesText of a puzzlet
  // relies on that reset to insert at the header boundary instead of replacing
  // a range left over from the puzzlet before it.
  test("an identical rewrite still resets the examples position", () => {
    const editor = mountEditor({ tutorialMode: true });
    const header = "/* fiz Tutorial (7/33)\n==================== */\n";
    editor.vm.setTutorialHeaderText(header);
    editor.vm.setExamplesText("first\n");

    editor.vm.setTutorialHeaderText(header);
    editor.vm.setExamplesText("second\n");

    expect(editorView(editor).state.doc.toString()).toBe(
      header + "second\nfirst\n",
    );
  });
});

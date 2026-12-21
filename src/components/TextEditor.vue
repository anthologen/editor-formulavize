<template>
  <div id="editorview" ref="editorview" />
</template>

<script lang="ts">
import { debounce } from "lodash";
import { defineComponent, watch } from "vue";

import {
  closeBrackets,
  closeBracketsKeymap,
  autocompletion,
  completionKeymap,
  acceptCompletion,
} from "@codemirror/autocomplete";
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
} from "@codemirror/commands";
import {
  bracketMatching,
  defaultHighlightStyle,
  foldGutter,
  foldKeymap,
  syntaxHighlighting,
} from "@codemirror/language";
import { linter, setDiagnostics, Diagnostic } from "@codemirror/lint";
import { highlightSelectionMatches, searchKeymap } from "@codemirror/search";
import {
  EditorState,
  Compartment,
  Extension,
  StateField,
  Annotation,
  SelectionRange,
  EditorSelection,
  StateEffect,
  StateEffectType,
  Transaction,
} from "@codemirror/state";
import {
  EditorView,
  ViewUpdate,
  drawSelection,
  highlightActiveLine,
  highlightActiveLineGutter,
  highlightSpecialChars,
  keymap,
  lineNumbers,
  rectangularSelection,
  Tooltip,
  showTooltip,
} from "@codemirror/view";

import {
  oneDarkTheme,
  oneDarkHighlightStyle,
} from "@codemirror/theme-one-dark";
import { fizLanguage } from "@formulavize/lang-fiz";
import { colorPicker } from "../editor/colorPicker";
import { CompletionIndex } from "../autocomplete/autocompletion";
import { getAllDynamicCompletionSources } from "../autocomplete/autocompleter";
import { createRendererPropertyCompletionSource } from "../autocomplete/rendererPropertyCompleter";
import { RendererDescriptor } from "@formulavize/renderer-api-formulavize";

// Tutorial header protection logic
// This logic ensures that the tutorial header (a section of the editor
// reserved for tutorial instructions) cannot be edited by the user when tutorial mode is enabled.

// Factory function to create a number-based StateField that responds to a StateEffect
const createNumberStateField = (stateEffect: StateEffectType<number>) =>
  StateField.define<number>({
    create() {
      return 0;
    },
    update(value, transaction) {
      for (const effect of transaction.effects) {
        if (effect.is(stateEffect)) {
          value = effect.value;
        }
      }
      return value;
    },
  });

// StateEffect to set the length of the read-only tutorial header
const setReadOnlyHeaderLengthEffect = StateEffect.define<number>();
// StateField to track the length of the tutorial header
const readOnlyHeaderLengthField = createNumberStateField(
  setReadOnlyHeaderLengthEffect,
);

// StateEffect to set the position where examples end
const setExamplesEndPositionEffect = StateEffect.define<number>();
// StateField to track where the examples section ends
const examplesEndPositionField = createNumberStateField(
  setExamplesEndPositionEffect,
);

// Annotation to bypass write protection when programmatically updating the editor content
const bypassWriteProtection = Annotation.define<boolean>();

// Annotations every programmatic write carries. Besides bypassing the write
// protection, these transactions stay out of the undo history: the tutorial
// types its header and examples one character at a time, and an undo of the
// editor's own typing animation is never what ctrl-z is being asked for. It is
// also the half of the puzzlet-transition bug that is not fixed by clearing the
// history, since the checklist is rewritten after every compilation.
// An undo carries no annotation of its own, so a recorded header write would
// come back as a transaction the filter below cancels -- after the history has
// already dropped it, leaving the keystroke to do nothing at all.
const programmaticWriteAnnotations = [
  bypassWriteProtection.of(true),
  Transaction.addToHistory.of(false),
];

// history() sits in a compartment so that replacing the whole document can
// reset it: reconfiguring the compartment drops the state field, and
// reconfiguring it back creates a fresh one.
const historyCompartment = new Compartment();

// Transaction filter to block edits in the tutorial header
const readOnlyHeaderTransactionFilter = EditorState.transactionFilter.of(
  (transaction) => {
    if (!transaction.docChanged) return transaction;
    if (transaction.annotation(bypassWriteProtection)) return transaction;
    const headerLength = transaction.startState.field(
      readOnlyHeaderLengthField,
    );
    if (headerLength <= 0) return transaction;
    let isInputBlocked = false;
    transaction.changes.iterChanges((fromA) => {
      if (fromA < headerLength) isInputBlocked = true;
    });
    return isInputBlocked ? [] : transaction;
  },
);

const createTutorialHeaderProtection = (enabled: boolean): Extension => {
  return enabled ? [readOnlyHeaderTransactionFilter] : [];
};

export default defineComponent({
  name: "TextEditor",
  props: {
    editorDebounceDelay: {
      type: Number,
      default: 300, // ms
    },
    enableTabbingInEditor: {
      type: Boolean,
      default: false,
    },
    codeDiagnostics: {
      type: Array as () => Diagnostic[],
      default: () => [],
    },
    completionIndex: {
      type: Object as () => CompletionIndex | undefined,
      required: false,
      default: undefined,
    },
    debugMode: {
      type: Boolean,
      default: false,
    },
    tutorialMode: {
      type: Boolean,
      default: false,
    },
    // The renderer drawing the dag, whose vocabulary is offered inside style
    // and directive blocks.
    activeRendererPlugin: {
      type: Object as () => RendererDescriptor | undefined,
      required: false,
      default: undefined,
    },
    // Names offered after a '^'.
    rendererNames: {
      type: Array as () => readonly string[],
      default: () => [],
    },
    isDark: {
      type: Boolean,
      default: false,
    },
  },
  emits: ["update-editorstate"],
  expose: ["setEditorText", "setTutorialHeaderText", "setExamplesText"],
  data() {
    return {
      editorView: null as EditorView | null,
    };
  },
  mounted() {
    const emitEditorState = debounce((updatedState: EditorState): void => {
      this.$emit("update-editorstate", updatedState);
    }, this.editorDebounceDelay);

    const createAutocompletion = (
      completionIndex?: CompletionIndex,
      activeRendererPlugin?: RendererDescriptor,
    ) => {
      if (!completionIndex) {
        return autocompletion();
      }
      const sources = getAllDynamicCompletionSources(
        completionIndex,
        this.rendererNames,
      );
      if (activeRendererPlugin) {
        sources.push(
          createRendererPropertyCompletionSource(
            completionIndex,
            activeRendererPlugin,
          ),
        );
      }
      return autocompletion({ override: sources });
    };

    const createTooltipText = (
      state: EditorState,
      range: SelectionRange,
    ): string => {
      if (range.empty) {
        const line = state.doc.lineAt(range.head);
        const col = range.head - line.from;
        return `${line.number}:${col} [${range.head}]`;
      } else {
        const fromLine = state.doc.lineAt(range.from);
        const fromCol = range.from - fromLine.from;
        const toLine = state.doc.lineAt(range.to);
        const toCol = range.to - toLine.from;
        return `${fromLine.number}:${fromCol}-${toLine.number}:${toCol} [${range.from}-${range.to}]`;
      }
    };

    const getCursorTooltips = (state: EditorState): readonly Tooltip[] => {
      return state.selection.ranges.map((range) => {
        return {
          pos: range.head,
          above: true,
          arrow: true,
          create: () => {
            const dom = document.createElement("div");
            dom.className = "cm-tooltip-cursor";
            dom.textContent = createTooltipText(state, range);
            return { dom };
          },
        };
      });
    };

    const cursorTooltipField = StateField.define<readonly Tooltip[]>({
      create: getCursorTooltips,
      update(tooltips, transaction) {
        if (!transaction.docChanged && !transaction.selection) return tooltips;
        return getCursorTooltips(transaction.state);
      },
      provide: (f) => showTooltip.computeN([f], (state) => state.field(f)),
    });

    const cursorTooltipBaseTheme = EditorView.baseTheme({
      ".cm-tooltip.cm-tooltip-cursor": {
        backgroundColor: "#33acff",
        color: "white",
        border: "none",
        padding: "2px 7px",
        borderRadius: "4px",
        fontSize: "12px",
        "& .cm-tooltip-arrow:before": {
          borderTopColor: "#33acff",
          borderBottomColor: "#33acff",
        },
        "& .cm-tooltip-arrow:after": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent",
        },
      },
    });

    const createCursorTooltip = (isDebugMode: boolean): Extension[] => {
      return isDebugMode ? [cursorTooltipField, cursorTooltipBaseTheme] : [];
    };

    const getKeymap = (isTabbingOn: boolean): Extension => {
      return keymap.of([
        ...defaultKeymap,
        ...historyKeymap,
        ...searchKeymap,
        ...foldKeymap,
        ...closeBracketsKeymap,
        ...completionKeymap,
        ...(isTabbingOn
          ? [{ key: "Tab", run: acceptCompletion }, indentWithTab]
          : []),
      ]);
    };

    const keymapCompartment = new Compartment();
    const autocompletionCompartment = new Compartment();
    const cursorTooltipCompartment = new Compartment();
    const tutorialHeaderCompartment = new Compartment();
    const themeCompartment = new Compartment();

    const getThemeExtensions = (isDark: boolean): Extension[] => {
      return isDark
        ? [oneDarkTheme, syntaxHighlighting(oneDarkHighlightStyle)]
        : [syntaxHighlighting(defaultHighlightStyle)];
    };

    const editorState = EditorState.create({
      extensions: [
        lineNumbers(),
        historyCompartment.of(history()),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        drawSelection(),
        EditorState.allowMultipleSelections.of(true),
        bracketMatching(),
        rectangularSelection(),
        highlightSelectionMatches(),
        foldGutter(),
        closeBrackets(),
        themeCompartment.of(getThemeExtensions(this.isDark)),
        highlightSpecialChars(),
        // Diagnostics are pushed in from the compiler rather than pulled by a
        // lint source. linter()'s source only runs once the document has been
        // idle for its delay, which a tutorial that rewrites its header after
        // every compilation never is, so the markers never appeared. A null
        // source configures the lint extension (markers, tooltips, theme)
        // without that timer; the watch below applies each set as it arrives.
        linter(null),
        EditorView.updateListener.of((v: ViewUpdate): void => {
          if (v.docChanged) emitEditorState(v.state);
        }),
        keymapCompartment.of(getKeymap(this.enableTabbingInEditor)),
        autocompletionCompartment.of(
          createAutocompletion(this.completionIndex, this.activeRendererPlugin),
        ),
        cursorTooltipCompartment.of(createCursorTooltip(this.debugMode)),
        readOnlyHeaderLengthField,
        examplesEndPositionField,
        tutorialHeaderCompartment.of(
          createTutorialHeaderProtection(this.tutorialMode),
        ),
        fizLanguage,
        colorPicker,
      ],
    });

    const view: EditorView = new EditorView({
      state: editorState,
      parent: this.$refs.editorview as Element,
    });
    this.editorView = view;
    view.focus();

    watch(
      () => this.enableTabbingInEditor,
      (isTabbingOn) => {
        view.dispatch({
          effects: keymapCompartment.reconfigure(getKeymap(isTabbingOn)),
        });
      },
    );

    watch(
      () => this.tutorialMode,
      (isTutorialMode) => {
        const effects = [
          tutorialHeaderCompartment.reconfigure(
            createTutorialHeaderProtection(isTutorialMode),
          ),
        ];
        if (!isTutorialMode) {
          effects.push(setReadOnlyHeaderLengthEffect.of(0));
        }
        view.dispatch({
          effects,
        });
      },
    );

    watch(
      () => this.completionIndex,
      (completionIndex) => {
        view.dispatch({
          effects: autocompletionCompartment.reconfigure(
            createAutocompletion(completionIndex, this.activeRendererPlugin),
          ),
        });
      },
    );

    watch(
      () => this.activeRendererPlugin,
      (activeRendererPlugin) => {
        view.dispatch({
          effects: autocompletionCompartment.reconfigure(
            createAutocompletion(this.completionIndex, activeRendererPlugin),
          ),
        });
      },
    );

    watch(
      () => this.debugMode,
      (isDebugMode) => {
        view.dispatch({
          effects: cursorTooltipCompartment.reconfigure(
            createCursorTooltip(isDebugMode),
          ),
        });
      },
    );

    watch(
      () => this.isDark,
      (isDark) => {
        view.dispatch({
          effects: themeCompartment.reconfigure(getThemeExtensions(isDark)),
        });
      },
    );

    // The document is always seeded by the parent before a compilation can
    // report anything about it, so there is nothing to apply until the prop
    // changes.
    watch(
      () => this.codeDiagnostics,
      (diagnostics) => {
        view.dispatch(setDiagnostics(view.state, diagnostics));
      },
    );
  },
  methods: {
    // Discards the undo history by cycling the history compartment. Replacing
    // the whole document makes a new document rather than editing the one
    // before it -- a puzzlet that clears the editor, the default example at
    // startup, the recipe restored when tutorial mode is switched off -- and
    // the edits that were made in the old document map onto text they were
    // never made in. Before this, one ctrl-z after a puzzlet transition
    // emptied the editor entirely.
    clearEditorHistory(): void {
      if (!this.editorView) return;
      this.editorView.dispatch({
        effects: historyCompartment.reconfigure([]),
      });
      this.editorView.dispatch({
        effects: historyCompartment.reconfigure(history()),
      });
    },
    setEditorText(text: string): void {
      if (!this.editorView) return;
      const docLength = this.editorView.state.doc.length;
      this.editorView.dispatch({
        changes: {
          from: 0,
          to: docLength,
          insert: text,
        },
        effects: [setReadOnlyHeaderLengthEffect.of(0)],
        annotations: programmaticWriteAnnotations,
      });
      this.editorView.dispatch({
        selection: EditorSelection.cursor(this.editorView.state.doc.length),
      });
      this.clearEditorHistory();
    },
    setTutorialHeaderText(text: string): void {
      if (!this.editorView) return;
      const headerLength = this.editorView.state.field(
        readOnlyHeaderLengthField,
      );
      // The tutorial rewrites its header after every compilation, usually with
      // the text already there. CodeMirror counts replacing a range with
      // identical content as a document change, so dispatching it would emit a
      // new editor state, trigger another compilation, and rewrite the header
      // again -- a loop that recompiles the recipe several times a second for
      // as long as the tutorial is open.
      // The effects still go out, since only the text is unchanged: the
      // examples position they reset is what setExamplesText reads to decide
      // where a puzzlet's examples begin. A transaction carrying no changes is
      // not a document change, so it does not re-enter that loop.
      if (this.editorView.state.doc.sliceString(0, headerLength) === text) {
        this.editorView.dispatch({
          effects: [
            setReadOnlyHeaderLengthEffect.of(text.length),
            setExamplesEndPositionEffect.of(0),
          ],
        });
        return;
      }
      this.editorView.dispatch({
        changes: {
          from: 0,
          to: headerLength,
          insert: text,
        },
        effects: [
          setReadOnlyHeaderLengthEffect.of(text.length),
          setExamplesEndPositionEffect.of(0),
        ],
        annotations: programmaticWriteAnnotations,
      });
    },
    setExamplesText(text: string): void {
      if (!this.editorView) return;
      const headerLength = this.editorView.state.field(
        readOnlyHeaderLengthField,
      );
      const examplesEnd = this.editorView.state.field(examplesEndPositionField);
      const examplesEndPosition = examplesEnd > 0 ? examplesEnd : headerLength;
      this.editorView.dispatch({
        changes: {
          from: headerLength,
          to: examplesEndPosition,
          insert: text,
        },
        effects: [setExamplesEndPositionEffect.of(headerLength + text.length)],
        annotations: programmaticWriteAnnotations,
      });
    },
  },
});
</script>

<style>
#editorview {
  height: 100%;
}
.cm-editor {
  height: 100%;
}
.cm-wrap {
  height: 100%;
}
.cm-scroller {
  overflow: auto;
}
</style>

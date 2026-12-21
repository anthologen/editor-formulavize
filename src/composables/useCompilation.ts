import { nextTick, shallowRef, watch } from "vue";
import { EditorState, Text } from "@codemirror/state";
import { Diagnostic } from "@codemirror/lint";
import { cloneDeep } from "lodash";
import { RecipeTreeNode } from "@formulavize/compiler-frontend-fiz/ast";
import { Dag } from "@formulavize/compiler-frontend-fiz/dag";
import { Compiler } from "@formulavize/compiler-frontend-fiz/driver";
import {
  CompilationError,
  ErrorSource,
} from "@formulavize/compiler-frontend-fiz/compilationErrors";
import {
  errorToDiagnostic,
  ErrorReporter,
} from "@formulavize/compiler-frontend-fiz/errorReporter";
import { CompletionIndex } from "../autocomplete/autocompletion";
import { createCompletionIndex } from "../autocomplete/autocompletionFactory";
import { dumpImportTree } from "@formulavize/compiler-frontend-fiz/importUtility";
import { Compilation } from "@formulavize/compiler-frontend-fiz/compilation";

export function useCompilation(
  shouldDumpImports: () => boolean,
  onCompilationComplete?: (compilation: Compilation) => void,
) {
  const compiler = new Compiler();
  const curEditorState = shallowRef(EditorState.create());
  const curAst = shallowRef(new RecipeTreeNode());
  const curDag = shallowRef(new Dag(""));
  const curErrors = shallowRef<CompilationError[]>([]);
  const curDiagnostics = shallowRef<Diagnostic[]>([]);
  const curErrorReporter = shallowRef(new ErrorReporter(Text.empty));
  const curCompletionIndex = shallowRef(new CompletionIndex());
  const curImportDump = shallowRef("(no imports)");
  let prevAstDump = "";

  watch(curEditorState, async (newEditorState: EditorState) => {
    try {
      const curCompilation = await compiler.compileFromEditor(newEditorState);
      curAst.value = curCompilation.AST;
      curDag.value = curCompilation.DAG;
      curErrors.value = curCompilation.Errors;
      curDiagnostics.value = curCompilation.Errors.map(errorToDiagnostic);
      curErrorReporter.value = new ErrorReporter(newEditorState.doc);
      const newAstDump = curCompilation.AST.debugDumpTree();
      if (newAstDump !== prevAstDump) {
        prevAstDump = newAstDump;
        curCompletionIndex.value = await createCompletionIndex(
          curCompilation.AST,
          (path) => compiler.ImportCacher.getCachedAst(path),
        );
      }
      if (shouldDumpImports()) {
        curImportDump.value = await dumpImportTree(
          compiler.ImportCacher,
          curCompilation.AST,
        );
      }
      // Hand the diagnostics to the editor before anything else reacts to this
      // compilation. The editor applies them to the document it is holding, and
      // CodeMirror maps applied diagnostics through later changes itself, but
      // positions computed for one document cannot be placed in a document that
      // has already moved on -- and tutorial mode rewrites the editor's header
      // from the callback below. The awaits above do not establish this on
      // their own: they only run when the AST dump changed or imports are being
      // dumped, and rewriting a header, which is a comment, changes neither.
      await nextTick();
      onCompilationComplete?.(curCompilation);
    } catch (err) {
      console.error("Unexpected compilation error:", err);
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred";
      curErrors.value = [
        {
          position: { from: 0, to: 0 },
          message: `Internal error: ${message}`,
          severity: "error",
          source: ErrorSource.Internal,
        },
      ];
      curDiagnostics.value = curErrors.value.map(errorToDiagnostic);
    }
  });

  function updateEditorState(editorState: EditorState) {
    curEditorState.value = editorState;
  }

  function repaint() {
    const existingEditorState = cloneDeep(curEditorState.value);
    updateEditorState(existingEditorState as EditorState);
  }

  function copySourceToClipboard() {
    const sourceText = curEditorState.value.doc.toString();
    return navigator.clipboard.writeText(sourceText).catch((err) => {
      console.error("Failed to copy to clipboard:", err);
    });
  }

  return {
    compiler,
    curEditorState,
    curAst,
    curDag,
    curErrors,
    curDiagnostics,
    curErrorReporter,
    curCompletionIndex,
    curImportDump,
    updateEditorState,
    repaint,
    copySourceToClipboard,
  };
}

import { Puzzlet } from "../lesson";
import { Compilation } from "@formulavize/compiler-frontend-fiz/compilation";
import { normal, fast } from "../animationHelpers";
import { getAllEdges, getDagNodesIds } from "../winCheckHelpers";

// Helper to check that one qualified name feeds another, at any nesting level
function hasLink(
  compilation: Compilation,
  srcName: string[],
  destName: string[],
): boolean {
  const srcNodeId = compilation.DAG.getVarNode(srcName);
  const destNodeId = compilation.DAG.getVarNode(destName);
  if (!srcNodeId || !destNodeId) return false;
  return getAllEdges(compilation.DAG).some(
    (edge) => edge.srcNodeId === srcNodeId && edge.destNodeId === destNodeId,
  );
}

const usingNamespacePuzzlet: Puzzlet = {
  name: "Using Namespace",
  instructions: [
    normal("Namespaces consist of a word followed by [ ].\n"),
    normal("e.g. ns[ ] is a namespace.\n"),
    normal("Namespaces can contain statements inside the [ ].\n"),
    normal("Namespaces without statements are not visualized.\n"),
    normal("Add a function call in the namespace below."),
  ],
  examples: [fast("ns[ ]\n")],
  clearEditorOnStart: true,
  successCriteria: [
    {
      description: "Add a function call inside a namespace",
      check: (compilation: Compilation) => {
        const childDags = compilation.DAG.getChildDags();
        return childDags.some((childDag) => childDag.getNodeList().length > 0);
      },
    },
  ],
};

const scopeItOutPuzzlet: Puzzlet = {
  name: "Scope It Out",
  instructions: [
    normal("Namespaces create a new scope for their statements.\n"),
    normal("Variables in a namespace cannot be used outside its scope,\n"),
    normal("unless they are referenced with a qualified name.\n"),
    normal("e.g. ns.x is an example of a qualified name.\n"),
    normal("A qualified name is a dot '.' separated name path\n"),
    normal("starting from a namespace in the local scope\n"),
    normal("and ending in a variable in that namespace.\n"),
    normal("Pass the variable in the namespace to the outer function."),
  ],
  examples: [fast("ns[ x = f() ]\n"), fast("g()\n")],
  successCriteria: [
    {
      description:
        "Pass a variable in the namespace to a function outside the namespace",
      check: (compilation: Compilation) => {
        const topLevelNodeIds = getDagNodesIds(compilation.DAG);
        const childDags = compilation.DAG.getChildDags();
        const edgeList = compilation.DAG.getEdgeList();
        return edgeList.some((edge) => {
          const sourceInChildDag = childDags.some((childDag) =>
            getDagNodesIds(childDag).has(edge.srcNodeId),
          );
          const destInTopLevel = topLevelNodeIds.has(edge.destNodeId);
          return sourceInChildDag && destInTopLevel;
        });
      },
    },
  ],
};

const theEdgeOfSpacePuzzlet: Puzzlet = {
  name: "The Edge of Space",
  instructions: [
    normal("Namespaces can take args after the statement list.\n"),
    normal("Namespaces can also be assigned to variables.\n"),
    normal("e.g. var = namespace[ ... ](arg1, arg2)\n"),
    normal("Namespaces themselves cannot be direct arguments to functions\n"),
    normal("but can be passed as a variable.\n"),
    normal("Pass a top-level function to the namespace itself\n"),
    normal("and use a variable to pass the namespace itself to a function."),
  ],
  examples: [
    fast("s = start()\n"),
    fast("n = m[\n"),
    fast("  f()\n"),
    fast("]() // pass s here\n"),
    fast("g() // pass n here\n"),
  ],
  successCriteria: [
    {
      description: "Pass a top-level function to the namespace itself",
      check: (compilation: Compilation) => {
        const topLevelNodeIds = getDagNodesIds(compilation.DAG);
        const childDags = compilation.DAG.getChildDags();
        const edgeList = compilation.DAG.getEdgeList();
        const childDagIds = new Set(childDags.map((dag) => dag.Id));
        return edgeList.some(
          (edge) =>
            topLevelNodeIds.has(edge.srcNodeId) &&
            childDagIds.has(edge.destNodeId),
        );
      },
    },
    {
      description: "Use a variable to pass the namespace to a function",
      check: (compilation: Compilation) => {
        const topLevelNodeIds = getDagNodesIds(compilation.DAG);
        const childDags = compilation.DAG.getChildDags();
        const edgeList = compilation.DAG.getEdgeList();
        const childDagIds = new Set(childDags.map((dag) => dag.Id));
        return edgeList.some(
          (edge) =>
            childDagIds.has(edge.srcNodeId) &&
            topLevelNodeIds.has(edge.destNodeId),
        );
      },
    },
  ],
};

const outerSpacePuzzlet: Puzzlet = {
  name: "Outer Space",
  instructions: [
    normal("Namespaces can be nested inside other namespaces.\n"),
    normal("Reference a deeply nested variable using a qualified name.\n"),
    normal("Uncomment the assignment and function call below."),
  ],
  examples: [
    fast("outer[\n"),
    fast("  inner[\n"),
    fast("    // x = f()\n"),
    fast("  ]\n"),
    fast("]\n"),
    fast("// g(outer.inner.x)\n"),
  ],
  clearEditorOnStart: true,
  successCriteria: [
    {
      description: "Pass a doubly nested variable to a top-level function",
      check: (compilation: Compilation) => {
        const childDags = compilation.DAG.getChildDags();
        const topLevelNodeIds = getDagNodesIds(compilation.DAG);
        const edgeList = compilation.DAG.getEdgeList();
        const nestedNodeIds = new Set(
          childDags.flatMap((outerDag) =>
            outerDag
              .getChildDags()
              .flatMap((innerDag) => Array.from(getDagNodesIds(innerDag))),
          ),
        );
        return edgeList.some(
          (edge) =>
            nestedNodeIds.has(edge.srcNodeId) &&
            topLevelNodeIds.has(edge.destNodeId),
        );
      },
    },
  ],
};

const spaceDecorPuzzlet: Puzzlet = {
  name: "Space Decor",
  instructions: [
    normal("Namespaces can also have styles in { }.\n"),
    normal("Add a style tag or property to the namespace."),
  ],
  examples: [
    fast('#bg { background-color: "orange" }\n'),
    fast("colored[ f() ](){\n"),
    fast("  //#bg\n"),
    fast("}\n"),
  ],
  successCriteria: [
    {
      description: "Apply at least 1 style to a namespace",
      check: (compilation: Compilation) => {
        const childDags = compilation.DAG.getChildDags();
        const flattenedStyles = compilation.DAG.getFlattenedStyles();
        return childDags.some((childDag) => {
          if (childDag.DagStyleProperties.size > 0) return true;
          return childDag.DagStyleTags.some((styleTag) => {
            const tagName = styleTag.join(".");
            const properties = flattenedStyles.get(tagName);
            return (properties?.size ?? 0) > 0;
          });
        });
      },
    },
  ],
};

// The single path the player draws, as qualified names in travel order
const stepPath = [
  ["step00"],
  ["chamber00", "step01"],
  ["chamber00", "chamber01", "step02"],
  ["step03"],
  ["chamber02", "step04"],
  ["step05"],
];

const watchYourStepPuzzlet: Puzzlet = {
  name: "Watch Your Step",
  instructions: [
    normal("Now you're thinking with namespaces!\n"),
    normal("Connect a path from step00 to step05 through the chambers.\n"),
    normal("Each link should join an orange node to a blue node.\n"),
    normal("Replace each comment with a reference to the previous step."),
  ],
  examples: [
    fast('*edge{ line-style: "dotted" }\n'),
    fast('*subgraph{ border-style: "dashed" }\n'),
    fast('#orange{ background-color: "orange" }\n'),
    fast('#blue{ background-color: "dodgerblue" }\n'),
    fast("\n"),
    fast("step00 = enter00(){#orange}\n"),
    fast("chamber00[\n"),
    fast("  step01 = relay01(/* the previous step */){#blue}\n"),
    fast("  chamber01[\n"),
    fast("    step02 = relay02(/* the previous step */){#orange}\n"),
    fast("  ]\n"),
    fast("]\n"),
    fast("step03 = relay03(/* the previous step */){#blue}\n"),
    fast("chamber02[\n"),
    fast("  step04 = relay04(/* the previous step */){#orange}\n"),
    fast("]\n"),
    fast("step05 = exit05(/* the previous step */){#blue}"),
  ],
  clearEditorOnStart: true,
  successCriteria: stepPath.slice(0, -1).map((srcName, stepIndex) => {
    const destName = stepPath[stepIndex + 1];
    return {
      description: `Connect ${srcName.at(-1)} to ${destName.at(-1)}`,
      check: (compilation: Compilation) =>
        hasLink(compilation, srcName, destName),
    };
  }),
};

export const namespacesModule = {
  name: "Namespaces",
  puzzlets: [
    usingNamespacePuzzlet,
    scopeItOutPuzzlet,
    theEdgeOfSpacePuzzlet,
    outerSpacePuzzlet,
    spaceDecorPuzzlet,
    watchYourStepPuzzlet,
  ],
};

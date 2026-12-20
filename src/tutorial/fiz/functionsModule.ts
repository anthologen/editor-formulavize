import { Puzzlet } from "../lesson";
import { Compilation } from "@formulavize/compiler-frontend-fiz/compilation";
import { normal } from "../animationHelpers";
import { getInDegree, getOutDegree } from "../winCheckHelpers";

const gettingEdgyPuzzlet: Puzzlet = {
  name: "Getting Edgy",
  instructions: [
    normal("f() is a function.\n"),
    normal("Functions consist of a word followed by ( ).\n"),
    normal("e.g. mix() and f() are functions.\n"),
    normal("Functions are visualized as nodes.\n"),
    normal("Functions can be input to other functions.\n"),
    normal("Put another function between the ( )."),
  ],
  examples: [],
  successCriteria: [
    {
      description: "Create a node",
      check: (compilation: Compilation) =>
        compilation.DAG.getNodeList().length > 0,
    },
    {
      description: "Create an edge by inputting a function into a function",
      check: (compilation: Compilation) =>
        compilation.DAG.getEdgeList().length > 0,
    },
  ],
};

const doubleEdgedPuzzlet: Puzzlet = {
  name: "Double Edged",
  instructions: [
    normal("Arguments to functions are visualized as edges.\n"),
    normal("Functions can also take multiple comma separated inputs.\n"),
    normal("e.g. f(g(), h()) is a function with two inputs.\n"),
    normal("Add a ',' and then another function in the outermost ( )."),
  ],
  examples: [],
  successCriteria: [
    {
      description: "Create a node with at least 1 input",
      check: (compilation: Compilation) => {
        const edgeList = compilation.DAG.getEdgeList();
        return compilation.DAG.getNodeList().some(
          (node) => getInDegree(node.id, edgeList) >= 1,
        );
      },
    },
    {
      description: "Create a node with at least 2 inputs",
      check: (compilation: Compilation) => {
        const edgeList = compilation.DAG.getEdgeList();
        return compilation.DAG.getNodeList().some(
          (node) => getInDegree(node.id, edgeList) >= 2,
        );
      },
    },
  ],
};

const composeYourselfPuzzlet: Puzzlet = {
  name: "Compose Yourself",
  instructions: [
    normal("Functions can also be arbitrarily nested.\n"),
    normal("e.g. f(g(h())) is a doubly nested function.\n"),
    normal("Add another function inside an innermost ( )."),
  ],
  examples: [],
  successCriteria: [
    {
      description: "Create a node with both an input and an output node",
      check: (compilation: Compilation) => {
        const edgeList = compilation.DAG.getEdgeList();
        return compilation.DAG.getNodeList().some((node) => {
          const inDegree = getInDegree(node.id, edgeList);
          const outDegree = getOutDegree(node.id, edgeList);
          return inDegree >= 1 && outDegree >= 1;
        });
      },
    },
  ],
};

export const functionsModule = {
  name: "Functions",
  puzzlets: [gettingEdgyPuzzlet, doubleEdgedPuzzlet, composeYourselfPuzzlet],
};

import { describe, test, expect } from "vitest";
import { Compiler } from "@formulavize/compiler-frontend-fiz/driver";
import { styleModule } from "src/tutorial/fiz/styleModule";

const fizBuzz = styleModule.puzzlets.at(-1)!;
const recipe = fizBuzz.examples.map((step) => step.text).join("");

// The refactor the instructions ask for: every style property reaches its
// element through a keyword binding, and the bindings keep using the #tags
const taggedSolution = `
#watery{ background-color: "lightblue" }
#can{ shape: "barrel" }
#sweet{ shape: "hexagon"; background-color: "gold" }
#served{ shape: "bottom-round-rectangle"; background-color: "silver" }

%seltzer{ #watery #can }
%honey{ #sweet }
%serve{ #served }

fizz = seltzer()
buzz = honey()
drink = mix(fizz, buzz)
serve(drink)
`;

// The same refactor with every #tag inlined into the bindings instead
const inlinedSolution = `
%seltzer{ background-color: "lightblue"; shape: "barrel" }
%honey{ shape: "hexagon"; background-color: "gold" }
%serve{ shape: "bottom-round-rectangle"; background-color: "silver" }

fizz = seltzer()
buzz = honey()
drink = mix(fizz, buzz)
serve(drink)
`;

const checkAll = (
  compilation: Awaited<ReturnType<Compiler["compileFromSource"]>>,
) =>
  fizBuzz.successCriteria.map((criterion) => [
    criterion.description,
    criterion.check(compilation),
  ]);

const expectedAll = (value: boolean) =>
  fizBuzz.successCriteria.map((criterion) => [criterion.description, value]);

describe("FizBuzz", () => {
  test("the starting recipe compiles cleanly and meets no criteria yet", async () => {
    const compilation = await new Compiler().compileFromSource(recipe);
    expect(compilation.Errors).toEqual([]);
    expect(checkAll(compilation)).toEqual(expectedAll(false));
  });

  test("the tagged refactor compiles cleanly and meets every criterion", async () => {
    const compilation = await new Compiler().compileFromSource(taggedSolution);
    expect(compilation.Errors).toEqual([]);
    expect(checkAll(compilation)).toEqual(expectedAll(true));
  });

  test("inlining the properties instead of tagging fails the tag criterion", async () => {
    const compilation = await new Compiler().compileFromSource(inlinedSolution);
    expect(compilation.Errors).toEqual([]);
    expect(checkAll(compilation)).toEqual([
      ...expectedAll(true).slice(0, -1),
      [fizBuzz.successCriteria.at(-1)!.description, false],
    ]);
  });
});

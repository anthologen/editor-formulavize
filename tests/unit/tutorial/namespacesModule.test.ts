import { describe, test, expect } from "vitest";
import { Compiler } from "@formulavize/compiler-frontend-fiz/driver";
import { namespacesModule } from "src/tutorial/fiz/namespacesModule";

const watchYourStep = namespacesModule.puzzlets.at(-1)!;
const skeleton = watchYourStep.examples.map((step) => step.text).join("");

// The answer each comment in the skeleton is hinting at, in path order
const answers = [
  "step00",
  "step01",
  "chamber00.chamber01.step02",
  "step03",
  "chamber02.step04",
];
const solution = answers.reduce(
  (recipe, answer) => recipe.replace("/* the previous step */", answer),
  skeleton,
);

describe("Watch Your Step", () => {
  test("skeleton compiles cleanly and meets no criteria yet", async () => {
    const compilation = await new Compiler().compileFromSource(skeleton);
    expect(compilation.Errors).toEqual([]);
    expect(
      watchYourStep.successCriteria.map((criterion) =>
        criterion.check(compilation),
      ),
    ).not.toContain(true);
  });

  test("the hinted solution compiles cleanly and meets every criterion", async () => {
    const compilation = await new Compiler().compileFromSource(solution);
    expect(compilation.Errors).toEqual([]);
    expect(
      watchYourStep.successCriteria.map((criterion) => [
        criterion.description,
        criterion.check(compilation),
      ]),
    ).toEqual(
      watchYourStep.successCriteria.map((criterion) => [
        criterion.description,
        true,
      ]),
    );
  });
});

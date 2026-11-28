import { describe, it, expect } from "vitest";
import { levels } from "../data/levels";
describe("levels", () => {
  it("has 5 levels with 50 phrases each", () => {
    expect(levels).toHaveLength(5);
    for (const l of levels) expect(l.phrases.filter((p) => p.pt && p.en)).toHaveLength(50);
  });
});

import { describe, expect, it } from "vitest";
import { toAnchor } from "../index";

describe("toAnchor", () => {
  it("turns a heading into a URL fragment", () => {
    expect(toAnchor("  Hackathon Wins! ")).toBe("#hackathon-wins");
  });
});

import { describe, expect, it } from "vitest";
import { parseInlineLinks } from "@/lib/inline-links";

describe("parseInlineLinks", () => {
  it("returns plain text as one text segment", () => {
    expect(parseInlineLinks("Built a dapp")).toEqual([{ text: "Built a dapp" }]);
  });

  it("splits text around Markdown links", () => {
    expect(parseInlineLinks("Tests for the [Balancer SDK](https://github.com/balancer/b-sdk) and [docs](https://docs.example)")).toEqual([
      { text: "Tests for the " },
      { text: "Balancer SDK", url: "https://github.com/balancer/b-sdk" },
      { text: " and " },
      { text: "docs", url: "https://docs.example" },
    ]);
  });

  it("keeps a link that opens the line", () => {
    expect(parseInlineLinks("[UI](https://a.example) shipped")).toEqual([
      { text: "UI", url: "https://a.example" },
      { text: " shipped" },
    ]);
  });
});

import { describe, expect, it } from "vitest";
import { metadata } from "@/app/page";

describe("home page metadata", () => {
  it("advertises /llms.txt as the Markdown alternate", () => {
    expect(metadata.alternates?.types?.["text/markdown"]).toBe("/llms.txt");
  });
});

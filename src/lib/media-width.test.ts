import { describe, expect, it } from "vitest";
import { mediaSizes, mediaWidthStyle } from "@/lib/media-width";

describe("mediaSizes", () => {
  it("is a single width when the frame never changes", () => {
    expect(mediaSizes({ base: 144 })).toBe("144px");
  });

  it("lists breakpoints widest first, ending with the base width", () => {
    expect(mediaSizes({ base: "full", sm: 160, xl: 224 })).toBe("(min-width: 1280px) 224px, (min-width: 640px) 160px, 100vw");
  });

  it("skips a breakpoint whose width is unchanged", () => {
    expect(mediaSizes({ base: 48, sm: 64 })).toBe("(min-width: 640px) 64px, 48px");
    expect(mediaSizes({ base: 48, sm: 48, xl: 64 })).toBe("(min-width: 1280px) 64px, 48px");
  });
});

describe("mediaWidthStyle", () => {
  it("carries each width up to the next breakpoint that sets one", () => {
    expect(mediaWidthStyle({ base: 48, sm: 64 })).toEqual({
      "--media-w": "48px",
      "--media-w-sm": "64px",
      "--media-w-xl": "64px",
    });
  });

  it("makes a full width frame fill its container", () => {
    expect(mediaWidthStyle({ base: "full", xl: 224 })).toEqual({
      "--media-w": "100%",
      "--media-w-sm": "100%",
      "--media-w-xl": "224px",
    });
  });
});

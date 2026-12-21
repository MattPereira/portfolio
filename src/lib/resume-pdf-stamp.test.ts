import { describe, expect, it } from "vitest";
import { resumePdfHash } from "@/lib/resume-pdf-stamp";

const readEditing = (edited: string) => (path: string) => (path === edited ? "edited" : `source of ${path}`);

describe("resumePdfHash", () => {
  it.each(["src/components/resume.tsx", "src/lib/resume-layout.ts", "src/app/resume-print.css", "src/app/fonts.ts"])(
    "changes when %s changes, so the PDF goes stale",
    file => {
      expect(resumePdfHash(readEditing(file))).not.toBe(resumePdfHash(readEditing("nothing")));
    },
  );

  it("is stable while nothing changes", () => {
    expect(resumePdfHash(readEditing("nothing"))).toBe(resumePdfHash(readEditing("nothing")));
  });
});

import { beforeAll, describe, expect, it } from "vitest";

import { lintFixtures, type Diagnostic } from "./lint-fixtures";

const RULE = "local/no-comments";

const REJECTED: [string, string, number][] = [
  ["a line comment", "// Loads the role.\nexport const a = 1;\n", 1],
  ["a block comment", "/* Loads the role. */\nexport const a = 1;\n", 1],
  [
    "descriptive JSDoc",
    "/**\n * Loads the role.\n * @param id the role\n */\nexport const a = (id: string) => id;\n",
    1,
  ],
  [
    "a trailing comment",
    "export const a = 1; // one\nexport const b = 2; /* two */\n",
    2,
  ],
  [
    "an eslint-disable, which oxlint ignores here",
    "// eslint-disable-next-line no-console\nexport const a = 1;\n",
    1,
  ],
  ["@ts-ignore", "// @ts-ignore\nexport const a: number = 1;\n", 1],
  [
    "a directive word mid-comment",
    "// see oxlint-disable docs\nexport const a = 1;\n",
    1,
  ],
  [
    "a JSDoc type tag",
    "/** @type {string[]} */\nexport const a: string[] = [];\n",
    1,
  ],
  ["@ts-nocheck", "// @ts-nocheck\nexport const a = 1;\n", 1],
  [
    "@ts-check with a reason",
    "// @ts-check because it is plain JS\nexport const a = 1;\n",
    1,
  ],
  ["@internal", "/** @internal */\nexport const a = 1;\n", 1],
];

const ALLOWED: [string, string][] = [
  [
    "oxlint-disable-next-line with a reason",
    "// oxlint-disable-next-line no-debugger -- reason\ndebugger;\n",
  ],
  [
    "an oxlint-disable / oxlint-enable block",
    "/* oxlint-disable no-debugger */\ndebugger;\n/* oxlint-enable no-debugger */\n",
  ],
  ["oxlint-disable-line", "debugger; // oxlint-disable-line no-debugger\n"],
  [
    "@ts-expect-error with a description",
    "// @ts-expect-error: wrong on purpose\nexport const a: number = 'x';\n",
  ],
  ["no comments", "export const url = 'https://example.com/a/*b*/';\n"],
  ["@ts-check", "// @ts-check\nexport const a = 1;\n"],
];

const JSX_FILE = "src/components/no-comments/jsx.tsx";
const JSX_DIRECTIVE_FILE = "src/components/no-comments/jsx-directive.tsx";
const SHADCN_FILE = "src/components/ui/no-comments.tsx";
const OUTSIDE_SRC: [string, string][] = [
  ["a script", "scripts/no-comments.ts"],
  ["an e2e test", "e2e/no-comments.test.ts"],
  ["a root config", "no-comments.config.mjs"],
  ["a lint rule", "lint-rules/no-comments-fixture.mjs"],
  ["a local skill script", ".agents/skills/no-comments/script.ts"],
];
const VENDORED_SKILL_FILES = [
  ".agents/skills/impeccable/no-comments.js",
  ".agents/skills/setup-ts-deep-modules/no-comments.cjs",
  ".agents/skills/shadcn/no-comments.mjs",
  ".claude/skills/shadcn/no-comments.mjs",
];

const file = (kind: string, i: number) => `src/lib/no-comments/${kind}-${i}.ts`;

const FIXTURES: Record<string, string> = {
  ...Object.fromEntries(
    REJECTED.map(([, code], i) => [file("rejected", i), code]),
  ),
  ...Object.fromEntries(
    ALLOWED.map(([, code], i) => [file("allowed", i), code]),
  ),
  [JSX_FILE]:
    "export const x = (\n  <div>\n    {/* the header */}\n  </div>\n);\n",
  [JSX_DIRECTIVE_FILE]:
    "export const x = (\n  <div>\n    {/* oxlint-disable-next-line nextjs/no-img-element */}\n    <img src='/a.png' alt='' />\n  </div>\n);\n",
  [SHADCN_FILE]: "// Vendored from shadcn.\nexport const a = 1;\n",
  ...Object.fromEntries(
    OUTSIDE_SRC.map(([, path]) => [
      path,
      "// A comment.\nexport const a = 1;\n",
    ]),
  ),
  ...Object.fromEntries(
    VENDORED_SKILL_FILES.map((path) => [
      path,
      "// Vendored skill.\nmodule.exports = {};\n",
    ]),
  ),
};

let results: Map<string, Diagnostic[]>;
beforeAll(async () => {
  results = await lintFixtures(FIXTURES);
}, 30_000);

const hits = (path: string) => {
  const diagnostics = results.get(path);
  if (!diagnostics) throw new Error(`No lint result for ${path}`);
  return diagnostics.filter((d) => d.rule === RULE);
};

describe("no-comments lint rule", () => {
  it.each(REJECTED.map((c, i) => [...c, i] as const))(
    "rejects %s",
    (_name, _code, count, i) => {
      expect(hits(file("rejected", i))).toHaveLength(count);
    },
  );

  it("tells the author where the why goes and what is allowed", () => {
    const [diagnostic] = hits(file("rejected", 0));
    expect(diagnostic?.message).toContain("commit message");
    expect(diagnostic?.message).toContain("ADR");
    expect(diagnostic?.message).toContain("oxlint-disable");
    expect(diagnostic?.message).toContain("@ts-expect-error");
    expect(diagnostic?.message).toContain("@ts-check");
    expect(diagnostic?.message).toContain("src/components/ui");
  });

  it("rejects a JSX comment", () => {
    expect(hits(JSX_FILE)).toHaveLength(1);
  });

  it.each(ALLOWED.map((c, i) => [...c, i] as const))(
    "allows %s",
    (_name, _code, i) => {
      expect(hits(file("allowed", i))).toEqual([]);
    },
  );

  it("allows a directive in a JSX comment", () => {
    expect(hits(JSX_DIRECTIVE_FILE)).toEqual([]);
  });

  it("leaves vendored shadcn components alone", () => {
    expect(hits(SHADCN_FILE)).toEqual([]);
  });

  it.each(VENDORED_SKILL_FILES)(
    "leaves the vendored skill %s alone",
    (path) => {
      expect(hits(path)).toEqual([]);
    },
  );

  it.each(OUTSIDE_SRC)(
    "rejects a comment in %s outside src/",
    (_name, path) => {
      expect(hits(path)).toHaveLength(1);
    },
  );
});

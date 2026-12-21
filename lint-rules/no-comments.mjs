const DIRECTIVE =
  /^\s*(?:oxlint-(?:disable|enable)(?:-next-line|-line)?|@ts-expect-error)(?:\s|:|$)/;

const TS_CHECK = /^\s*@ts-check\s*$/;

function isAllowed(comment) {
  if (comment.type === "Shebang" || DIRECTIVE.test(comment.value)) return true;
  return comment.type === "Line" && TS_CHECK.test(comment.value);
}

const rule = {
  meta: {
    type: "suggestion",
    docs: {
      description:
        "Ban comments in every JS/TS file except vendored src/components/ui (#61).",
    },
    messages: {
      comment:
        "Comments are banned outside vendored code (#61): only src/components/ui is exempt. Name or extract so the code explains itself; put a decision's why in the commit message, or an ADR if it clears the bar. Tool directives (`oxlint-disable*`, `@ts-expect-error`) and `// @ts-check` are allowed.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          if (isAllowed(comment)) continue;
          context.report({ loc: comment.loc, messageId: "comment" });
        }
      },
    };
  },
};

export default rule;

import noComments from "./no-comments.mjs";

const plugin = {
  meta: { name: "local" },
  rules: {
    "no-comments": noComments,
  },
};

export default plugin;

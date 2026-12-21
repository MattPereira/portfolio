# Coding Standards

## Let the code explain itself

Name and extract until the code needs no comment. `local/no-comments`
(`lint-rules/no-comments.mjs`) bans comments in every JS/TS file oxlint lints,
except vendored shadcn components in `src/components/ui`, which an upstream
update would overwrite. Vendored skills under `.agents/skills` are not linted.
The rule allows only tool directives (`oxlint-disable*`, `@ts-expect-error`)
and `// @ts-check`. A decision's _why_ goes in the commit message, or an ADR
when it is hard to reverse, surprising, and the result of a real trade-off.

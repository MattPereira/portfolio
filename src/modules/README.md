# Modules

Each folder here is a **deep module**: a lot of behaviour behind a small interface. `example/` is a copy-me template.

```
src/modules/
  <name>/
    index.ts        ← an entry point (public). Import this from outside.
    client.ts       ← another entry point. A module may expose several.
    lib/            ← implementation: private, free to import each other.
    tests/          ← tests + fixtures: private.
```

A module's public surface is its **root files**. Anything in any subfolder is private. Modules are flat: a module may not contain another module.

**No barrels.** Expose several small entry points instead of one `index.ts` that re-exports a whole subtree.

## Rules

Enforced by dependency-cruiser (`.dependency-cruiser.cjs`); run `pnpm lint:boundaries`, or `pnpm check` for everything.

1. **Entry-point boundary**: code outside a module (`app`, `components`, other modules) imports only its root files, never its subfolders.
2. **Intra-module freedom**: a module's own files import each other freely.
3. **Tests through the entry points**: files in `<module>/tests/` import entry points and their own fixtures, never `lib/` (not even their own). Stub the outside world (e.g. `fetch`) rather than reaching for internals.
4. **No cycles.**

**Layering**: modules may not import `src/app`, `src/components`, or `src/content`. A module that needs content declares its own types for it (e.g. `llms-txt/lib/types.ts`), structurally compatible with `src/content/types.ts`. It declares only the fields its output may show, so it can't read private or volatile ones. A helper in `src/lib` that modules share takes plain values, not `@/content/types` (e.g. `src/lib/dates.ts`).

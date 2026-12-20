import { AsyncLocalStorage } from "node:async_hooks";

// `next/experimental/testing/server` needs the global Next's server runtime installs.
(globalThis as { AsyncLocalStorage?: unknown }).AsyncLocalStorage ??= AsyncLocalStorage;

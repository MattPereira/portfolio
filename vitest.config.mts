import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    projects: [
      // Vitest 4's default exclude is only node_modules/.git, so e2e/ must be excluded explicitly.
      {
        extends: true,
        test: { name: "unit", exclude: ["**/node_modules/**", "e2e/**"], setupFiles: ["vitest.setup.ts"] },
      },
      {
        extends: true,
        test: {
          name: "e2e",
          include: ["e2e/**/*.test.ts"],
          globalSetup: ["e2e/global-setup.ts"],
          testTimeout: 30_000,
        },
      },
    ],
  },
});

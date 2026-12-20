import { execFileSync, spawn } from "node:child_process";
import { createServer } from "node:net";
import type { TestProject } from "vitest/node";

declare module "vitest" {
  export interface ProvidedContext {
    baseUrl: string;
  }
}

// A sh wrapper that `exec`s node, so killing the child reaches the server itself.
const next = "node_modules/.bin/next";

function freePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, () => {
      const { port } = server.address() as { port: number };
      server.close(() => resolve(port));
    });
  });
}

async function waitUntilUp(url: string, timeoutMs = 30_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw new Error(`next start did not answer at ${url} within ${timeoutMs}ms`);
}

export default async function setup(project: TestProject) {
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: "1" };
  execFileSync(next, ["build"], { stdio: "inherit", env });

  const port = await freePort();
  const server = spawn(next, ["start", "--port", String(port)], {
    stdio: ["ignore", "ignore", "inherit"],
    env,
  });
  const baseUrl = `http://localhost:${port}`;
  try {
    await waitUntilUp(baseUrl);
  } catch (error) {
    server.kill();
    throw error;
  }
  project.provide("baseUrl", baseUrl);

  return () =>
    new Promise<void>((resolve) => {
      if (server.exitCode !== null) return resolve();
      server.once("exit", () => resolve());
      server.kill("SIGTERM");
    });
}

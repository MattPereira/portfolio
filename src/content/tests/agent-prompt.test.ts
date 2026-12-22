import { describe, expect, it } from "vitest";
import { agentPrompt, agentPromptDestinations } from "@/content/agent-prompt";

describe("agent prompt destinations", () => {
  it("prefill each agent with the exact prompt", () => {
    expect(agentPromptDestinations.length).toBeGreaterThan(0);
    for (const { url } of agentPromptDestinations) {
      expect(new URL(url).searchParams.get("q"), url).toBe(agentPrompt);
    }
  });
});

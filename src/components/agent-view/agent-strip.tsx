import { AskYourAgentTrigger } from "@/components/agent-view/ask-your-agent-trigger";
import { HumanAgentSwitch } from "@/components/agent-view/human-agent-switch";

export function AgentStrip() {
  return (
    <div className="border-b bg-band print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2">
        <HumanAgentSwitch />
        <AskYourAgentTrigger variant="strip" />
      </div>
    </div>
  );
}

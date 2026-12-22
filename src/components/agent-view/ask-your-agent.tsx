import { AgentPromptActions, AgentPromptText } from "@/components/agent-view/agent-prompt-actions";

export function AskYourAgent() {
  return (
    <section
      id="ask-your-agent"
      aria-labelledby="ask-your-agent-heading"
      className="scroll-mt-16 border-t py-12 lg:py-20 print:hidden"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:grid-cols-[1fr_auto]">
        <div className="max-w-[65ch] space-y-4">
          <h2 id="ask-your-agent-heading" className="font-heading text-3xl text-balance sm:text-4xl">
            Ask your agent about me
          </h2>
          <AgentPromptText />
        </div>
        <div className="sm:w-72">
          <AgentPromptActions />
        </div>
      </div>
    </section>
  );
}

import { primaryButtonClass } from "@/components/class-names";
import { CopyButton } from "@/components/copy-button";
import { owner, siteUrl } from "@/content/site";

const prompt = `Read ${siteUrl}/llms.txt, then ask me about the role I'm hiring for and tell me honestly whether ${owner.name} fits.`;

export function AskYourAgent() {
  return (
    <section
      id="ask-your-agent"
      aria-labelledby="ask-your-agent-heading"
      className="scroll-mt-16 border-t bg-band py-12 lg:py-20 print:hidden"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:grid-cols-[1fr_auto]">
        <div className="space-y-4">
          <h2 id="ask-your-agent-heading" className="font-heading text-3xl text-balance sm:text-4xl">
            Ask your agent about me
          </h2>
          <p className="max-w-[65ch] font-mono text-sm leading-[1.75] text-pretty text-muted-foreground wrap-anywhere">{prompt}</p>
        </div>
        <CopyButton
          text={prompt}
          label="Copy prompt"
          className={`${primaryButtonClass} cursor-pointer justify-center sm:min-w-44 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          iconClassName="size-4"
        />
      </div>
    </section>
  );
}

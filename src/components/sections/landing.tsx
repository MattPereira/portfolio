import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { owner, resumeUrl } from "@/content/site";
import { SocialLinks } from "@/components/social-links";

const buttonBase = "inline-flex h-[46px] items-center gap-2 rounded-[9px] px-5 text-[15px] transition-colors";
const primaryButton = `${buttonBase} bg-primary font-bold text-primary-foreground hover:bg-accent`;
const secondaryButton = `${buttonBase} border border-foreground/20 font-medium hover:border-foreground/40 hover:bg-secondary`;

export function Landing() {
  return (
    <section id="landing" className="scroll-mt-16 py-12 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-base">
            {owner.headline}
          </p>
          <h1 className="font-heading text-[44px] leading-[1.05] sm:text-[56px] lg:text-[76px]">{owner.name}</h1>
          <p className="max-w-xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">{owner.tagline}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#projects" className={primaryButton}>
              See my work
            </a>
            <a href={resumeUrl} target="_blank" rel="noreferrer" className={secondaryButton}>
              <FileText className="size-4" /> Resume <ArrowRight className="size-4" />
            </a>
          </div>
          {/* Pulls the first icon's glyph, not its hit area, flush with the text above. */}
          <div className="-ml-2">
            <SocialLinks iconClassName="size-5" linkClassName="size-9 text-muted-foreground hover:text-foreground" />
          </div>
        </div>

        <div className="order-first mx-auto w-full max-w-xs sm:max-w-sm lg:order-none lg:max-w-none">
          <Image
            src={owner.photo}
            alt={`Portrait of ${owner.name}`}
            width={500}
            height={500}
            priority
            sizes="(min-width: 1152px) 450px, (min-width: 1024px) 40vw, (min-width: 640px) 384px, 320px"
            className="aspect-square w-full rounded-[13px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { roles } from "@/content/roles";
import { owner, socials } from "@/content/site";
import { primaryButtonClass, secondaryButtonClass } from "@/components/class-names";
import { SocialLinks } from "@/components/social-links";

const contactHref = socials.find(({ id }) => id === "telegram")!.href;

function yearsSinceFirstRole(): number {
  const [year, month] = roles.map((role) => role.start).sort()[0].split("-").map(Number);
  const now = new Date();
  return Math.floor((now.getFullYear() * 12 + now.getMonth() + 1 - (year * 12 + month)) / 12);
}

// PRs and stars are rounded down by hand, so they stay true without a refresh script.
const stats = [
  { value: `${yearsSinceFirstRole()}+`, label: "Years experience" },
  { value: "500+", label: "Merged PRs" },
  { value: "120+", label: "Stars on GitHub" },
];

export function Landing() {
  return (
    <section id="landing" className="scroll-mt-16 py-12 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-4">
            <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-base">
              {owner.headline}
            </p>
            {/* Hidden where the icons wrap below the headline, so it never dangles. */}
            <span aria-hidden="true" className="hidden font-mono text-muted-foreground min-[370px]:inline">
              ·
            </span>
            {/* Pulls the first icon's glyph, not its hit area, closer to the dot. */}
            <div className="-ml-2">
              <SocialLinks
                className="gap-1 sm:gap-3"
                iconClassName="size-5"
                linkClassName="size-9 text-muted-foreground hover:text-foreground"
              />
            </div>
          </div>
          <h1 className="font-heading text-[44px] leading-[1.05] sm:text-[56px] lg:text-[76px]">{owner.name}</h1>
          <p className="max-w-xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">{owner.tagline}</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href={contactHref} target="_blank" rel="noreferrer" className={primaryButtonClass}>
              Get in touch
            </a>
            <a href="#projects" className={secondaryButtonClass}>
              Browse my work <ArrowRight className="size-4" />
            </a>
          </div>
          <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-border pt-8 sm:max-w-xl">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-2">
                <dt className="order-last font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">
                  {label}
                </dt>
                <dd className="font-mono text-[28px] leading-none font-medium sm:text-[34px]">{value}</dd>
              </div>
            ))}
          </dl>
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

import Image from "next/image";
import Link from "next/link";
import { scaffoldBalancerV3 } from "@/content/projects/scaffold-balancer-v3";
import { roles } from "@/content/roles";
import { owner, resumeUrl, socials } from "@/content/site";
import { AskYourAgentTrigger } from "@/components/agent-view/ask-your-agent-trigger";
import { primaryButtonClass, socialIconButtonClass } from "@/components/class-names";
import { SocialLinks } from "@/components/social-links";
import { fetchMergedPullRequestCount, fetchStarCount } from "@/lib/github-counts";
import { cn } from "@/lib/utils";

function yearsSinceFirstRole(): number {
  const [year, month] = roles.map((role) => role.start).sort()[0].split("-").map(Number);
  const now = new Date();
  return Math.floor((now.getFullYear() * 12 + now.getMonth() + 1 - (year * 12 + month)) / 12);
}

const githubLogin = new URL(socials.find(({ id }) => id === "github")!.href).pathname.slice(1);

export async function Landing() {
  const [pullRequests, stars] = await Promise.all([
    fetchMergedPullRequestCount(githubLogin),
    fetchStarCount(scaffoldBalancerV3.repo),
  ]);
  const stats = [
    { value: `${yearsSinceFirstRole()}+`, label: "Years experience", mobileLabel: "Years exp" },
    { value: pullRequests?.toLocaleString("en-US"), label: "Merged PRs" },
    { value: stars?.toLocaleString("en-US"), label: "Stars on GitHub", mobileLabel: "GitHub stars" },
  ];
  return (
    <section id="landing" className="scroll-mt-16 border-b py-12 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
          <p className="font-mono text-base font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-lg">
            {owner.headline}
          </p>
          <h1 className="-mt-3 font-heading text-[44px] lg:mt-0 leading-[1.05] sm:text-[56px] lg:text-[76px]">{owner.name}</h1>
          <p className="max-w-xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">{owner.tagline}</p>
          <div className="flex w-full flex-col items-center gap-3 sm:w-auto sm:flex-row lg:justify-start">
            <Link href={resumeUrl} className={cn(primaryButtonClass, "w-full max-w-xs justify-center sm:w-auto")}>
              Resume
            </Link>
            <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-3">
              <AskYourAgentTrigger variant="hero" />
              <SocialLinks
                className="gap-1.5 sm:gap-3"
                iconClassName="size-6"
                linkClassName={socialIconButtonClass}
              />
            </div>
          </div>
          <dl className="mt-4 grid w-full grid-cols-3 gap-4 border-t border-border pt-8 sm:max-w-xl">
            {stats.map(({ value, label, mobileLabel }) => (
              <div key={label} className="flex flex-col gap-2">
                <dt className="order-last font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-xs">
                  {mobileLabel ? (
                    <>
                      <span className="sm:hidden">{mobileLabel}</span>
                      <span className="hidden sm:inline">{label}</span>
                    </>
                  ) : (
                    label
                  )}
                </dt>
                <dd className="font-mono text-[28px] leading-none font-medium sm:text-[34px]">
                  {value ?? (
                    <>
                      <span aria-hidden="true">—</span>
                      <span className="sr-only">Unavailable</span>
                    </>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="order-first mx-auto w-full max-w-64 sm:max-w-sm lg:order-none lg:max-w-none">
          <Image
            src={owner.photo}
            alt={`Portrait of ${owner.name}`}
            width={500}
            height={500}
            priority
            sizes="(min-width: 1152px) 450px, (min-width: 1024px) 40vw, (min-width: 640px) 384px, 256px"
            className="aspect-square w-full rounded-[13px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

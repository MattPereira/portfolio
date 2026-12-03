// PROTOTYPE (#18): three site-wide visual styles, switched by ?variant=. Never merge to main.
//   A: aihero palette + DM Sans, light/dark toggle kept, centred hero.
//   B: aihero palette + DM Sans, dark-only (toggle hidden), split hero with portrait card.
//   C: aihero palette + DM Sans body, Cubano kept for headings, light/dark toggle, photo-led hero.
//   D: B refined after Owner feedback: light/dark kept, 3 stats, socials in left column, image first on mobile,
//      left-aligned Section headings.

import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { roles } from "@/content/roles";
import { owner, resumeUrl } from "@/content/site";
import { SocialLinks } from "@/components/social-links";
import { ProtoStyle } from "@/components/proto-style";
import { getHackathonWins } from "@/modules/profile-readme/hackathon-wins";

export const styleVariants = [
  { key: "a", name: "aihero, light+dark, centred hero" },
  { key: "b", name: "aihero, dark-only, split hero" },
  { key: "c", name: "Cubano headings + aihero palette" },
  { key: "d", name: "B refined, light+dark" },
];

const primary =
  "inline-flex h-[46px] items-center gap-2 rounded-[9px] bg-primary px-5 text-[15px] font-bold text-primary-foreground transition-colors hover:bg-accent";
const outline =
  "inline-flex h-[46px] items-center gap-2 rounded-[9px] border border-foreground/20 px-5 text-[15px] font-medium transition-colors hover:border-foreground/40 hover:bg-secondary";
const eyebrow = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground";

function Buttons() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a href="#projects" className={primary}>
        See my work
      </a>
      <a href={resumeUrl} target="_blank" rel="noreferrer" className={outline}>
        <FileText className="size-4" /> Resume <ArrowRight className="size-4" />
      </a>
    </div>
  );
}

function HeroA() {
  return (
    <section id="landing" className="scroll-mt-16 py-20 lg:pt-32 lg:pb-24">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center">
        <p className={eyebrow}>{owner.headline} · Web3 · DeFi</p>
        <h1 className="font-heading text-[44px] leading-[1.05] sm:text-[56px] lg:text-[76px]">
          {owner.name}
        </h1>
        <p className="max-w-2xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">
          {owner.tagline}
        </p>
        <Buttons />
        <div className="mt-4 flex items-center gap-4">
          <Image src={owner.photo} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
          <SocialLinks iconClassName="size-5" linkClassName="size-9 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}

function HeroB() {
  return (
    <section id="landing" className="scroll-mt-16 py-16 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-6">
          <p className={eyebrow}>{owner.headline}</p>
          <h1 className="font-heading text-[44px] leading-[1.05] sm:text-[56px] lg:text-[76px]">
            Hi, I&apos;m {owner.name.split(" ")[0]}.
          </h1>
          <p className="max-w-xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">
            {owner.tagline}
          </p>
          <Buttons />
          <dl className="mt-4 grid max-w-xs grid-cols-2 gap-4 border-t pt-6">
            {[
              ["579", "PRs authored"],
              [String(roles.length), "Roles"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className={eyebrow}>{label}</dt>
                <dd className="mt-1 font-heading text-3xl">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[13px] border bg-card p-3">
          <Image
            src={owner.photo}
            alt={`Portrait of ${owner.name}`}
            width={500}
            height={500}
            priority
            className="aspect-square w-full rounded-[9px] object-cover"
          />
          <div className="flex items-center justify-between px-1 pt-3">
            <span className={eyebrow}>{owner.name}</span>
            <SocialLinks iconClassName="size-4" linkClassName="size-7 text-muted-foreground" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroC() {
  return (
    <section id="landing" className="scroll-mt-16 py-16 lg:pt-28 lg:pb-20">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 lg:flex-row lg:gap-16">
        <Image
          src={owner.photo}
          alt={`Portrait of ${owner.name}`}
          width={500}
          height={500}
          priority
          className="size-60 rounded-full object-cover ring-8 ring-primary sm:size-64 xl:size-80"
        />
        <div className="flex flex-col items-center gap-5 lg:items-start">
          <p className={eyebrow}>{owner.headline}</p>
          <h1 className="text-center font-heading text-5xl sm:text-6xl xl:text-7xl lg:text-left">{owner.name}</h1>
          <p className="max-w-xl text-center text-[17px] leading-[1.68] text-foreground/70 lg:text-left">
            {owner.tagline}
          </p>
          <Buttons />
          <SocialLinks iconClassName="size-6" linkClassName="size-10 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
}

async function HeroD() {
  const wins = await getHackathonWins();
  return (
    <section id="landing" className="scroll-mt-16 py-12 lg:pt-28 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-base">
            {owner.headline}
          </p>
          <h1 className="font-heading text-[44px] leading-[1.05] sm:text-[56px] lg:text-[76px]">
            {owner.name}
          </h1>
          <p className="max-w-xl text-[17px] leading-[1.68] text-foreground/70 sm:text-[18.5px]">
            {owner.tagline}
          </p>
          <Buttons />
          <SocialLinks iconClassName="size-5" linkClassName="size-9 -ml-1.5 text-muted-foreground hover:text-foreground" />
          <dl className="grid max-w-md grid-cols-3 gap-4 border-t pt-6">
            {[
              ["579", "PRs authored"],
              [String(roles.length), "Roles"],
              [String(wins.length), "Hackathon wins"],
            ].map(([n, label]) => (
              <div key={label}>
                <dt className={eyebrow}>{label}</dt>
                <dd className="mt-1 font-heading text-3xl">{n}</dd>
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
            className="aspect-square w-full rounded-[13px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export function PrototypeLanding({ variant }: { variant: string }) {
  const key = styleVariants.some(v => v.key === variant) ? variant : "a";
  return (
    <>
      <ProtoStyle variant={key} />
      {key === "a" && <HeroA />}
      {key === "b" && <HeroB />}
      {key === "c" && <HeroC />}
      {key === "d" && <HeroD />}
    </>
  );
}

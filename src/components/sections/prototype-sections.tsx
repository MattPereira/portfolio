// PROTOTYPE (#13): three homepage Section-layout variants, switched by ?variant=. Never merge to main.
// Style is pinned to variant D from #18. Every Role links to the Balancer mock Detail Page and every
// Project to the Scaffold Balancer V3 one; only those two mocks exist.
//   A: aihero mix. Experience timeline rows, Projects alternating rows, Videos thumbnail grid, Hackathons list rows.
//   B: /learn list rows everywhere. One dense, uniform row shape in a bordered panel per Section.
//   C: sidebar headings. Sticky heading column on the left; featured Project + grid, Video strip, Hackathon tiles.

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { socialIcons } from "@/components/social-icons";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { roles, type Role } from "@/content/roles";
import { getHackathonWins, type HackathonWin } from "@/modules/profile-readme/hackathon-wins";
import { getProjects, type Project } from "@/modules/profile-readme/projects";
import { getVideos, type Video } from "@/modules/profile-readme/videos";

export const layoutVariants = [
  { key: "a", name: "aihero mix" },
  { key: "b", name: "list rows everywhere" },
  { key: "c", name: "sidebar headings + featured" },
];

// From the Resume's EXPERIENCE section.
const roleDates: Record<string, string> = {
  "Balancer Labs": "Jun 2024 – Apr 2026",
  "Buidl Guidl": "Nov 2023 – Jul 2024",
  "Hack For LA": "Dec 2022 – Nov 2023",
};

const roleHref = "/prototype-detail/role/balancer";
const projectHref = "/prototype-detail/project/scaffold-balancer-v3";

const tag = "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground";
const outlineSm =
  "inline-flex h-10 items-center gap-2 rounded-[9px] border border-foreground/20 px-4 text-sm font-medium transition-colors hover:border-foreground/40 hover:bg-secondary";
const primarySm =
  "inline-flex h-10 items-center gap-2 rounded-[9px] bg-primary px-4 text-sm font-bold text-primary-foreground transition-colors hover:bg-accent";

function Logo({ role, className }: { role: Role; className: string }) {
  return (
    <div className={`flex shrink-0 items-center justify-center rounded-[9px] bg-white p-2 ${className}`}>
      <Image
        src={role.logo.src}
        alt={role.logo.alt}
        width={80}
        height={80}
        className="size-full object-contain"
        style={{ scale: role.logo.scale }}
      />
    </div>
  );
}

function Thumb({ thumbnail, sizes }: { thumbnail: Project["thumbnail"]; sizes: string }) {
  if (thumbnail === null) return <div className="size-full bg-secondary" />;
  return (
    <RepoThumbnail
      thumbnail={thumbnail}
      sizes={sizes}
      className={thumbnail.light.endsWith(".svg") ? "object-contain p-4" : "object-cover"}
    />
  );
}

function Shell({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{title}</h2>
            {intro && <p className="mt-2 text-foreground/70">{intro}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

/* ---------------- A: aihero mix ---------------- */

function ExperienceA() {
  return (
    <Shell id="experience" title="Experience">
      <ol className="relative border-l border-foreground/15">
        {roles.map(role => (
          <li key={role.employer} className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-primary" />
            <p className={tag}>{roleDates[role.employer]}</p>
            <div className="mt-3 flex items-start gap-4">
              <Logo role={role} className="size-12" />
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold leading-tight">{role.title}</h3>
                <p className="text-muted-foreground">{role.employer}</p>
                <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-foreground/80">{role.summary}</p>
                <Link href={roleHref} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold hover:underline">
                  Read more <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function ProjectsA({ projects }: { projects: Project[] }) {
  return (
    <Shell id="projects" title="Projects">
      <ul className="space-y-16">
        {projects.map((p, i) => (
          <li key={p.url} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div
              className={`relative aspect-video overflow-hidden rounded-[13px] border bg-card ${i % 2 ? "lg:order-last" : ""}`}
            >
              <Thumb thumbnail={p.thumbnail} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="flex flex-col gap-4">
              <p className={tag}>Open source · {p.repo.owner}</p>
              <h3 className="font-heading text-3xl font-bold tracking-[-0.03em]">{p.title}</h3>
              <p className="text-[17px] leading-relaxed text-foreground/70">{p.description}</p>
              <div className="flex flex-wrap gap-3">
                <Link href={projectHref} className={primarySm}>
                  Read more <ArrowRight className="size-4" />
                </Link>
                <a href={p.url} target="_blank" rel="noreferrer" className={outlineSm}>
                  <socialIcons.github className="size-4" /> GitHub
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function VideoCard({ v }: { v: Video }) {
  return (
    <a href={v.url} target="_blank" rel="noreferrer" className="group block">
      <Image
        src={v.thumbnailUrl}
        alt=""
        width={480}
        height={360}
        className="aspect-video w-full rounded-[13px] border object-cover"
      />
      <p className={`${tag} mt-3`}>Video</p>
      <h3 className="mt-1 font-bold leading-snug group-hover:underline">{v.title}</h3>
    </a>
  );
}

function VideosA({ videos }: { videos: Video[] }) {
  return (
    <Shell id="videos" title="Videos">
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map(v => (
          <li key={v.youtubeId}>
            <VideoCard v={v} />
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function ProofLinks({ win }: { win: HackathonWin }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {win.links.map(l => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-md border border-foreground/15 px-2 py-0.5 text-xs font-medium hover:bg-secondary"
          >
            {l.label} <ArrowUpRight className="size-3" />
          </a>
        </li>
      ))}
    </ul>
  );
}

function HackathonsA({ wins }: { wins: HackathonWin[] }) {
  return (
    <Shell id="hackathons" title="Hackathon Wins">
      <ul className="divide-y rounded-[13px] border bg-card">
        {wins.map(w => (
          <li key={w.title + w.date} className="flex items-center gap-5 p-4">
            <div className="relative hidden aspect-video w-40 shrink-0 overflow-hidden rounded-[9px] bg-muted sm:block">
              <Thumb thumbnail={w.thumbnail} sizes="160px" />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <p className={tag}>
                {w.date}
                {w.repoName && <> · {w.repoName}</>}
              </p>
              <h3 className="font-bold leading-snug">{w.title}</h3>
              <ProofLinks win={w} />
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

/* ---------------- B: list rows everywhere ---------------- */

function Row({
  href,
  external,
  media,
  label,
  title,
  body,
  extra,
}: {
  href: string;
  external?: boolean;
  media: ReactNode;
  label: ReactNode;
  title: string;
  body?: string;
  extra?: ReactNode;
}) {
  const content = (
    <>
      {media}
      <div className="min-w-0 flex-1">
        <p className={tag}>{label}</p>
        <h3 className="mt-1 text-lg font-bold leading-snug group-hover:underline">{title}</h3>
        {body && <p className="mt-1 line-clamp-2 text-[15px] text-foreground/70">{body}</p>}
        {extra && <div className="mt-2">{extra}</div>}
      </div>
      {external ? (
        <ArrowUpRight className="size-5 shrink-0 text-muted-foreground" />
      ) : (
        <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
      )}
    </>
  );
  const cls = "group flex items-center gap-5 p-4 transition-colors hover:bg-secondary sm:p-5";
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {content}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

const panel = "divide-y overflow-hidden rounded-[13px] border bg-card";
const media = "relative hidden aspect-video w-36 shrink-0 overflow-hidden rounded-[9px] border bg-muted sm:block";

function AllB({ projects, videos, wins }: { projects: Project[]; videos: Video[]; wins: HackathonWin[] }) {
  return (
    <>
      <Shell id="experience" title="Experience">
        <ul className={panel}>
          {roles.map(r => (
            <li key={r.employer}>
              <Row
                href={roleHref}
                media={<Logo role={r} className="size-14" />}
                label={`${r.employer} · ${roleDates[r.employer]}`}
                title={r.title}
                body={r.summary}
              />
            </li>
          ))}
        </ul>
      </Shell>
      <Shell id="projects" title="Projects">
        <ul className={panel}>
          {projects.map(p => (
            <li key={p.url}>
              <Row
                href={projectHref}
                media={
                  <div className={media}>
                    <Thumb thumbnail={p.thumbnail} sizes="144px" />
                  </div>
                }
                label={`Project · ${p.repo.owner}/${p.repo.repo}`}
                title={p.title}
                body={p.description}
              />
            </li>
          ))}
        </ul>
      </Shell>
      <Shell id="videos" title="Videos">
        <ul className={panel}>
          {videos.map(v => (
            <li key={v.youtubeId}>
              <Row
                href={v.url}
                external
                media={
                  <Image src={v.thumbnailUrl} alt="" width={480} height={360} className={`${media} object-cover`} />
                }
                label="Video · YouTube"
                title={v.title}
                body={v.description}
              />
            </li>
          ))}
        </ul>
      </Shell>
      <Shell id="hackathons" title="Hackathon Wins">
        <ul className={panel}>
          {wins.map(w => (
            <li key={w.title + w.date} className="flex items-center gap-5 p-4 sm:p-5">
              <div className={media}>
                <Thumb thumbnail={w.thumbnail} sizes="144px" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={tag}>Hackathon win · {w.date}</p>
                <h3 className="mt-1 text-lg font-bold leading-snug">{w.title}</h3>
                <div className="mt-2">
                  <ProofLinks win={w} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Shell>
    </>
  );
}

/* ---------------- C: sidebar headings + featured ---------------- */

function SideShell({ id, title, intro, children }: { id: string; title: string; intro: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-16 border-t py-12 lg:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 lg:grid-cols-[240px_1fr] lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <h2 className="font-heading text-3xl font-bold tracking-[-0.03em]">{title}</h2>
          <p className="mt-3 text-[15px] text-foreground/70">{intro}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function AllC({ projects, videos, wins }: { projects: Project[]; videos: Video[]; wins: HackathonWin[] }) {
  const [featured, ...rest] = projects;
  return (
    <>
      <SideShell id="experience" title="Experience" intro="Where I've shipped, newest first.">
        <ul className="space-y-4">
          {roles.map(r => (
            <li key={r.employer}>
              <Link
                href={roleHref}
                className="group grid gap-4 rounded-[13px] border bg-card p-5 transition-colors hover:border-foreground/30 sm:grid-cols-[auto_1fr_auto]"
              >
                <Logo role={r} className="size-14" />
                <div>
                  <h3 className="text-lg font-bold">
                    {r.title} <span className="font-normal text-muted-foreground">at {r.employer}</span>
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-foreground/75">{r.summary}</p>
                </div>
                <p className={`${tag} whitespace-nowrap sm:text-right`}>{roleDates[r.employer]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </SideShell>
      <SideShell id="projects" title="Projects" intro="Open-source tools and apps I've built.">
        {featured && (
          <Link
            href={projectHref}
            className="group mb-6 grid overflow-hidden rounded-[13px] border bg-card md:grid-cols-[1.2fr_1fr]"
          >
            <div className="relative aspect-video bg-muted md:aspect-auto">
              <Thumb thumbnail={featured.thumbnail} sizes="(min-width: 768px) 40vw, 100vw" />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <p className={tag}>Featured</p>
              <h3 className="font-heading text-2xl font-bold tracking-[-0.03em]">{featured.title}</h3>
              <p className="text-foreground/70">{featured.description}</p>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold">
                Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        )}
        <ul className="grid gap-6 sm:grid-cols-2">
          {rest.map(p => (
            <li key={p.url}>
              <Link href={projectHref} className="group block overflow-hidden rounded-[13px] border bg-card">
                <div className="relative aspect-video bg-muted">
                  <Thumb thumbnail={p.thumbnail} sizes="(min-width: 640px) 30vw, 100vw" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold group-hover:underline">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-foreground/70">{p.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </SideShell>
      <SideShell id="videos" title="Videos" intro="Walkthroughs and talks on YouTube.">
        <ul className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4">
          {videos.map(v => (
            <li key={v.youtubeId} className="w-72 shrink-0 snap-start">
              <VideoCard v={v} />
            </li>
          ))}
        </ul>
      </SideShell>
      <SideShell id="hackathons" title="Hackathon Wins" intro="Prizes, each backed by proof links.">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {wins.map(w => (
            <li key={w.title + w.date} className="flex flex-col gap-3 rounded-[13px] border bg-card p-4">
              <p className={tag}>🏆 {w.date}</p>
              <h3 className="font-bold leading-snug">{w.title}</h3>
              <div className="mt-auto">
                <ProofLinks win={w} />
              </div>
            </li>
          ))}
        </ul>
      </SideShell>
    </>
  );
}

export async function PrototypeSections({ variant }: { variant: string }) {
  const [projects, videos, wins] = await Promise.all([getProjects(), getVideos(), getHackathonWins()]);
  if (variant === "b") return <AllB projects={projects} videos={videos} wins={wins} />;
  if (variant === "c") return <AllC projects={projects} videos={videos} wins={wins} />;
  return (
    <>
      <ExperienceA />
      <ProjectsA projects={projects} />
      <VideosA videos={videos} />
      <HackathonsA wins={wins} />
    </>
  );
}

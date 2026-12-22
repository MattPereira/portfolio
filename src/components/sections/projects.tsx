import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star, Users } from "lucide-react";
import { monoLabelClass, secondaryButtonClass } from "@/components/class-names";
import { cn } from "@/lib/utils";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { Section } from "@/components/section";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { formatDates } from "@/lib/dates";
import { hasDetailPage } from "@/lib/detail-page";
import { fetchStarCount } from "@/lib/github-counts";
import { fetchOpenCaddiePlayerCount } from "@/lib/open-caddie-player-count";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="grid gap-px overflow-hidden rounded-[13px] border bg-border lg:grid-cols-2">
        {projects.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </ul>
    </Section>
  );
}

async function ProjectCard({ project }: { project: Project }) {
  const detailHref = hasDetailPage(project) ? `/projects/${project.slug}` : null;
  const [stars, players] = await Promise.all([
    project.showStars ? fetchStarCount(project.repo) : null,
    project.slug === "open-caddie" ? fetchOpenCaddiePlayerCount() : null,
  ]);

  return (
    <li className={cn("group relative flex flex-col gap-5 bg-card p-4 sm:p-6", detailHref && "transition-colors hover:bg-secondary")}>
      <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[9px] border bg-muted">
        {project.thumbnail !== null && (
          <RepoThumbnail
            thumbnail={project.thumbnail}
            sizes="(min-width: 1024px) 528px, 100vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.02]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col">
        <h3 className="text-xl font-bold leading-tight sm:text-2xl">
          {detailHref ? (
            <Link
              href={detailHref}
              className="outline-none group-hover:underline after:absolute after:inset-0 focus-visible:underline focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-primary"
            >
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className={cn(monoLabelClass, "mt-2 flex flex-wrap items-center gap-x-3 gap-y-1")}>
          <span>{formatDates(project)}</span>
          {stars !== null && (
            <span className="flex items-center gap-1.5">
              <Star className="size-3.5 fill-primary text-primary" aria-hidden />
              {stars.toLocaleString("en-US")} {stars === 1 ? "star" : "stars"}
            </span>
          )}
          {players !== null && (
            <span className="flex items-center gap-1.5">
              <Users className="size-3.5" aria-hidden />
              {players.toLocaleString("en-US")} {players === 1 ? "player" : "players"}
            </span>
          )}
        </p>
        <p className="mt-3 text-pretty text-base leading-relaxed text-foreground/70">{project.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-6">
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className={cn(
              monoLabelClass,
              "relative z-10 -mx-1 inline-flex min-h-8 min-w-0 items-center gap-1 rounded-[9px] px-1 transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
            )}
          >
            <span className="truncate">{project.repo}</span>
            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
          </a>
          {detailHref && (
            <>
              <span
                aria-hidden
                className={cn(secondaryButtonClass, "hidden shrink-0 group-hover:border-foreground/40 dark:group-hover:text-primary sm:inline-flex")}
              >
                Details
                <ArrowRight className="size-4" />
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted-foreground sm:hidden" aria-hidden />
            </>
          )}
        </div>
      </div>
    </li>
  );
}

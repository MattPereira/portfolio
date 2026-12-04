import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { monoLabelClass, secondaryButtonClass } from "@/components/class-names";
import { cn } from "@/lib/utils";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { Section } from "@/components/section";
import { projects } from "@/content/projects";
import type { Project } from "@/content/types";
import { hasDetailPage } from "@/lib/detail-page";
import { fetchStarCount } from "@/lib/github-stars";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ul className="divide-y overflow-hidden rounded-[13px] border bg-card">
        {projects.map(project => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </ul>
    </Section>
  );
}

async function ProjectRow({ project }: { project: Project }) {
  const detailHref = hasDetailPage(project) ? `/projects/${project.slug}` : null;
  const stars = project.showStars ? await fetchStarCount(project.repo) : null;

  return (
    <li className="grid items-center gap-8 p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:gap-12">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <p className={monoLabelClass}>{project.repo}</p>
          {stars !== null && (
            <p className={`${monoLabelClass} flex items-center gap-1.5`}>
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
              <span className="sr-only">GitHub stars:</span>
              {stars.toLocaleString("en-US")}
            </p>
          )}
        </div>
        <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
          {detailHref ? (
            <Link href={detailHref} className="hover:underline">
              {project.title}
            </Link>
          ) : (
            project.title
          )}
        </h3>
        <p className="mt-4 max-w-prose text-base leading-relaxed text-foreground/70">{project.description}</p>
        {detailHref && (
          <Link href={detailHref} className={cn(secondaryButtonClass, "mt-6 rounded-full")}>
            Read more
            <ArrowRight className="size-4" />
          </Link>
        )}
      </div>
      {project.thumbnail !== null && (
        // Thumbnails are authored at 1200x630 (2x); anything else is cropped to that frame.
        <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[9px] border">
          <RepoThumbnail thumbnail={project.thumbnail} sizes="(min-width: 768px) 384px, 100vw" className="object-cover" />
        </div>
      )}
    </li>
  );
}

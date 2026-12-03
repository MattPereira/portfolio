import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/detail-page";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { projects } from "@/content/projects";
import { owner } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter(hasDetailPage).map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  const project = projects.find(entry => entry.slug === slug);
  if (project === undefined || !hasDetailPage(project)) notFound();
  return project;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  return { title: `${project.title} | ${owner.name}`, description: project.description };
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = findProject((await params).slug);

  return (
    <DetailPage
      icon={
        project.thumbnail !== null && (
          <div className="relative aspect-video w-40 shrink-0 overflow-hidden rounded-[9px] border bg-muted">
            <RepoThumbnail thumbnail={project.thumbnail} sizes="160px" className="object-cover" />
          </div>
        )
      }
      meta="Project"
      title={project.title}
      detail={project.detail}
    />
  );
}

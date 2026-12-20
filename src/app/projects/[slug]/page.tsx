import type { Metadata } from "next";
import { DetailPage } from "@/components/detail-page";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { projects } from "@/content/projects";
import { owner } from "@/content/site";
import { detailPageParams, findDetailPageEntry, type DetailPageRouteProps } from "@/lib/detail-page";
import { detailPageDiscovery } from "@/lib/llms-txt";

export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(projects);
}

export async function generateMetadata({ params }: DetailPageRouteProps): Promise<Metadata> {
  const project = findDetailPageEntry(projects, (await params).slug);
  return {
    title: `${project.title} | ${owner.name}`,
    description: project.summary,
    ...detailPageDiscovery(`/projects/${project.slug}.md`),
  };
}

export default async function ProjectDetailPage({ params }: DetailPageRouteProps) {
  const project = findDetailPageEntry(projects, (await params).slug);

  return (
    <DetailPage
      icon={
        project.thumbnail !== null && (
          <div className="relative aspect-video w-full shrink-0 overflow-hidden sm:w-96 rounded-[9px] border bg-muted">
            <RepoThumbnail thumbnail={project.thumbnail} sizes="(min-width: 640px) 384px, 100vw" className="object-cover" />
          </div>
        )
      }
      meta="Project"
      title={project.title}
      detail={project.detail}
    />
  );
}

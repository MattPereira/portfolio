import type { Metadata } from "next";
import { DetailPage } from "@/components/detail-page";
import { RepoThumbnail } from "@/components/repo-thumbnail";
import { projects } from "@/content/projects";
import { owner } from "@/content/site";
import { detailPageParams, findDetailPageEntry, type DetailPageRouteProps } from "@/lib/detail-page";

export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(projects);
}

export async function generateMetadata({ params }: DetailPageRouteProps): Promise<Metadata> {
  const project = findDetailPageEntry(projects, (await params).slug);
  return { title: `${project.title} | ${owner.name}`, description: project.description };
}

export default async function ProjectDetailPage({ params }: DetailPageRouteProps) {
  const project = findDetailPageEntry(projects, (await params).slug);

  return (
    <DetailPage
      icon={
        project.thumbnail !== null && (
          <div className="relative aspect-video w-56 shrink-0 overflow-hidden rounded-[9px] border bg-muted">
            <RepoThumbnail thumbnail={project.thumbnail} sizes="224px" className="object-cover" />
          </div>
        )
      }
      meta="Project"
      title={project.title}
      detail={project.detail}
    />
  );
}

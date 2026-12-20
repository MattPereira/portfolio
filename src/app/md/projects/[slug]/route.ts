import { projects } from "@/content/projects";
import { detailPageParams } from "@/lib/detail-page";
import { markdownResponse, projectMarkdown } from "@/lib/llms-txt";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(projects);
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  return markdownResponse(projectMarkdown((await params).slug));
}

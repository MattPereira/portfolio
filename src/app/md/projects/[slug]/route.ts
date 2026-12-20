import { projects } from "@/content/projects";
import { detailPageParams, type DetailPageRouteProps } from "@/lib/detail-page";
import { projectMarkdown } from "@/lib/llms-txt";
import { textResponse } from "@/lib/text-response";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(projects);
}

export async function GET(_request: Request, { params }: DetailPageRouteProps): Promise<Response> {
  return textResponse(projectMarkdown((await params).slug), "text/markdown");
}

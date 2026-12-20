import { roles } from "@/content/roles";
import { detailPageParams, type DetailPageRouteProps } from "@/lib/detail-page";
import { roleMarkdown } from "@/lib/llms-txt";
import { textResponse } from "@/lib/text-response";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(roles);
}

export async function GET(_request: Request, { params }: DetailPageRouteProps): Promise<Response> {
  return textResponse(roleMarkdown((await params).slug), "text/markdown");
}

import { roles } from "@/content/roles";
import { detailPageParams } from "@/lib/detail-page";
import { markdownResponse, roleMarkdown } from "@/lib/llms-txt";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(roles);
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }): Promise<Response> {
  return markdownResponse(roleMarkdown((await params).slug));
}

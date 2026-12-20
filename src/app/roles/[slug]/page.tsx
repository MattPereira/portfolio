import type { Metadata } from "next";
import { DetailPage } from "@/components/detail-page";
import { LogoMedia } from "@/components/list-row";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { detailPageDiscovery, detailPageParams, findDetailPageEntry, type DetailPageRouteProps } from "@/lib/detail-page";
import { formatDates } from "@/lib/dates";

export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(roles);
}

export async function generateMetadata({ params }: DetailPageRouteProps): Promise<Metadata> {
  const role = findDetailPageEntry(roles, (await params).slug);
  return {
    title: `${role.title}, ${role.employer} | ${owner.name}`,
    description: role.summary,
    ...detailPageDiscovery("role", role.slug),
  };
}

export default async function RoleDetailPage({ params }: DetailPageRouteProps) {
  const role = findDetailPageEntry(roles, (await params).slug);

  return (
    <DetailPage
      icon={<LogoMedia logo={role.logo} className="size-48 shrink-0 p-6" sizes="192px" />}
      meta={`Role · ${formatDates(role)}`}
      title={role.title}
      detail={role.detail}
    />
  );
}

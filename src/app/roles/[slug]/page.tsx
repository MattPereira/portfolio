import type { Metadata } from "next";
import { DetailPage } from "@/components/detail-page";
import { LogoMedia } from "@/components/list-row";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { detailPageParams, findDetailPageEntry, type DetailPageRouteProps } from "@/lib/detail-page";
import { formatRoleDates } from "@/lib/role-dates";

export const dynamicParams = false;

export function generateStaticParams() {
  return detailPageParams(roles);
}

export async function generateMetadata({ params }: DetailPageRouteProps): Promise<Metadata> {
  const role = findDetailPageEntry(roles, (await params).slug);
  return { title: `${role.title}, ${role.employer} | ${owner.name}`, description: role.description };
}

export default async function RoleDetailPage({ params }: DetailPageRouteProps) {
  const role = findDetailPageEntry(roles, (await params).slug);

  return (
    <DetailPage
      icon={<LogoMedia logo={role.logo} className="size-48 shrink-0 p-6" sizes="192px" />}
      meta={`Role · ${formatRoleDates(role)}`}
      title={role.title}
      detail={role.detail}
    />
  );
}

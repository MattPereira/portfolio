import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DetailPage } from "@/components/detail-page";
import { LogoMedia } from "@/components/list-row";
import { roles } from "@/content/roles";
import { owner } from "@/content/site";
import { hasDetailPage } from "@/lib/detail-page";
import { formatRoleDates } from "@/lib/role-dates";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return roles.filter(hasDetailPage).map(({ slug }) => ({ slug }));
}

function findRole(slug: string) {
  const role = roles.find(entry => entry.slug === slug);
  if (role === undefined || !hasDetailPage(role)) notFound();
  return role;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const role = findRole((await params).slug);
  return { title: `${role.title}, ${role.employer} | ${owner.name}`, description: role.description };
}

export default async function RoleDetailPage({ params }: Props) {
  const role = findRole((await params).slug);

  return (
    <DetailPage
      icon={<LogoMedia logo={role.logo} className="size-24 p-3" sizes="96px" />}
      meta={`Role · ${formatRoleDates(role)}`}
      title={role.title}
      detail={role.detail}
    />
  );
}

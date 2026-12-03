import { ListPanel, ListRow, LogoMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { roles } from "@/content/roles";
import { hasDetailPage } from "@/lib/detail-page";
import { formatRoleDates } from "@/lib/role-dates";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ListPanel>
        {roles.map(role => (
          <ListRow
            key={role.slug}
            media={<LogoMedia logo={role.logo} />}
            tag={`${role.employer} · ${formatRoleDates(role)}`}
            title={role.title}
            description={role.description}
            link={hasDetailPage(role) ? { href: `/roles/${role.slug}`, external: false } : undefined}
          />
        ))}
      </ListPanel>
    </Section>
  );
}

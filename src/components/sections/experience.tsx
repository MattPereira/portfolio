import { ListPanel, ListRow, LogoMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { roles } from "@/content/roles";
import { hasDetailPage } from "@/lib/detail-page";
import { formatDates } from "@/lib/dates";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ListPanel>
        {roles.map(role => (
          <ListRow
            mobileLayout="header"
            key={role.slug}
            media={<LogoMedia logo={role.logo} />}
            tag={[role.employer, formatDates(role)]}
            title={role.title}
            description={role.summary}
            link={hasDetailPage(role) ? { href: `/roles/${role.slug}`, external: false } : undefined}
          />
        ))}
      </ListPanel>
    </Section>
  );
}

import { DatedRow } from "@/components/dated-row";
import { ListPanel } from "@/components/list-row";
import { Section } from "@/components/section";
import { roles } from "@/content/roles";
import { hasDetailPage } from "@/lib/detail-page";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ListPanel>
        {roles.map(role => (
          <DatedRow
            key={role.slug}
            logo={role.logo}
            title={role.title}
            organization={role.employer}
            dates={role}
            link={hasDetailPage(role) ? { href: `/roles/${role.slug}`, external: false } : undefined}
          >
            <p>{role.summary}</p>
          </DatedRow>
        ))}
      </ListPanel>
    </Section>
  );
}

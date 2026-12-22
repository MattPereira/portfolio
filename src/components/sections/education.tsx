import { DatedRow } from "@/components/dated-row";
import { ListPanel } from "@/components/list-row";
import { Section } from "@/components/section";
import { credentials } from "@/content/credentials";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ListPanel>
        {credentials.map(credential => (
          <DatedRow
            key={credential.slug}
            logo={credential.logo}
            title={credential.title}
            organization={credential.institution}
            dates={credential}
            link={credential.url === null ? undefined : { href: credential.url, external: true }}
          >
            <ul className="space-y-1 lg:space-y-0">
              {credential.bullets.map(bullet => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </DatedRow>
        ))}
      </ListPanel>
    </Section>
  );
}

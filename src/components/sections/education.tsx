import { ListPanel, ListRow, LogoMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { credentials } from "@/content/credentials";
import { formatDates } from "@/lib/dates";

export function Education() {
  return (
    <Section id="education" title="Education">
      <ListPanel>
        {credentials.map(credential => (
          <ListRow
            mobileLayout="header"
            key={credential.slug}
            media={<LogoMedia logo={credential.logo} />}
            tag={[credential.institution, formatDates(credential)]}
            title={credential.title}
            extra={
              <ul className="list-disc space-y-1 pl-5 text-[15px] text-foreground/70">
                {credential.bullets.map(bullet => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            }
            link={credential.url === null ? undefined : { href: credential.url, external: true }}
          />
        ))}
      </ListPanel>
    </Section>
  );
}

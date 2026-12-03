import { ListPanel, ListRow, ThumbnailMedia } from "@/components/list-row";
import { Section } from "@/components/section";
import { projects } from "@/content/projects";
import { hasDetailPage } from "@/lib/detail-page";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <ListPanel>
        {projects.map(project => (
          <ListRow
            key={project.slug}
            media={<ThumbnailMedia thumbnail={project.thumbnail} />}
            tag={`Project · ${project.repo}`}
            title={project.title}
            description={project.description}
            link={hasDetailPage(project) ? { href: `/projects/${project.slug}`, external: false } : undefined}
          />
        ))}
      </ListPanel>
    </Section>
  );
}

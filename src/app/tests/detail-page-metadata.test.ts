import { describe, expect, it } from "vitest";
import { generateMetadata as projectMetadata } from "@/app/projects/[slug]/page";
import { generateMetadata as roleMetadata } from "@/app/roles/[slug]/page";
import { siteMetadata } from "@/content/site";

const pages = [
  { name: "Role", generateMetadata: roleMetadata, slug: "walletbeat", markdown: "/roles/walletbeat.md" },
  { name: "Project", generateMetadata: projectMetadata, slug: "open-caddie", markdown: "/projects/open-caddie.md" },
];

for (const { name, generateMetadata, slug, markdown } of pages) {
  describe(`${name} Detail Page metadata`, () => {
    const metadata = generateMetadata({ params: Promise.resolve({ slug }) });

    it("advertises its .md as the Markdown alternate", async () => {
      expect((await metadata).alternates?.types?.["text/markdown"]).toBe(markdown);
    });

    it("is describedby /llms.txt and keeps the site favicons", async () => {
      const { icons } = await metadata;
      expect(icons).toMatchObject({ other: [{ rel: "describedby", url: "/llms.txt" }] });
      expect(icons).toMatchObject({ icon: siteMetadata.favicons });
    });
  });
}

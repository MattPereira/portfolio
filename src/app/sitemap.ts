import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { roles } from "@/content/roles";
import { resumeUrl, siteUrl } from "@/content/site";
import { detailPageParams } from "@/lib/detail-page";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    resumeUrl,
    ...detailPageParams(roles).map(({ slug }) => `/roles/${slug}`),
    ...detailPageParams(projects).map(({ slug }) => `/projects/${slug}`),
  ];
  return paths.map(path => ({ url: `${siteUrl}${path}` }));
}

import type { MetadataRoute } from "next";
import { featured } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = process.env.SITE_URL;
  if (!site) return [];
  const routes = ["/", "/projects", ...featured.map((project) => "/projects/" + project.slug)];
  return routes.map((route) => ({ url: new URL(route, site).href }));
}

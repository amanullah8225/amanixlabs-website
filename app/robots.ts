import type { MetadataRoute } from "next";

// Built once at `next build` (static export, served from out/).
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://amanixlabs.com/sitemap.xml",
  };
}

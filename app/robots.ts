import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://thetranscript.bio").replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/articles", "/podcast", "/publishers", "/about"],
        disallow: [
          "/admin",
          "/create",
          "/edit",
          "/settings",
          "/my-posts",
          "/library",
          "/following",
          "/feedback",
          "/suspended",
          "/auth",
          "/login",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://thetranscript.bio").replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/articles",
    "/podcast",
    "/publishers",
    "/about",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : 0.85,
  }));

  try {
    const supabase = createClient();
    const { data } = await supabase
      .from("posts")
      .select("id, post_type, created_at")
      .eq("status", "published")
      .order("created_at", { ascending: false })
      .limit(1000);

    const dynamicRoutes: MetadataRoute.Sitemap = (data ?? []).map((p) => ({
      url:
        p.post_type === "audio"
          ? `${baseUrl}/podcast?ep=${p.id}`
          : `${baseUrl}/articles/${p.id}`,
      lastModified: new Date(p.created_at),
      changeFrequency: "monthly",
      priority: 0.9,
    }));

    return [...staticRoutes, ...dynamicRoutes];
  } catch {
    return staticRoutes;
  }
}

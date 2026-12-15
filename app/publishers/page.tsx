import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import PublishersDirectory, { type LinkedContribution } from "@/components/PublishersDirectory";
import type { Publisher } from "@/lib/types";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Publishers & Editorial Masthead",
  description:
    "Meet the editorial leadership, section editors, scientific reviewers, media producers, and contributors behind THE TRANSCRIPT.",
};

export default async function PublishersPage() {
  const supabase = createClient();

  const pubRes = await supabase
    .from("publishers")
    .select("*, profiles(username, full_name, avatar_url)")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  const migrationPending = Boolean(pubRes.error);
  const publishers = (pubRes.data ?? []) as Publisher[];

  const linkedProfileIds = [...new Set(publishers.map((p) => p.profile_id).filter(Boolean) as string[])];

  let contributions: LinkedContribution[] = [];
  if (linkedProfileIds.length > 0) {
    const { data: posts } = await supabase
      .from("posts")
      .select("id, author_id, title, post_type, category, created_at")
      .eq("status", "published")
      .in("author_id", linkedProfileIds)
      .order("created_at", { ascending: false });
    contributions = (posts ?? []) as LinkedContribution[];
  }

  return (
    <PublishersDirectory
      publishers={publishers}
      contributions={contributions}
      migrationPending={migrationPending}
    />
  );
}

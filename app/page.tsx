import Link from "next/link";
import Hero from "@/components/Hero";
import CinematicIntro from "@/components/CinematicIntro";
import PostRow from "@/components/PostRow";
import { getProfile } from "@/lib/supabase/server";
import { mergeSettings, pick } from "@/lib/defaults";
import { resolveFeaturedSpecimen } from "@/lib/specimens";
import type { Post } from "@/lib/types";

export const revalidate = 0;
type Stat = { post_id: string; like_count: number; comment_count: number };

export default async function Home() {
  const { supabase, user } = await getProfile();
  const [{ data: settingsRows }, { data: posts }, { data: tagRows }, { data: episodes }] = await Promise.all([
    supabase.from("site_settings").select("id, section_name, content_json"),
    supabase.from("posts").select("*, profiles(username, full_name, avatar_url)").eq("status", "published").neq("post_type", "audio").order("created_at", { ascending: false }).limit(6),
    supabase.from("posts").select("tags").eq("status", "published").neq("post_type", "audio"),
    supabase.from("posts").select("id,title,metadata").eq("status", "published").eq("post_type", "audio").order("created_at", { ascending: false }).limit(1),
  ]);
  const s = mergeSettings((settingsRows ?? []) as never);
  const hero = pick(s, "hero"), intro = pick(s, "intro"), living = pick(s, "living_science");
  const featuredSpecimen = resolveFeaturedSpecimen(living);
  const list = (posts ?? []) as Post[];
  const ids = list.map((p) => p.id);
  const stats = (ids.length ? (await supabase.from("post_stats").select("*").in("post_id", ids)).data : []) as Stat[] | null;
  const mine = (user && ids.length ? (await supabase.from("likes").select("post_id").eq("user_id", user.id).in("post_id", ids)).data : []) as { post_id: string }[] | null;

  const count = new Map<string, number>();
  (tagRows ?? []).forEach((r) => ((r.tags as string[] | null) ?? []).forEach((t) => count.set(t, (count.get(t) ?? 0) + 1)));
  const topics = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([t]) => t);
  const ep = episodes?.[0];
  const guest = ep ? String(((ep.metadata ?? {}) as Record<string, unknown>).guest ?? "") : "";

  return (
    <>
      <CinematicIntro />

      <div className="surface-dark bleed bg-[#090A0C] text-[#F2EFE9]">
        <Hero
          compact
          line1={hero.line1}
          line2={hero.line2}
          intro={intro.text}
          featuredSpecimenId={featuredSpecimen.id}
          livingTagline={living.tagline}
        >
          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/articles"
              className="bg-[#F2EFE9] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#090A0C] transition-colors hover:bg-[#C28E54]"
            >
              Explore the Journal
            </Link>
            <Link
              href="/podcast"
              className="border border-[#F2EFE9]/30 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F2EFE9] transition-colors hover:border-[#F2EFE9] hover:bg-white/5"
            >
              Podcast Archive
            </Link>
            <Link
              href="/create"
              className="border border-[#C28E54]/60 px-6 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#C28E54] transition-colors hover:bg-[#C28E54] hover:text-[#090A0C]"
            >
              Write for us
            </Link>
          </div>
        </Hero>
      </div>

      {/* Editorial Publication Body — 100% Real Supabase Data (Zero Fake Articles) */}
      <div className="max-w-6xl gap-16 py-20 pr-6 lg:grid lg:grid-cols-[1fr_320px]">
        <section>
          <div className="mb-4 flex items-baseline justify-between border-b-2 border-slate9 pb-3">
            <h2 className="font-serif text-3xl tracking-tight">Latest Dispatches</h2>
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-slate5">
              {list.length} {list.length === 1 ? "Article" : "Articles"}
            </span>
          </div>

          {list.length > 0 ? (
            <div>
              {list.map((p) => (
                <PostRow
                  key={p.id}
                  post={p}
                  likes={Number(stats?.find((x) => x.post_id === p.id)?.like_count ?? 0)}
                  comments={Number(stats?.find((x) => x.post_id === p.id)?.comment_count ?? 0)}
                  liked={!!mine?.some((l) => l.post_id === p.id)}
                />
              ))}
              <Link
                href="/articles"
                className="mt-8 inline-block font-mono text-xs uppercase tracking-[0.16em] underline underline-offset-4 hover:text-gold"
              >
                See all published articles →
              </Link>
            </div>
          ) : (
            <div className="mt-6 border border-slate3 p-8 md:p-10">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-slate5">
                Inaugural Issue · Open Call
              </p>
              <h3 className="mt-3 font-serif text-3xl leading-tight">
                No articles have been published yet.
              </h3>
              <p className="mt-3 max-w-lg text-slate7">
                THE TRANSCRIPT publishes only real, editor-reviewed student work from the database.
                Submit the first research explainer, protocol, or lab note to open Volume 01.
              </p>
              <Link
                href="/create"
                className="mt-6 inline-block bg-slate9 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-gold hover:text-night"
              >
                Write the first article →
              </Link>
            </div>
          )}
        </section>

        <aside className="mt-16 space-y-12 lg:mt-0">
          {topics.length > 0 && (
            <div>
              <h2 className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-slate5">Topics</h2>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <Link
                    key={t}
                    href={`/articles?tag=${encodeURIComponent(t)}`}
                    className="border border-slate3 px-3 py-1 font-mono text-xs capitalize transition-colors hover:border-slate9"
                  >
                    {t}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {ep && (
            <div>
              <h2 className="mb-3 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-slate5">
                Latest Podcast Episode
              </h2>
              <Link
                href={`/podcast?ep=${ep.id}`}
                className="surface-dark block border border-[#24272D] bg-[#090A0C] p-6 text-[#F2EFE9] transition-colors hover:border-[#C28E54]"
              >
                <span className="font-mono text-[0.64rem] uppercase tracking-[0.18em] text-[#C28E54]">
                  Audio Archive
                </span>
                <span className="mt-2 block font-serif text-2xl leading-tight">{ep.title}</span>
                {guest && <span className="mt-1.5 block text-sm text-[#9EA3AB]">with {guest}</span>}
                <span className="mt-5 block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[#F2EFE9] underline underline-offset-4">
                  Open 3D Podcast Stage →
                </span>
              </Link>
            </div>
          )}

          <div className="border-t border-slate3 pt-6">
            <h2 className="font-serif text-2xl">Write for THE TRANSCRIPT</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate7">
              Share your research, a bench protocol, or a dataset. Student editors review every
              submission before publication.
            </p>
            <Link
              href="/create"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.14em] underline underline-offset-4 hover:text-gold"
            >
              Start writing →
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}

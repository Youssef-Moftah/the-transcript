"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Mic, Search, X } from "lucide-react";
import { PUBLISHER_DEPARTMENTS, type Publisher } from "@/lib/types";

export interface LinkedContribution {
  id: string;
  author_id: string;
  title: string;
  post_type: string;
  category: string;
  created_at: string;
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default function PublishersDirectory({
  publishers,
  contributions,
  migrationPending = false,
}: {
  publishers: Publisher[];
  contributions: LinkedContribution[];
  migrationPending?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState<string>("all");
  const [positionFilter, setPositionFilter] = useState<string>("all");
  const [selected, setSelected] = useState<Publisher | null>(null);

  const positions = useMemo(() => {
    return [...new Set(publishers.map((p) => p.position).filter(Boolean))].sort();
  }, [publishers]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishers.filter((p) => {
      if (dept !== "all" && p.department !== dept) return false;
      if (positionFilter !== "all" && p.position !== positionFilter) return false;
      if (q) {
        const hay = [
          p.full_name,
          p.position,
          p.department,
          p.affiliation ?? "",
          p.academic_background ?? "",
          ...(p.scientific_interests ?? []),
          ...(p.expertise ?? []),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [publishers, dept, positionFilter, query]);

  const grouped = useMemo(() => {
    return PUBLISHER_DEPARTMENTS.map((department, idx) => ({
      department,
      index: String(idx + 1).padStart(2, "0"),
      members: filtered.filter((p) => p.department === department),
    })).filter((g) => g.members.length > 0);
  }, [filtered]);

  const contributionsFor = (pub: Publisher) => {
    if (!pub.profile_id) return [];
    return contributions.filter((c) => c.author_id === pub.profile_id);
  };

  return (
    <div className="pb-24 pr-6 pt-28 md:pt-32">
      {/* Editorial Masthead Header */}
      <header className="max-w-6xl border-b-2 border-slate9 pb-10">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-slate5">
          Editorial Masthead · Organization &amp; Contributors
        </p>
        <h1 className="mt-4 font-serif text-[clamp(2.6rem,6vw,5.2rem)] leading-[0.96] tracking-tight">
          THE PEOPLE BEHIND THE TRANSCRIPT
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate7 md:text-lg">
          An independent student-led scientific journal is only as rigorous as its editorial board,
          peer reviewers, producers, and contributors. Explore the departments and individuals
          stewarding THE TRANSCRIPT.
        </p>
      </header>

      {/* Search & Filter Controls */}
      {publishers.length > 0 && (
        <div className="mt-8 grid max-w-6xl gap-4 border-b border-slate3 pb-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <label className="flex items-center gap-2.5 border-b border-slate9 pb-2">
            <Search size={16} className="text-slate5" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, affiliation, or research interest..."
              aria-label="Search publishers"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate5"
            />
          </label>

          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            aria-label="Filter by department"
            className="border border-slate3 bg-paper px-3 py-2 font-mono text-xs uppercase tracking-wider outline-none focus:border-slate9"
          >
            <option value="all">All Departments</option>
            {PUBLISHER_DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            aria-label="Filter by editorial position"
            className="border border-slate3 bg-paper px-3 py-2 font-mono text-xs uppercase tracking-wider outline-none focus:border-slate9"
          >
            <option value="all">All Positions</option>
            {positions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Masthead Sections */}
      <div className="mt-12 max-w-6xl space-y-16">
        {publishers.length === 0 ? (
          <div className="border border-slate3 p-8 md:p-12">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-gold">
              Masthead Directory · Ready for Editorial Team
            </p>
            <h2 className="mt-3 font-serif text-3xl leading-tight">
              No publisher profiles have been published yet.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate7">
              {migrationPending
                ? "Run supabase/step24-publishers.sql in your Supabase SQL Editor, then add editorial leadership, section editors, reviewers, and media producers from the Admin dashboard."
                : "THE TRANSCRIPT does not invent fictional editors or qualifications. Administrators can add and publish verified masthead profiles from the Publishers tab inside /admin."}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/admin"
                className="bg-slate9 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-gold hover:text-night"
              >
                Manage Masthead in Admin →
              </Link>
              <Link
                href="/about"
                className="border border-slate3 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:border-slate9"
              >
                Editorial Charter
              </Link>
            </div>

            {/* Department Structure Overview */}
            <div className="mt-10 grid gap-6 border-t border-slate3 pt-8 sm:grid-cols-2 lg:grid-cols-5">
              {PUBLISHER_DEPARTMENTS.map((d, i) => (
                <div key={d}>
                  <span className="font-mono text-[0.64rem] text-gold">
                    0{i + 1}
                  </span>
                  <h3 className="mt-1 font-serif text-xl">{d}</h3>
                </div>
              ))}
            </div>
          </div>
        ) : grouped.length === 0 ? (
          <div className="border border-slate3 p-10 text-center">
            <p className="font-serif text-2xl">No masthead members match your filter.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDept("all");
                setPositionFilter("all");
              }}
              className="mt-4 border border-slate9 px-4 py-2 font-mono text-xs uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          grouped.map(({ department, index, members }) => (
            <section key={department} aria-label={department}>
              <div className="mb-6 flex items-baseline justify-between border-b border-slate9 pb-3">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-gold">{index}</span>
                  <h2 className="font-serif text-3xl tracking-tight">{department}</h2>
                </div>
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-slate5">
                  {members.length} {members.length === 1 ? "Member" : "Members"}
                </span>
              </div>

              <div className="divide-y divide-slate3 border-b border-slate3">
                {members.map((pub) => {
                  const works = contributionsFor(pub);
                  return (
                    <button
                      key={pub.id}
                      type="button"
                      onClick={() => setSelected(pub)}
                      className="group grid w-full items-center gap-4 py-5 text-left transition-colors hover:bg-slate3/25 md:grid-cols-[56px_1.3fr_1fr_auto]"
                    >
                      {pub.photo_url ? (
                        <img
                          src={pub.photo_url}
                          alt={pub.full_name}
                          className="h-12 w-12 rounded-full border border-slate3 object-cover"
                        />
                      ) : (
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-slate3 bg-slate9 font-mono text-xs text-paper">
                          {initialsOf(pub.full_name)}
                        </span>
                      )}

                      <div>
                        <span className="flex items-center gap-2 font-serif text-2xl leading-tight group-hover:text-gold">
                          {pub.full_name}
                          {pub.is_placeholder && (
                            <span className="border border-slate3 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-slate5">
                              Placeholder
                            </span>
                          )}
                        </span>
                        {pub.affiliation && (
                          <span className="mt-0.5 block text-xs text-slate7">{pub.affiliation}</span>
                        )}
                      </div>

                      <div>
                        <span className="block font-mono text-xs uppercase tracking-[0.12em] text-slate9">
                          {pub.position}
                        </span>
                        {works.length > 0 && (
                          <span className="mt-1 block font-mono text-[0.66rem] text-slate5">
                            {works.length} published {works.length === 1 ? "contribution" : "contributions"}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-slate5 group-hover:text-slate9">
                        Profile <ArrowUpRight size={14} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          ))
        )}
      </div>

      {/* Expandable Individual Publisher Profile Drawer */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Profile of ${selected.full_name}`}
          className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="h-full w-full max-w-xl overflow-y-auto border-l border-slate3 bg-paper p-7 text-slate9 shadow-2xl md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate3 pb-4">
              <span className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-gold">
                {selected.department}
              </span>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close profile"
                className="p-1.5 text-slate7 hover:text-slate9"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-7 flex items-center gap-5">
              {selected.photo_url ? (
                <img
                  src={selected.photo_url}
                  alt={selected.full_name}
                  className="h-20 w-20 rounded-full border border-slate3 object-cover"
                />
              ) : (
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-slate9 font-mono text-lg text-paper">
                  {initialsOf(selected.full_name)}
                </span>
              )}
              <div>
                <h2 className="font-serif text-3xl leading-tight md:text-4xl">{selected.full_name}</h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-slate7">
                  {selected.position}
                </p>
              </div>
            </div>

            <dl className="mt-7 grid gap-4 border-y border-slate3 py-5 text-sm sm:grid-cols-2">
              {selected.affiliation && (
                <div>
                  <dt className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-slate5">
                    Affiliation
                  </dt>
                  <dd className="mt-1">{selected.affiliation}</dd>
                </div>
              )}
              {selected.academic_background && (
                <div>
                  <dt className="font-mono text-[0.64rem] uppercase tracking-[0.16em] text-slate5">
                    Academic Background
                  </dt>
                  <dd className="mt-1">{selected.academic_background}</dd>
                </div>
              )}
            </dl>

            {selected.bio && (
              <div className="mt-6">
                <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-slate5">
                  Biography
                </h3>
                <p className="mt-2 leading-relaxed text-slate7">{selected.bio}</p>
              </div>
            )}

            {selected.scientific_interests.length > 0 && (
              <div className="mt-6">
                <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-slate5">
                  Scientific Interests
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.scientific_interests.map((item) => (
                    <span key={item} className="border border-slate3 px-2.5 py-1 font-mono text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {selected.expertise.length > 0 && (
              <div className="mt-6">
                <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-slate5">
                  Areas of Expertise
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selected.expertise.map((item) => (
                    <span key={item} className="bg-slate3/40 px-2.5 py-1 font-mono text-xs">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* External & Author Profile Links */}
            <div className="mt-7 flex flex-wrap gap-3">
              {selected.profile_id && (
                <Link
                  href={`/u/${selected.profiles?.username ?? selected.profile_id}`}
                  className="bg-slate9 px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper hover:bg-gold hover:text-night"
                >
                  View Author Page ↗
                </Link>
              )}
              {selected.orcid_url && (
                <a
                  href={selected.orcid_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-slate3 px-3.5 py-2 font-mono text-xs uppercase tracking-wider hover:border-slate9"
                >
                  ORCID ↗
                </a>
              )}
              {selected.linkedin_url && (
                <a
                  href={selected.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-slate3 px-3.5 py-2 font-mono text-xs uppercase tracking-wider hover:border-slate9"
                >
                  LinkedIn ↗
                </a>
              )}
              {selected.website_url && (
                <a
                  href={selected.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-slate3 px-3.5 py-2 font-mono text-xs uppercase tracking-wider hover:border-slate9"
                >
                  Website ↗
                </a>
              )}
            </div>

            {/* Automatically Linked Published Contributions */}
            {contributionsFor(selected).length > 0 && (
              <div className="mt-8 border-t border-slate3 pt-6">
                <h3 className="font-mono text-[0.66rem] uppercase tracking-[0.16em] text-slate5">
                  Published Contributions ({contributionsFor(selected).length})
                </h3>
                <ul className="mt-4 space-y-3">
                  {contributionsFor(selected).map((c) => {
                    const isAudio = c.post_type === "audio";
                    return (
                      <li key={c.id} className="border-b border-slate3 pb-3">
                        <Link
                          href={isAudio ? `/podcast?ep=${c.id}` : `/articles/${c.id}`}
                          className="group flex items-start justify-between gap-3"
                        >
                          <div>
                            <span className="inline-flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-wider text-gold">
                              {isAudio ? <Mic size={11} /> : <BookOpen size={11} />}
                              {c.post_type} · {c.category}
                            </span>
                            <span className="mt-0.5 block font-serif text-xl leading-tight group-hover:underline">
                              {c.title}
                            </span>
                          </div>
                          <ArrowUpRight size={15} className="mt-1 shrink-0 text-slate5" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

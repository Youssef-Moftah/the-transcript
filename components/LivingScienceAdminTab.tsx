"use client";

import { useState, useTransition } from "react";
import { saveSetting } from "@/app/actions/posts";
import { SPECIMENS } from "@/lib/specimens";

export default function LivingScienceAdminTab({
  initial,
}: {
  initial: Record<string, string>;
}) {
  const [featuredId, setFeaturedId] = useState(initial.featured_id ?? "dna");
  const [rotationMode, setRotationMode] = useState(initial.rotation_mode ?? "manual");
  const [tagline, setTagline] = useState(
    initial.tagline ?? "Explore the Structures That Make Life Possible."
  );
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    start(async () => {
      const r = await saveSetting("living_science", {
        featured_id: featuredId,
        rotation_mode: rotationMode,
        tagline,
      });
      setMsg(r.error ?? "Living Science featured specimen settings saved.");
    });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="font-serif text-3xl">The Living Science Experience</h2>
        <p className="mt-1 text-sm text-slate7">
          Control which 3D biological specimen appears by default in the homepage hero and whether
          it rotates automatically on a curated daily schedule.
        </p>
      </div>

      {msg && (
        <p role="status" className="border border-slate3 px-4 py-2.5 font-mono text-xs">
          {msg}
        </p>
      )}

      <form onSubmit={handleSave} className="space-y-5 border border-slate9 p-6">
        <label className="grid gap-1.5">
          <span className="font-mono text-xs uppercase tracking-wider text-slate5">
            Featured Biological Specimen
          </span>
          <select
            value={featuredId}
            onChange={(e) => setFeaturedId(e.target.value)}
            className="border border-slate3 bg-transparent px-3 py-2 text-sm outline-none focus:border-slate9"
          >
            {SPECIMENS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.number} — {s.name} ({s.category})
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="font-mono text-xs uppercase tracking-wider text-slate5">
            Editorial Rotation Mode
          </span>
          <select
            value={rotationMode}
            onChange={(e) => setRotationMode(e.target.value)}
            className="border border-slate3 bg-transparent px-3 py-2 text-sm outline-none focus:border-slate9"
          >
            <option value="manual">Manual Editorial Selection (Fixed Specimen)</option>
            <option value="daily">Curated Daily Rotation (Cycles through all 8 specimens)</option>
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="font-mono text-xs uppercase tracking-wider text-slate5">
            Homepage Specimen Caption / Tagline
          </span>
          <input
            type="text"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="border border-slate3 bg-transparent px-3 py-2 text-sm outline-none focus:border-slate9"
          />
        </label>

        <button
          type="submit"
          disabled={pending}
          className="bg-slate9 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:bg-gold hover:text-night disabled:opacity-50"
        >
          {pending ? "Saving..." : "Save Living Science Settings"}
        </button>
      </form>
    </div>
  );
}

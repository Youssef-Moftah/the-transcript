"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import {
  deletePublisher,
  reorderPublisher,
  savePublisher,
  togglePublisherPublished,
} from "@/app/actions/publishers";
import { PUBLISHER_DEPARTMENTS, type Profile, type Publisher } from "@/lib/types";

const fieldCls = "w-full border border-slate3 bg-transparent px-3 py-2 text-sm outline-none focus:border-slate9";

export default function PublishersAdminTab({
  publishers,
  users,
  migrationPending,
}: {
  publishers: Publisher[];
  users: Profile[];
  migrationPending?: boolean;
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<Publisher | null>(null);
  const [creating, setCreating] = useState(false);
  const [msg, setMsg] = useState("");
  const [pending, start] = useTransition();

  if (migrationPending) {
    return (
      <div className="max-w-2xl border border-slate3 p-6">
        <h2 className="font-serif text-2xl">Publishers table not initialized yet</h2>
        <p className="mt-2 text-sm text-slate7">
          Run <code>supabase/step24-publishers.sql</code> in your Supabase SQL Editor to enable
          database-backed publisher management, masthead ordering, and profile linking.
        </p>
      </div>
    );
  }

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    start(async () => {
      const r = await savePublisher(fd);
      if (r.error) {
        setMsg(r.error);
        return;
      }
      setMsg(editing ? "Publisher profile updated." : "Publisher added to masthead.");
      setEditing(null);
      setCreating(false);
      router.refresh();
    });
  };

  const handleToggle = (p: Publisher) => {
    start(async () => {
      const r = await togglePublisherPublished(p.id, !p.is_published);
      setMsg(r.error ?? (p.is_published ? "Profile unpublished." : "Profile published."));
      router.refresh();
    });
  };

  const handleReorder = (p: Publisher, delta: number) => {
    start(async () => {
      const r = await reorderPublisher(p.id, (p.display_order ?? 0) + delta);
      if (r.error) setMsg(r.error);
      router.refresh();
    });
  };

  const handleDelete = (p: Publisher) => {
    if (!confirm(`Remove ${p.full_name} from the publishers directory?`)) return;
    start(async () => {
      const r = await deletePublisher(p.id);
      setMsg(r.error ?? "Publisher removed.");
      router.refresh();
    });
  };

  const activeForm = creating || editing;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl">Editorial Masthead &amp; Publishers</h2>
          <p className="mt-1 text-sm text-slate7">
            Changes automatically update the public <code>/publishers</code> page.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setCreating((v) => !v);
            setMsg("");
          }}
          className="inline-flex items-center gap-2 bg-slate9 px-4 py-2 font-mono text-xs uppercase tracking-wider text-paper hover:bg-gold hover:text-night"
        >
          <Plus size={15} /> {creating ? "Close Form" : "Add Publisher"}
        </button>
      </div>

      {msg && (
        <p role="status" className="border border-slate3 px-4 py-2.5 font-mono text-xs text-slate9">
          {msg}
        </p>
      )}

      {activeForm && (
        <form
          onSubmit={handleSave}
          className="grid gap-4 border border-slate9 p-6 md:grid-cols-2"
        >
          {editing && <input type="hidden" name="id" value={editing.id} />}
          <div className="md:col-span-2">
            <h3 className="font-serif text-2xl">
              {editing ? `Edit ${editing.full_name}` : "New Publisher Profile"}
            </h3>
          </div>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Full Name *</span>
            <input name="full_name" required defaultValue={editing?.full_name ?? ""} className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Editorial Position *</span>
            <input
              name="position"
              required
              placeholder="e.g., Editor-in-Chief, Section Editor, Podcast Host"
              defaultValue={editing?.position ?? ""}
              className={fieldCls}
            />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Department *</span>
            <select name="department" defaultValue={editing?.department ?? PUBLISHER_DEPARTMENTS[0]} className={fieldCls}>
              {PUBLISHER_DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Link User Account (for articles/podcasts)</span>
            <select name="profile_id" defaultValue={editing?.profile_id ?? ""} className={fieldCls}>
              <option value="">— Not linked to a user account —</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.full_name ?? u.username ?? u.id} ({u.role})
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Affiliation</span>
            <input name="affiliation" defaultValue={editing?.affiliation ?? ""} placeholder="University / Lab" className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Academic Background</span>
            <input name="academic_background" defaultValue={editing?.academic_background ?? ""} placeholder="e.g., B.Sc. Biotechnology" className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Photo URL</span>
            <input name="photo_url" type="url" defaultValue={editing?.photo_url ?? ""} placeholder="https://..." className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Display Order</span>
            <input name="display_order" type="number" defaultValue={editing?.display_order ?? 0} className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Scientific Interests (comma-separated)</span>
            <input name="scientific_interests" defaultValue={(editing?.scientific_interests ?? []).join(", ")} className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Areas of Expertise (comma-separated)</span>
            <input name="expertise" defaultValue={(editing?.expertise ?? []).join(", ")} className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">LinkedIn URL</span>
            <input name="linkedin_url" type="url" defaultValue={editing?.linkedin_url ?? ""} className={fieldCls} />
          </label>

          <label className="grid gap-1">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">ORCID URL</span>
            <input name="orcid_url" type="url" defaultValue={editing?.orcid_url ?? ""} className={fieldCls} />
          </label>

          <label className="grid gap-1 md:col-span-2">
            <span className="font-mono text-[0.66rem] uppercase tracking-wider text-slate5">Biography</span>
            <textarea name="bio" rows={3} defaultValue={editing?.bio ?? ""} className={fieldCls} />
          </label>

          <div className="flex flex-wrap items-center gap-6 md:col-span-2">
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_published" defaultChecked={editing ? editing.is_published : true} />
              Published on /publishers
            </label>
            <label className="inline-flex items-center gap-2 text-sm">
              <input type="checkbox" name="is_placeholder" defaultChecked={editing?.is_placeholder ?? false} />
              Mark as placeholder profile
            </label>
          </div>

          <div className="flex gap-3 md:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className="bg-slate9 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-paper hover:bg-gold hover:text-night disabled:opacity-50"
            >
              {pending ? "Saving..." : editing ? "Save Changes" : "Create Publisher"}
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="border border-slate3 px-4 py-2.5 font-mono text-xs uppercase tracking-wider"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Existing Publishers Table */}
      {publishers.length === 0 ? (
        <p className="text-sm text-slate7">No publishers added yet. Click &ldquo;Add Publisher&rdquo; above.</p>
      ) : (
        <div className="divide-y divide-slate3 border-y border-slate3">
          {publishers.map((p) => (
            <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="font-serif text-xl">{p.full_name}</strong>
                  <span className="font-mono text-[0.66rem] uppercase tracking-wider text-gold">
                    {p.department}
                  </span>
                  {!p.is_published && (
                    <span className="border border-slate3 px-1.5 py-0.5 font-mono text-[0.6rem] uppercase text-slate5">
                      Hidden
                    </span>
                  )}
                  {p.is_placeholder && (
                    <span className="border border-warn px-1.5 py-0.5 font-mono text-[0.6rem] uppercase text-warn">
                      Placeholder
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate7">
                  {p.position}
                  {p.affiliation ? ` · ${p.affiliation}` : ""} · Order: {p.display_order}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleReorder(p, -1)}
                  title="Move up"
                  className="border border-slate3 p-1.5 hover:border-slate9"
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleReorder(p, 1)}
                  title="Move down"
                  className="border border-slate3 p-1.5 hover:border-slate9"
                >
                  <ArrowDown size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(p)}
                  title={p.is_published ? "Unpublish" : "Publish"}
                  className="border border-slate3 p-1.5 hover:border-slate9"
                >
                  {p.is_published ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setEditing(p);
                  }}
                  className="border border-slate3 px-3 py-1 font-mono text-xs uppercase hover:border-slate9"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p)}
                  title="Delete publisher"
                  className="border border-danger/40 p-1.5 text-danger hover:border-danger"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import { getProfile } from "@/lib/supabase/server";
import { PUBLISHER_DEPARTMENTS, type PublisherDepartment } from "@/lib/types";

function parseList(raw: FormDataEntryValue | null): string[] {
  return String(raw ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 12);
}

function cleanUrl(raw: FormDataEntryValue | null): string | null {
  const v = String(raw ?? "").trim();
  if (!v) return null;
  return /^https?:\/\//i.test(v) ? v : null;
}

export async function savePublisher(formData: FormData): Promise<{ error?: string }> {
  const { supabase, profile } = await getProfile();
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    return { error: "Only editors and administrators can manage publishers." };
  }

  const id = String(formData.get("id") ?? "").trim();
  const full_name = String(formData.get("full_name") ?? "").trim();
  const position = String(formData.get("position") ?? "").trim();
  const department = String(formData.get("department") ?? "") as PublisherDepartment;

  if (!full_name || !position) {
    return { error: "Full name and editorial position are required." };
  }
  if (!PUBLISHER_DEPARTMENTS.includes(department)) {
    return { error: "Invalid department selected." };
  }

  const profileIdRaw = String(formData.get("profile_id") ?? "").trim();
  const payload = {
    full_name,
    position,
    department,
    profile_id: profileIdRaw || null,
    academic_background: String(formData.get("academic_background") ?? "").trim() || null,
    affiliation: String(formData.get("affiliation") ?? "").trim() || null,
    scientific_interests: parseList(formData.get("scientific_interests")),
    expertise: parseList(formData.get("expertise")),
    bio: String(formData.get("bio") ?? "").trim() || null,
    photo_url: cleanUrl(formData.get("photo_url")),
    linkedin_url: cleanUrl(formData.get("linkedin_url")),
    orcid_url: cleanUrl(formData.get("orcid_url")),
    website_url: cleanUrl(formData.get("website_url")),
    is_published: formData.get("is_published") === "true" || formData.get("is_published") === "on",
    is_placeholder: formData.get("is_placeholder") === "true" || formData.get("is_placeholder") === "on",
    display_order: Number(formData.get("display_order") ?? 0) || 0,
    updated_at: new Date().toISOString(),
  };

  const res = id
    ? await supabase.from("publishers").update(payload).eq("id", id)
    : await supabase.from("publishers").insert(payload);

  if (res.error) return { error: res.error.message };
  revalidatePath("/publishers");
  revalidatePath("/admin");
  return {};
}

export async function togglePublisherPublished(
  id: string,
  is_published: boolean
): Promise<{ error?: string }> {
  const { supabase, profile } = await getProfile();
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    return { error: "Unauthorized." };
  }
  const { error } = await supabase
    .from("publishers")
    .update({ is_published, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/publishers");
  revalidatePath("/admin");
  return {};
}

export async function reorderPublisher(
  id: string,
  display_order: number
): Promise<{ error?: string }> {
  const { supabase, profile } = await getProfile();
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    return { error: "Unauthorized." };
  }
  const { error } = await supabase
    .from("publishers")
    .update({ display_order, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/publishers");
  revalidatePath("/admin");
  return {};
}

export async function deletePublisher(id: string): Promise<{ error?: string }> {
  const { supabase, profile } = await getProfile();
  if (!profile || !["admin", "editor"].includes(profile.role)) {
    return { error: "Unauthorized." };
  }
  const { error } = await supabase.from("publishers").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/publishers");
  revalidatePath("/admin");
  return {};
}

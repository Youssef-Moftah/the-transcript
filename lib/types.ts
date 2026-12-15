export type Role = "student" | "editor" | "admin";
export type PostType = "article" | "idea" | "dataset" | "protocol" | "audio";
export type Status = "draft" | "pending" | "published";
export interface Profile {
  id: string;
  username?: string;
  full_name: string | null;
  role: Role;
  trusted?: boolean | null;
  created_at?: string;
  avatar_url?: string | null;
  headline?: string | null;
  bio?: string | null;
  website?: string | null;
  suspended_until?: string | null;
  suspension_reason?: string | null;
}
export interface Post {
  id: string;
  author_id: string;
  title: string;
  post_type: PostType;
  category: string;
  content: string;
  metadata: Record<string, unknown>;
  status: Status;
  created_at: string;
  tags?: string[] | null;
  review_note?: string | null;
  profiles?: { username?: string; full_name: string | null; avatar_url?: string | null } | null;
}

export const PUBLISHER_DEPARTMENTS = [
  "Editorial Leadership",
  "Editorial Board",
  "Scientific Review",
  "Publication and Media",
  "Technology",
] as const;

export type PublisherDepartment = (typeof PUBLISHER_DEPARTMENTS)[number];

export interface Publisher {
  id: string;
  profile_id: string | null;
  full_name: string;
  position: string;
  department: PublisherDepartment;
  academic_background: string | null;
  affiliation: string | null;
  scientific_interests: string[];
  expertise: string[];
  bio: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
  orcid_url: string | null;
  website_url: string | null;
  is_published: boolean;
  is_placeholder: boolean;
  display_order: number;
  created_at?: string;
  updated_at?: string;
  profiles?: { username?: string; full_name: string | null; avatar_url?: string | null } | null;
}

export const CATEGORIES = ["CRISPR", "Genetics", "Synthetic Bio", "Proteomics", "Bioinformatics"] as const;

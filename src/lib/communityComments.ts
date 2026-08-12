import { supabase } from "@/integrations/supabase/client";

export type CommunityCommentItem = {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  is_admin_reply: boolean;
  created_at: string;
  profiles?: {
    full_name: string | null;
    email: string | null;
  } | null;
};

const LOCAL_STORAGE_KEY = "teman_community_comments";

function getLocalComments(): CommunityCommentItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalComments(comments: CommunityCommentItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(comments));
  } catch {
    // ignore
  }
}

/**
 * Fetch all community comments directly from Supabase (with localStorage fallback).
 */
export async function fetchCommunityComments(): Promise<CommunityCommentItem[]> {
  try {
    const { data, error } = await supabase
      .from("community_comments")
      .select("*")
      .order("created_at", { ascending: true });

    if (!error && data) {
      const fetched: CommunityCommentItem[] = data.map((c) => ({
        id: c.id,
        post_id: c.post_id,
        user_id: c.user_id,
        content: c.content,
        is_admin_reply: c.is_admin_reply ?? false,
        created_at: c.created_at,
      }));

      // Merge local fallback comments that might not be in Supabase yet
      const local = getLocalComments();
      const fetchedIds = new Set(fetched.map((f) => f.id));
      const newLocal = local.filter((l) => !fetchedIds.has(l.id));
      const combined = [...fetched, ...newLocal].sort(
        (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      );

      saveLocalComments(combined);
      return combined;
    }
  } catch {
    // fallback below
  }

  return getLocalComments();
}

/**
 * Send a community comment or admin reply directly to Supabase (with localStorage fallback).
 */
export async function sendCommunityComment(
  postId: string,
  userId: string,
  content: string,
  isAdminReply: boolean
): Promise<{ success: boolean; error?: string }> {
  const newComment: CommunityCommentItem = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `cmt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    post_id: postId,
    user_id: userId,
    content: content,
    is_admin_reply: isAdminReply,
    created_at: new Date().toISOString(),
    profiles: isAdminReply
      ? { full_name: "Tim Teman Move On (Admin)", email: "admin@temanmoveon.id" }
      : null,
  };

  const local = getLocalComments();
  saveLocalComments([...local, newComment]);

  try {
    const { error } = await supabase.from("community_comments").insert({
      id: newComment.id,
      post_id: postId,
      user_id: userId,
      content: content,
      is_admin_reply: isAdminReply,
    });

    if (error) {
      console.warn("Supabase community_comments insert warning, saved locally:", error.message);
    }
  } catch (err: any) {
    console.warn("Supabase comment insert exception, saved locally:", err?.message);
  }

  return { success: true };
}

/**
 * Delete a comment by ID from community_comments table or localStorage.
 */
export async function deleteCommunityComment(commentId: string): Promise<boolean> {
  const local = getLocalComments();
  saveLocalComments(local.filter((c) => c.id !== commentId));

  try {
    const { error } = await supabase.from("community_comments").delete().eq("id", commentId);
    if (error) {
      console.warn("Supabase community_comments delete warning:", error.message);
    }
  } catch {
    // ignore
  }

  return true;
}


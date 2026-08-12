import { supabase } from "@/integrations/supabase/client";

export type CommunityPostItem = {
  id: string;
  user_id: string;
  content: string;
  is_anonymous: boolean;
  created_at: string;
};

const LOCAL_STORAGE_KEY = "teman_community_posts";

function getLocalPosts(): CommunityPostItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalPosts(posts: CommunityPostItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore
  }
}

/**
 * Fetch all community posts directly from Supabase (with fallback to localStorage).
 */
export async function fetchCommunityPosts(): Promise<CommunityPostItem[]> {
  try {
    const { data, error } = await supabase
      .from("community_posts")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (!error && data) {
      const fetched: CommunityPostItem[] = data.map((p) => ({
        id: p.id,
        user_id: p.user_id,
        content: p.content,
        is_anonymous: p.is_anonymous ?? true,
        created_at: p.created_at,
      }));

      // Merge local fallback posts that might not be in Supabase yet
      const local = getLocalPosts();
      const fetchedIds = new Set(fetched.map((f) => f.id));
      const newLocal = local.filter((l) => !fetchedIds.has(l.id));
      const combined = [...newLocal, ...fetched].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      saveLocalPosts(combined);
      return combined;
    }
  } catch {
    // proceed to fallback
  }

  return getLocalPosts();
}

/**
 * Send a new community post directly to Supabase (with fallback to localStorage).
 */
export async function sendCommunityPost(
  userId: string,
  content: string,
  isAnonymous: boolean = true
): Promise<{ success: boolean; error?: string }> {
  const newPost: CommunityPostItem = {
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `post-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    user_id: userId,
    content: content,
    is_anonymous: isAnonymous,
    created_at: new Date().toISOString(),
  };

  // Save to local storage first for instant feedback
  const local = getLocalPosts();
  saveLocalPosts([newPost, ...local]);

  try {
    const { error } = await supabase.from("community_posts").insert({
      id: newPost.id,
      user_id: userId,
      content: content,
      is_anonymous: isAnonymous,
    });

    if (error) {
      console.warn("Supabase community_posts insert warning, saved locally:", error.message);
    }
  } catch (err: any) {
    console.warn("Supabase post insert exception, saved locally:", err?.message);
  }

  return { success: true };
}


import { supabase } from "@/integrations/supabase/client";

export type CommunityLikeInfo = {
  count: number;
  userLiked: boolean;
};

export type CommunityLikesMap = Record<string, CommunityLikeInfo>;

type LocalLikeRow = {
  post_id: string;
  user_id: string;
};

const LOCAL_STORAGE_KEY = "teman_community_likes";

function getLocalLikes(): LocalLikeRow[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalLikes(likes: LocalLikeRow[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(likes));
  } catch {
    // ignore
  }
}

/**
 * Fetch all likes count and user liked status for community posts (with fallback).
 */
export async function fetchCommunityLikes(currentUserId?: string): Promise<CommunityLikesMap> {
  const result: CommunityLikesMap = {};

  try {
    const { data, error } = await supabase
      .from("community_likes")
      .select("post_id, user_id");

    if (!error && data) {
      for (const row of data) {
        if (!result[row.post_id]) {
          result[row.post_id] = { count: 0, userLiked: false };
        }
        result[row.post_id].count += 1;
        if (currentUserId && row.user_id === currentUserId) {
          result[row.post_id].userLiked = true;
        }
      }
      return result;
    }
  } catch {
    // fallback below
  }

  // Fallback to localStorage
  const local = getLocalLikes();
  for (const row of local) {
    if (!result[row.post_id]) {
      result[row.post_id] = { count: 0, userLiked: false };
    }
    result[row.post_id].count += 1;
    if (currentUserId && row.user_id === currentUserId) {
      result[row.post_id].userLiked = true;
    }
  }

  return result;
}

/**
 * Toggle like/hug status for a community post (with fallback).
 */
export async function toggleCommunityLike(
  postId: string,
  userId: string,
  userLiked: boolean
): Promise<{ success: boolean; isLiked: boolean; error?: string }> {
  // Update local storage first for immediate feedback
  const local = getLocalLikes();
  if (userLiked) {
    saveLocalLikes(local.filter((l) => !(l.post_id === postId && l.user_id === userId)));
  } else {
    if (!local.some((l) => l.post_id === postId && l.user_id === userId)) {
      saveLocalLikes([...local, { post_id: postId, user_id: userId }]);
    }
  }

  try {
    if (userLiked) {
      // Remove like in Supabase
      const { error } = await supabase
        .from("community_likes")
        .delete()
        .eq("post_id", postId)
        .eq("user_id", userId);

      if (error) {
        console.warn("community_likes delete warning:", error.message);
      }
      return { success: true, isLiked: false };
    } else {
      // Add like in Supabase
      const { error } = await supabase
        .from("community_likes")
        .insert({ post_id: postId, user_id: userId });

      if (error) {
        console.warn("community_likes insert warning:", error.message);
      }
      return { success: true, isLiked: true };
    }
  } catch (err: any) {
    console.warn("toggleCommunityLike exception, fallback active:", err?.message);
    return { success: true, isLiked: !userLiked };
  }
}


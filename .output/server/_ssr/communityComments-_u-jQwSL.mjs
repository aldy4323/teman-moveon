import { t as supabase } from "./client-Cjg9o7nC.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/communityComments-_u-jQwSL.js
var LOCAL_STORAGE_KEY = "teman_community_comments";
function getLocalComments() {
	if (typeof window === "undefined") return [];
	try {
		const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}
function saveLocalComments(comments) {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(comments));
	} catch {}
}
/**
* Fetch all community comments directly from Supabase (with localStorage fallback).
*/
async function fetchCommunityComments() {
	try {
		const { data, error } = await supabase.from("community_comments").select("*").order("created_at", { ascending: true });
		if (!error && data) {
			const fetched = data.map((c) => ({
				id: c.id,
				post_id: c.post_id,
				user_id: c.user_id,
				content: c.content,
				is_admin_reply: c.is_admin_reply ?? false,
				created_at: c.created_at
			}));
			const local = getLocalComments();
			const fetchedIds = new Set(fetched.map((f) => f.id));
			const newLocal = local.filter((l) => !fetchedIds.has(l.id));
			const combined = [...fetched, ...newLocal].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
			saveLocalComments(combined);
			return combined;
		}
	} catch {}
	return getLocalComments();
}
/**
* Send a community comment or admin reply directly to Supabase (with localStorage fallback).
*/
async function sendCommunityComment(postId, userId, content, isAdminReply) {
	const newComment = {
		id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `cmt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
		post_id: postId,
		user_id: userId,
		content,
		is_admin_reply: isAdminReply,
		created_at: (/* @__PURE__ */ new Date()).toISOString(),
		profiles: isAdminReply ? {
			full_name: "Tim Teman Move On (Admin)",
			email: "admin@temanmoveon.id"
		} : null
	};
	saveLocalComments([...getLocalComments(), newComment]);
	try {
		const { error } = await supabase.from("community_comments").insert({
			id: newComment.id,
			post_id: postId,
			user_id: userId,
			content,
			is_admin_reply: isAdminReply
		});
		if (error) console.warn("Supabase community_comments insert warning, saved locally:", error.message);
	} catch (err) {
		console.warn("Supabase comment insert exception, saved locally:", err?.message);
	}
	return { success: true };
}
/**
* Delete a comment by ID from community_comments table or localStorage.
*/
async function deleteCommunityComment(commentId) {
	saveLocalComments(getLocalComments().filter((c) => c.id !== commentId));
	try {
		const { error } = await supabase.from("community_comments").delete().eq("id", commentId);
		if (error) console.warn("Supabase community_comments delete warning:", error.message);
	} catch {}
	return true;
}
//#endregion
export { fetchCommunityComments as n, sendCommunityComment as r, deleteCommunityComment as t };

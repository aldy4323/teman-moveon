-- =========================================================================
-- MIGRATION: CREATE & PERMIT COMMUNITY POSTS, COMMENTS, AND LIKES
-- Project: Teman Move On
-- Description:
--   Creates community_posts, community_comments, and community_likes tables
--   and configures RLS policies so ALL authenticated users can post,
--   comment, discuss, and like.
-- =========================================================================

-- 1. Create community_posts table if not exists
CREATE TABLE IF NOT EXISTS public.community_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Create community_comments table if not exists
CREATE TABLE IF NOT EXISTS public.community_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_admin_reply BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Create community_likes table if not exists
CREATE TABLE IF NOT EXISTS public.community_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.community_posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT community_likes_post_user_unique UNIQUE (post_id, user_id)
);

-- 4. Grants for authenticated users & service role
GRANT SELECT, INSERT, UPDATE, DELETE ON public.community_posts TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.community_comments TO authenticated;
GRANT SELECT, INSERT, DELETE ON public.community_likes TO authenticated;

GRANT ALL ON public.community_posts TO service_role;
GRANT ALL ON public.community_comments TO service_role;
GRANT ALL ON public.community_likes TO service_role;

-- 5. Enable Row Level Security (RLS)
ALTER TABLE public.community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.community_likes ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies for community_posts
DROP POLICY IF EXISTS "posts_read_members" ON public.community_posts;
CREATE POLICY "posts_read_members" ON public.community_posts FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "posts_insert_all_users" ON public.community_posts;
CREATE POLICY "posts_insert_all_users" ON public.community_posts FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "posts_delete_own_or_admin" ON public.community_posts;
CREATE POLICY "posts_delete_own_or_admin" ON public.community_posts FOR DELETE TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- 7. RLS Policies for community_comments
DROP POLICY IF EXISTS "comments_read_members" ON public.community_comments;
CREATE POLICY "comments_read_members" ON public.community_comments FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "comments_insert_all_users" ON public.community_comments;
CREATE POLICY "comments_insert_all_users" ON public.community_comments FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "comments_delete_own_or_admin" ON public.community_comments;
CREATE POLICY "comments_delete_own_or_admin" ON public.community_comments FOR DELETE TO authenticated USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'));

-- 8. RLS Policies for community_likes
DROP POLICY IF EXISTS "likes_read_all" ON public.community_likes;
CREATE POLICY "likes_read_all" ON public.community_likes FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "likes_insert_own" ON public.community_likes;
CREATE POLICY "likes_insert_own" ON public.community_likes FOR INSERT TO authenticated WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "likes_delete_own" ON public.community_likes;
CREATE POLICY "likes_delete_own" ON public.community_likes FOR DELETE TO authenticated USING (user_id = auth.uid());

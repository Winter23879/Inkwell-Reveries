import { supabase } from './supabase';

export async function fetchSalonFeed(userId = null) {
  const { data: posts, error } = await supabase
    .from('salon_posts')
    .select('id, user_id, author_name, kind, title, body, image_url, status, likes_count, comments_count, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(60);

  if (error) throw error;

  let likedIds = new Set();
  if (userId && posts && posts.length > 0) {
    const { data: likes } = await supabase
      .from('salon_post_likes')
      .select('post_id')
      .eq('user_id', userId);
    if (likes) {
      likedIds = new Set(likes.map((l) => l.post_id));
    }
  }

  return (posts || []).map((p) => ({
    ...p,
    likedByMe: likedIds.has(p.id),
  }));
}

export async function fetchSalonPreviewPosts(limit = 3) {
  const { data, error } = await supabase
    .from('salon_posts')
    .select('id, author_name, kind, title, body, image_url, likes_count, comments_count, created_at')
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error || !data) return [];
  return data;
}

export async function fetchMyWriterStatus(userId) {
  if (!userId) return null;
  const { data, error } = await supabase
    .from('salon_writer_requests')
    .select('user_id, pen_name, bio, status, created_at, reviewed_at')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) return null;
  return data || null;
}

export async function submitWriterRequest({ userId, penName, bio }) {
  const cleanName = String(penName || '').trim();
  const cleanBio = String(bio || '').trim();
  if (!cleanName) throw new Error('Please enter a pen name.');

  const { data, error } = await supabase
    .from('salon_writer_requests')
    .upsert(
      {
        user_id: userId,
        pen_name: cleanName,
        bio: cleanBio,
        status: 'pending',
        reviewed_at: null,
      },
      { onConflict: 'user_id' }
    )
    .select('user_id, pen_name, bio, status, created_at, reviewed_at')
    .single();

  if (error) throw error;
  return data;
}

export async function uploadSalonImage(userId, file) {
  if (!file) return '';
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image must be under 5 MB.');
  }
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';
  const safeBase = file.name
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .slice(0, 32);
  const path = `${userId}/${Date.now()}-${safeBase || 'image'}.${ext}`;

  const { error } = await supabase.storage
    .from('salon-images')
    .upload(path, file, { cacheControl: '3600', upsert: false });

  if (error) throw error;

  const { data } = supabase.storage.from('salon-images').getPublicUrl(path);
  return data?.publicUrl || '';
}

export async function createSalonPost({ userId, authorName, kind, title, body, imageUrl = '' }) {
  const cleanTitle = String(title || '').trim();
  const cleanBody = String(body || '').trim();
  if (!cleanTitle) throw new Error('Please add a title for your piece.');
  if (!cleanBody && !imageUrl) {
    throw new Error('Please add your poem/text or attach an image.');
  }

  const { data, error } = await supabase
    .from('salon_posts')
    .insert({
      user_id: userId,
      author_name: String(authorName || 'Writer').trim(),
      kind: kind || 'poem',
      title: cleanTitle,
      body: cleanBody,
      image_url: imageUrl || '',
      status: 'published',
    })
    .select('id, user_id, author_name, kind, title, body, image_url, status, likes_count, comments_count, created_at')
    .single();

  if (error) throw error;
  return { ...data, likedByMe: false };
}

export async function deleteSalonPost(postId) {
  const { error } = await supabase.from('salon_posts').delete().eq('id', postId);
  if (error) throw error;
}

export async function toggleSalonPostLike(postId, userId, currentlyLiked) {
  if (currentlyLiked) {
    const { error } = await supabase
      .from('salon_post_likes')
      .delete()
      .eq('post_id', postId)
      .eq('user_id', userId);
    if (error) throw error;
    return false;
  }
  const { error } = await supabase
    .from('salon_post_likes')
    .insert({ post_id: postId, user_id: userId });
  if (error) throw error;
  return true;
}

export async function fetchSalonComments(postId) {
  const { data, error } = await supabase
    .from('salon_post_comments')
    .select('id, post_id, user_id, author_name, body, created_at')
    .eq('post_id', postId)
    .order('created_at', { ascending: true });

  if (error) throw error;
  return data || [];
}

export async function addSalonComment({ postId, userId, authorName, body }) {
  const cleanBody = String(body || '').trim();
  if (!cleanBody) throw new Error('Please write a note before posting.');
  const { data, error } = await supabase
    .from('salon_post_comments')
    .insert({
      post_id: postId,
      user_id: userId,
      author_name: String(authorName || 'Reader').trim(),
      body: cleanBody,
    })
    .select('id, post_id, user_id, author_name, body, created_at')
    .single();

  if (error) throw error;
  return data;
}

export async function deleteSalonComment(commentId) {
  const { error } = await supabase.from('salon_post_comments').delete().eq('id', commentId);
  if (error) throw error;
}

// Admin moderation helpers
export async function fetchAllWriterRequests() {
  const { data, error } = await supabase
    .from('salon_writer_requests')
    .select('user_id, pen_name, bio, status, created_at, reviewed_at')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function reviewWriterRequest(userId, status) {
  const { data, error } = await supabase
    .from('salon_writer_requests')
    .update({ status, reviewed_at: new Date().toISOString() })
    .eq('user_id', userId)
    .select('user_id, pen_name, bio, status, created_at, reviewed_at')
    .single();

  if (error) throw error;
  return data;
}

import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Feather,
  Heart,
  ImagePlus,
  MessageSquare,
  Moon,
  Send,
  Share2,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { copyTextToClipboard } from '../lib/share';
import { pluralize } from '../lib/roman';
import {
  addSalonComment,
  createSalonPost,
  deleteSalonComment,
  deleteSalonPost,
  fetchMyWriterStatus,
  fetchSalonComments,
  fetchSalonFeed,
  submitWriterRequest,
  toggleSalonPostLike,
  uploadSalonImage,
} from '../lib/salonApi';

const KIND_LABELS = {
  poem: 'Poem',
  prose: 'Short Prose',
  image: 'Photograph & Art',
};

function formatPostDate(iso) {
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export function SalonPage({
  themeKey,
  onToggleTheme,
  onBackToLibrary,
  onOpenGetApp,
  user,
  penName,
  isAdmin,
  onOpenAdmin,
  onOpenAccount,
  onOpenAuth,
  focusedPostId = '',
  authModal,
  accountModal,
}) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [kindFilter, setKindFilter] = useState('all'); // 'all' | 'poem' | 'prose' | 'image'
  const [writerStatus, setWriterStatus] = useState(null);
  const [requestOpen, setRequestOpen] = useState(false);
  const [reqPenName, setReqPenName] = useState(null);
  const [reqBio, setReqBio] = useState('');
  const [reqBusy, setReqBusy] = useState(false);
  const [reqMsg, setReqMsg] = useState('');

  // Composer state
  const [composerOpen, setComposerOpen] = useState(false);
  const [postKind, setPostKind] = useState('poem');
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState('');

  // Per-post comments & share feedback
  const [openCommentsFor, setOpenCommentsFor] = useState({});
  const [commentsByPost, setCommentsByPost] = useState({});
  const [commentDrafts, setCommentDrafts] = useState({});
  const [commentBusyId, setCommentBusyId] = useState('');
  const [copiedPostId, setCopiedPostId] = useState('');
  const [feedNotice, setFeedNotice] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    let cancelled = false;
    const userId = user?.id || null;
    Promise.all([
      fetchSalonFeed(userId),
      userId ? fetchMyWriterStatus(userId) : Promise.resolve(null),
    ])
      .then(([feed, status]) => {
        if (cancelled) return;
        setPosts(feed);
        setWriterStatus(status);
      })
      .catch(() => {
        if (!cancelled) setPosts([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  useEffect(() => {
    if (!focusedPostId || loading) return;
    const el = document.getElementById(`salon-post-${focusedPostId}`);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
    }
  }, [focusedPostId, loading]);

  const canPublish = isAdmin || writerStatus?.status === 'approved';
  const contributorName = writerStatus?.pen_name || penName || 'Winter';

  const filteredPosts = useMemo(() => {
    if (kindFilter === 'all') return posts;
    return posts.filter((p) => p.kind === kindFilter);
  }, [posts, kindFilter]);

  const handleRequestWriter = async (e) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth('signup');
      return;
    }
    setReqBusy(true);
    setReqMsg('');
    try {
      const row = await submitWriterRequest({
        userId: user.id,
        penName: reqPenName ?? penName,
        bio: reqBio,
      });
      setWriterStatus(row);
      setRequestOpen(false);
      setReqMsg('Request sent. Winter will review your writer pass shortly.');
    } catch (err) {
      setReqMsg(err.message || 'Could not send request.');
    } finally {
      setReqBusy(false);
    }
  };

  const handleImagePick = (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setPublishError('Please choose an image smaller than 5 MB.');
      return;
    }
    setPublishError('');
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview('');
  };

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!user || !canPublish) return;
    setPublishing(true);
    setPublishError('');
    try {
      const imageUrl = imageFile ? await uploadSalonImage(user.id, imageFile) : '';
      const created = await createSalonPost({
        userId: user.id,
        authorName: contributorName,
        kind: postKind,
        title: postTitle,
        body: postBody,
        imageUrl,
      });
      setPosts((prev) => [created, ...prev]);
      setPostTitle('');
      setPostBody('');
      clearImage();
      setComposerOpen(false);
      setFeedNotice('Published to Les Cahiers.');
    } catch (err) {
      setPublishError(err.message || 'Could not publish right now.');
    } finally {
      setPublishing(false);
    }
  };

  const handleLike = async (post) => {
    if (!user) {
      onOpenAuth('login');
      return;
    }
    const prevLiked = Boolean(post.likedByMe);
    setPosts((list) =>
      list.map((p) =>
        p.id === post.id
          ? {
              ...p,
              likedByMe: !prevLiked,
              likes_count: Math.max(0, (p.likes_count || 0) + (prevLiked ? -1 : 1)),
            }
          : p
      )
    );
    try {
      await toggleSalonPostLike(post.id, user.id, prevLiked);
    } catch {
      setPosts((list) =>
        list.map((p) =>
          p.id === post.id
            ? {
                ...p,
                likedByMe: prevLiked,
                likes_count: Math.max(0, (p.likes_count || 0) + (prevLiked ? 1 : -1)),
              }
            : p
        )
      );
    }
  };

  const handleToggleComments = async (postId) => {
    const nextOpen = !openCommentsFor[postId];
    setOpenCommentsFor((m) => ({ ...m, [postId]: nextOpen }));
    if (nextOpen && !commentsByPost[postId]) {
      try {
        const list = await fetchSalonComments(postId);
        setCommentsByPost((m) => ({ ...m, [postId]: list }));
      } catch {
        setCommentsByPost((m) => ({ ...m, [postId]: [] }));
      }
    }
  };

  const handleAddComment = async (e, post) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth('login');
      return;
    }
    const text = (commentDrafts[post.id] || '').trim();
    if (!text) return;
    setCommentBusyId(post.id);
    try {
      const created = await addSalonComment({
        postId: post.id,
        userId: user.id,
        authorName: penName || 'Reader',
        body: text,
      });
      setCommentsByPost((m) => ({
        ...m,
        [post.id]: [...(m[post.id] || []), created],
      }));
      setPosts((list) =>
        list.map((p) =>
          p.id === post.id ? { ...p, comments_count: (p.comments_count || 0) + 1 } : p
        )
      );
      setCommentDrafts((d) => ({ ...d, [post.id]: '' }));
    } catch (err) {
      setFeedNotice(err.message || 'Could not post note.');
    } finally {
      setCommentBusyId('');
    }
  };

  const handleDeleteComment = async (postId, commentId) => {
    const prev = commentsByPost[postId] || [];
    setCommentsByPost((m) => ({
      ...m,
      [postId]: prev.filter((c) => c.id !== commentId),
    }));
    setPosts((list) =>
      list.map((p) =>
        p.id === postId
          ? { ...p, comments_count: Math.max(0, (p.comments_count || 0) - 1) }
          : p
      )
    );
    try {
      await deleteSalonComment(commentId);
    } catch {
      setCommentsByPost((m) => ({ ...m, [postId]: prev }));
    }
  };

  const handleDeletePost = async (postId) => {
    const prev = posts;
    setPosts((list) => list.filter((p) => p.id !== postId));
    try {
      await deleteSalonPost(postId);
      setFeedNotice('Piece removed.');
    } catch {
      setPosts(prev);
    }
  };

  const handleShare = async (post) => {
    const url = `${window.location.origin}${window.location.pathname}#/cahiers?post=${post.id}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${post.title} — ${post.author_name}`,
          text: `Read "${post.title}" by ${post.author_name} in Les Cahiers on Inkwell Reveries.`,
          url,
        });
        return;
      } catch {
        // fall back to clipboard
      }
    }
    await copyTextToClipboard(url);
    setCopiedPostId(post.id);
    setTimeout(() => setCopiedPostId(''), 2000);
  };

  return (
    <div className="ir-page">
      <a className="ir-skip" href="#cahiers-main">
        Skip to content
      </a>

      <header className="ir-header">
        <div className="ir-wrap ir-header-inner">
          <button
            type="button"
            onClick={onBackToLibrary}
            className="ir-brand"
            aria-label="Inkwell Reveries, home"
          >
            <BrandMark />
            <span className="ir-brand__name">
              Inkwell <em>Reveries</em>
            </span>
          </button>

          <nav className="ir-nav" aria-label="Primary">
            <a href="#/" onClick={onBackToLibrary}>
              Library
            </a>
            <a href="#/cahiers" aria-current="page">
              Les Cahiers
            </a>
          </nav>

          <div className="ir-header-tools">
            <a
              href="#/app"
              onClick={onOpenGetApp}
              className="ir-icon-btn ir-icon-btn--bordered ir-get-app-link"
            >
              Get the App
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={themeKey === 'night'}
              aria-label={themeKey === 'night' ? 'Switch to Paper mode' : 'Switch to Night mode'}
              className="ir-icon-btn"
            >
              {themeKey === 'night' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              <span className="hidden sm:inline">
                {themeKey === 'night' ? 'Paper' : 'Night'}
              </span>
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="ir-icon-btn ir-icon-btn--bordered"
                style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}
              >
                Admin
              </button>
            )}
            <button
              type="button"
              onClick={user ? onOpenAccount : () => onOpenAuth('login')}
              className="ir-icon-btn ir-icon-btn--bordered"
            >
              <span className="max-w-[90px] truncate">{user ? penName : 'Reader Pass'}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="cahiers-main" className="ir-section" style={{ paddingTop: '3.25rem' }}>
        <div className="ir-wrap" style={{ maxWidth: '56rem' }}>
          {/* Hero */}
          <div className="pb-8" style={{ borderBottom: '1px solid var(--rule)' }}>
            <p className="ir-eyebrow">Les Cahiers · The Readers&apos; Salon</p>
            <h1 className="ir-heading" style={{ fontSize: 'clamp(2.2rem, 2vw + 1.8rem, 3.3rem)' }}>
              Verse, fragments &amp; <em style={{ fontStyle: 'italic', color: 'var(--oxblood)' }}>quiet frames.</em>
            </h1>
            <p className="mt-3 max-w-2xl" style={{ color: 'var(--ink-soft)', fontSize: '1.08rem', lineHeight: 1.7 }}>
              An open notebook alongside the main stories. Readers approved by Winter can publish poems, short prose, and photographs—attributed by pen name, with space for notes and appreciation.
            </p>

            {/* Contributor CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!user ? (
                <button
                  type="button"
                  onClick={() => onOpenAuth('signup')}
                  className="ir-btn ir-btn--solid"
                >
                  <Feather className="w-4 h-4" />
                  <span>Create Account to Write</span>
                </button>
              ) : canPublish ? (
                <button
                  type="button"
                  onClick={() => setComposerOpen((v) => !v)}
                  className="ir-btn ir-btn--solid"
                >
                  <Feather className="w-4 h-4" />
                  <span>{composerOpen ? 'Close Desk' : 'Write a Piece'}</span>
                </button>
              ) : writerStatus?.status === 'pending' ? (
                <span
                  className="ir-small-caps px-3.5 py-2"
                  style={{
                    border: '1px solid var(--gold)',
                    color: 'var(--gold)',
                    background: 'var(--paper-raised)',
                  }}
                >
                  Writer Pass Pending Approval · {writerStatus.pen_name}
                </span>
              ) : writerStatus?.status === 'rejected' ? (
                <span
                  className="ir-small-caps px-3.5 py-2"
                  style={{ border: '1px solid var(--rule)', color: 'var(--ink-muted)' }}
                >
                  Writer access was not approved for this account
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setRequestOpen((v) => !v)}
                  className="ir-btn ir-btn--solid"
                >
                  <Feather className="w-4 h-4" />
                  <span>{requestOpen ? 'Cancel Request' : 'Request Writer Access'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={onBackToLibrary}
                className="ir-btn ir-btn--ghost"
              >
                Back to Library
              </button>
            </div>

            {reqMsg && (
              <p className="mt-3 text-sm" style={{ color: 'var(--gold)' }}>
                {reqMsg}
              </p>
            )}
            {feedNotice && (
              <p className="mt-3 text-sm" style={{ color: 'var(--gold)' }}>
                {feedNotice}
              </p>
            )}

            {/* Request Writer Access Form */}
            {user && !canPublish && requestOpen && (
              <form
                onSubmit={handleRequestWriter}
                className="ir-framed-box mt-6 p-5 sm:p-6 space-y-4"
              >
                <p className="ir-eyebrow" style={{ margin: 0 }}>
                  Apply to contribute to Les Cahiers
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="ir-small-caps block mb-1.5" htmlFor="req-pen-name">
                      Pen Name (shown under your posts)
                    </label>
                    <input
                      id="req-pen-name"
                      type="text"
                      required
                      maxLength={40}
                      value={reqPenName ?? penName}
                      onChange={(e) => setReqPenName(e.target.value)}
                      className="ir-input"
                      placeholder="Your pen name"
                    />
                  </div>
                  <div>
                    <label className="ir-small-caps block mb-1.5" htmlFor="req-bio">
                      What you write (optional)
                    </label>
                    <input
                      id="req-bio"
                      type="text"
                      maxLength={140}
                      value={reqBio}
                      onChange={(e) => setReqBio(e.target.value)}
                      className="ir-input"
                      placeholder="Poetry, sketches, short reflections…"
                    />
                  </div>
                </div>
                <button type="submit" disabled={reqBusy} className="ir-btn ir-btn--solid ir-btn--sm">
                  {reqBusy ? 'Sending…' : 'Submit for Winter’s Approval'}
                </button>
              </form>
            )}

            {/* Approved Writer Composer */}
            {user && canPublish && composerOpen && (
              <form
                onSubmit={handlePublish}
                className="ir-framed-box mt-6 p-5 sm:p-7 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="ir-eyebrow" style={{ margin: 0 }}>
                    Posting as {contributorName}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(KIND_LABELS).map(([k, label]) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setPostKind(k)}
                        className={`ir-btn ir-btn--sm ${
                          postKind === k ? 'ir-btn--solid' : 'ir-btn--ghost'
                        }`}
                        style={{ padding: '0.3rem 0.7rem' }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="ir-small-caps block mb-1.5" htmlFor="salon-post-title">
                    Title
                  </label>
                  <input
                    id="salon-post-title"
                    type="text"
                    required
                    maxLength={120}
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    className="ir-input"
                    placeholder="Title of your poem, fragment, or photograph"
                  />
                </div>

                <div>
                  <label className="ir-small-caps block mb-1.5" htmlFor="salon-post-body">
                    {postKind === 'poem'
                      ? 'Poem (line breaks & stanzas preserved)'
                      : postKind === 'image'
                      ? 'Caption or companion lines (optional)'
                      : 'Text'}
                  </label>
                  <textarea
                    id="salon-post-body"
                    rows={postKind === 'image' ? 3 : 7}
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                    className="ir-input"
                    style={{ fontFamily: 'var(--serif)', lineHeight: 1.75 }}
                    placeholder={
                      postKind === 'poem'
                        ? 'Write your lines here…'
                        : 'Write a short note or reflection…'
                    }
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <label className="ir-btn ir-btn--ghost ir-btn--sm cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    <span>{imageFile ? 'Change Image' : 'Attach Image (max 5 MB)'}</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleImagePick}
                      className="hidden"
                    />
                  </label>
                  {imagePreview && (
                    <button
                      type="button"
                      onClick={clearImage}
                      className="ir-small-caps inline-flex items-center gap-1"
                      style={{ color: 'var(--oxblood)' }}
                    >
                      <X className="w-3.5 h-3.5" />
                      Remove image
                    </button>
                  )}
                </div>

                {imagePreview && (
                  <div
                    className="overflow-hidden"
                    style={{ border: '1px solid var(--rule)', maxWidth: '24rem' }}
                  >
                    <img
                      src={imagePreview}
                      alt="Selected preview"
                      className="w-full h-auto block object-cover"
                    />
                  </div>
                )}

                {publishError && (
                  <p className="text-sm" style={{ color: 'var(--oxblood)' }}>
                    {publishError}
                  </p>
                )}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={publishing}
                    className="ir-btn ir-btn--solid"
                  >
                    <Send className="w-4 h-4" />
                    <span>{publishing ? 'Publishing…' : 'Publish Piece'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Filter pills */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: `All (${posts.length})` },
                { id: 'poem', label: 'Poems' },
                { id: 'prose', label: 'Short Prose' },
                { id: 'image', label: 'Photographs & Art' },
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setKindFilter(f.id)}
                  className={`ir-btn ir-btn--sm ${
                    kindFilter === f.id ? 'ir-btn--solid' : 'ir-btn--ghost'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Feed */}
          <div className="mt-8 space-y-8">
            {loading ? (
              <p style={{ color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                Opening Les Cahiers…
              </p>
            ) : filteredPosts.length === 0 ? (
              <div className="ir-empty">
                <p className="ir-empty__title">The notebook is waiting for its first page</p>
                <p className="ir-empty__text">
                  Approved contributors can post poems, short prose, and photographs here.
                </p>
              </div>
            ) : (
              filteredPosts.map((post) => {
                const isOwner = Boolean(user && post.user_id === user.id);
                const commentsOpen = Boolean(openCommentsFor[post.id]);
                const postComments = commentsByPost[post.id] || [];
                const isHighlighted = focusedPostId === post.id;

                return (
                  <article
                    key={post.id}
                    id={`salon-post-${post.id}`}
                    style={{
                      border: isHighlighted
                        ? '1px solid var(--gold)'
                        : '1px solid var(--rule)',
                      background: 'var(--paper-raised)',
                      padding: 'clamp(1.35rem, 2.5vw, 2.2rem)',
                    }}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="ir-eyebrow" style={{ margin: 0 }}>
                        {KIND_LABELS[post.kind] || 'Piece'}
                      </span>
                      <span className="ir-small-caps" style={{ color: 'var(--ink-muted)' }}>
                        {formatPostDate(post.created_at)}
                      </span>
                    </div>

                    <h2
                      className="ir-heading mt-2"
                      style={{ fontSize: 'clamp(1.5rem, 1.2vw + 1.2rem, 2.05rem)' }}
                    >
                      {post.title}
                    </h2>

                    {post.image_url && (
                      <div
                        className="mt-4 overflow-hidden"
                        style={{ border: '1px solid var(--rule)', background: 'var(--paper-sunk)' }}
                      >
                        <img
                          src={post.image_url}
                          alt={post.title}
                          className="w-full max-h-[34rem] object-contain mx-auto block"
                        />
                      </div>
                    )}

                    {post.body && (
                      <div
                        className="mt-4"
                        style={{
                          whiteSpace: 'pre-line',
                          fontFamily: 'var(--serif)',
                          fontSize: post.kind === 'poem' ? '1.14rem' : '1.06rem',
                          lineHeight: post.kind === 'poem' ? 1.85 : 1.75,
                          color: 'var(--ink)',
                        }}
                      >
                        {post.body}
                      </div>
                    )}

                    {/* Author attribution directly below the poem / image */}
                    <p
                      className="mt-5"
                      style={{
                        fontFamily: 'var(--serif)',
                        fontStyle: 'italic',
                        fontSize: '1.02rem',
                        color: 'var(--ink-soft)',
                      }}
                    >
                      — {post.author_name}
                    </p>

                    {/* Engagement bar */}
                    <div
                      className="mt-5 pt-4 flex flex-wrap items-center justify-between gap-3"
                      style={{ borderTop: '1px solid var(--rule)' }}
                    >
                      <div className="flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => handleLike(post)}
                          className="ir-small-caps inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            color: post.likedByMe ? 'var(--oxblood)' : 'var(--ink-soft)',
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                          }}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={post.likedByMe ? 'currentColor' : 'none'}
                          />
                          <span>{pluralize(post.likes_count || 0, 'like')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleToggleComments(post.id)}
                          className="ir-small-caps inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            color: commentsOpen ? 'var(--gold)' : 'var(--ink-soft)',
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                          }}
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{pluralize(post.comments_count || 0, 'note')}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleShare(post)}
                          className="ir-small-caps inline-flex items-center gap-1.5 cursor-pointer"
                          style={{
                            color: copiedPostId === post.id ? 'var(--gold)' : 'var(--ink-soft)',
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                          }}
                        >
                          {copiedPostId === post.id ? (
                            <>
                              <Check className="w-4 h-4" />
                              <span>Link copied</span>
                            </>
                          ) : (
                            <>
                              <Share2 className="w-4 h-4" />
                              <span>Share</span>
                            </>
                          )}
                        </button>
                      </div>

                      {(isOwner || isAdmin) && (
                        <button
                          type="button"
                          onClick={() => handleDeletePost(post.id)}
                          className="ir-small-caps inline-flex items-center gap-1 cursor-pointer"
                          style={{
                            color: 'var(--oxblood)',
                            background: 'transparent',
                            border: 0,
                            padding: 0,
                          }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      )}
                    </div>

                    {/* Inline Comments */}
                    {commentsOpen && (
                      <div
                        className="mt-4 pt-4 space-y-3"
                        style={{ borderTop: '1px dashed var(--rule)' }}
                      >
                        {postComments.length === 0 ? (
                          <p className="text-sm" style={{ color: 'var(--ink-muted)', fontStyle: 'italic' }}>
                            No notes yet. Leave the first response.
                          </p>
                        ) : (
                          <div className="space-y-2.5">
                            {postComments.map((c) => (
                              <div
                                key={c.id}
                                className="flex items-start justify-between gap-3 py-2 px-3"
                                style={{
                                  background: 'var(--paper)',
                                  border: '1px solid var(--rule)',
                                }}
                              >
                                <div className="min-w-0">
                                  <p className="ir-small-caps" style={{ color: 'var(--gold)', margin: 0 }}>
                                    {c.author_name} · {formatPostDate(c.created_at)}
                                  </p>
                                  <p
                                    className="mt-1"
                                    style={{
                                      margin: '0.25rem 0 0',
                                      color: 'var(--ink)',
                                      whiteSpace: 'pre-line',
                                      fontSize: '0.96rem',
                                    }}
                                  >
                                    {c.body}
                                  </p>
                                </div>
                                {(isAdmin || (user && c.user_id === user.id)) && (
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteComment(post.id, c.id)}
                                    aria-label="Delete note"
                                    style={{
                                      color: 'var(--oxblood)',
                                      background: 'transparent',
                                      border: 0,
                                      cursor: 'pointer',
                                    }}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        <form
                          onSubmit={(e) => handleAddComment(e, post)}
                          className="flex flex-wrap sm:flex-nowrap gap-2 pt-1"
                        >
                          <input
                            type="text"
                            maxLength={500}
                            value={commentDrafts[post.id] || ''}
                            onChange={(e) =>
                              setCommentDrafts((d) => ({ ...d, [post.id]: e.target.value }))
                            }
                            placeholder={user ? 'Leave a note…' : 'Sign in to leave a note…'}
                            className="ir-input flex-1"
                          />
                          <button
                            type="submit"
                            disabled={commentBusyId === post.id}
                            className="ir-btn ir-btn--solid ir-btn--sm"
                          >
                            {commentBusyId === post.id ? 'Posting…' : user ? 'Post Note' : 'Sign in'}
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </main>

      {authModal}
      {accountModal}
    </div>
  );
}

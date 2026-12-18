import { ArrowRight, BookOpen, ChevronRight, Moon, Sun, UserRound } from 'lucide-react';
import { BrandMark } from './BrandMark';
import coffeeCover from '../assets/cold-filter-coffee-cover.png';
import blueprintsCover from '../assets/blueprints-for-tomorrow-cover.jpg';
import './InstalledLibrary.css';

const knownCovers = {
  xyz: coffeeCover,
  aathi: '/assets/aathi-cover.jpg',
  blueprints: blueprintsCover,
};

export function InstalledLibrary({
  stories, blueprints, ready, progress, user, themeKey,
  onOpenStory, onOpenBlueprints, onReadChapter, onContinue, onToggleTheme, onOpenAccount, onOpenAuth,
}) {
  const books = [...stories, blueprints];
  const hasProgress = Boolean(progress?.hash && books.some((story) => story.id === progress.storyId));
  const featured = stories.find((story) => story.id === 'aathi') || stories[0] || blueprints;
  const latest = books
    .flatMap((story) => (story.chapters || []).slice(-2).map((chapter, index, picked) => ({
      story, chapter, index: story.chapters.length - picked.length + index,
    })))
    .sort((a, b) =>
      (Date.parse(b.chapter.publishedAt || '') || 0) - (Date.parse(a.chapter.publishedAt || '') || 0) ||
      (Number(b.chapter.number) || 0) - (Number(a.chapter.number) || 0)
    )
    .slice(0, 4);
  const coverFor = (story) => story.coverUrl || knownCovers[story.id];

  return (
    <div className="installed-library">
      <a className="ir-skip" href="#installed-books">Skip to stories</a>
      <header className="installed-library__header">
        <div className="installed-library__brand"><BrandMark /><span>Inkwell <em>Reveries</em></span></div>
        <button type="button" className="installed-library__account" onClick={user ? onOpenAccount : onOpenAuth} aria-label={user ? 'Open your account' : 'Sign in'}><UserRound size={19} strokeWidth={1.6} /></button>
      </header>

      <main id="installed-books" className="installed-library__main">
        <span className="installed-library__eyebrow">YOUR READING ROOM &nbsp; / &nbsp; STORIES BY WINTER</span>
        <h1>Stories for<br /><em>the in-between.</em></h1>
        <p className="installed-library__intro">A little room for stories, wherever you are.</p>

        {hasProgress && (
          <button type="button" className="installed-library__continue" onClick={onContinue}>
            <span className="installed-library__eyebrow">PICK UP WHERE YOU LEFT OFF</span>
            <strong>{progress.storyTitle || books.find((book) => book.id === progress.storyId)?.title}</strong>
            <span>{progress.chapterTitle || 'Continue reading'} <ChevronRight size={16} /></span>
          </button>
        )}

        <section className="installed-library__spotlight" aria-labelledby="installed-pick">
          <div className="installed-library__spotlight-copy">
            <span className="installed-library__eyebrow">TONIGHT'S PICK &nbsp; / &nbsp; {featured.kind === 'poetry' ? 'POETRY' : featured.id === 'blueprints' ? 'VISUAL NOVEL' : 'SERIAL FICTION'}</span>
            <h2 id="installed-pick">{featured.title}</h2>
            <p>{featured.synopsis || 'A story to settle into, one chapter at a time.'}</p>
            <button type="button" onClick={() => featured.chapters?.length ? onReadChapter(featured, 0) : featured.id === 'blueprints' ? onOpenBlueprints() : onOpenStory(featured)}>
              Begin the story <ArrowRight size={16} />
            </button>
          </div>
          {coverFor(featured) && <img src={coverFor(featured)} alt={`${featured.title} cover`} />}
        </section>

        {latest.length > 0 && (
          <section className="installed-library__latest" aria-label="Latest chapters">
            <div className="installed-library__section"><span>FRESHLY ON THE PAGE</span><span>RECENT CHAPTERS</span></div>
            {latest.map(({ story, chapter, index }) => (
              <button type="button" key={`${story.id}-${chapter.id}`} onClick={() => onReadChapter(story, index)}>
                <span className="installed-library__latest-number">{String(chapter.number || index + 1).padStart(2, '0')}</span>
                <span><small>{story.title}</small><strong>{chapter.title}</strong><small>{chapter.publishedAt || (story.id === 'blueprints' ? 'Visual novel' : 'Available now')}{chapter.readMins ? ` · ${chapter.readMins} min` : ''}</small></span>
                <ChevronRight size={17} />
              </button>
            ))}
          </section>
        )}

        <div className="installed-library__section"><span>NOW ON THE SHELF</span><span>{books.length.toString().padStart(2, '0')} STORIES ↗</span></div>
        <div className="installed-library__books">
          {stories.map((story) => (
            <button type="button" key={story.id} className="installed-library__book" onClick={() => onOpenStory(story)}>
              <span className="installed-library__cover">
                {coverFor(story)
                  ? <img src={coverFor(story)} alt="" />
                  : <span className="installed-library__cover-fallback">{story.title}</span>}
              </span>
              <strong>{story.title}</strong>
              <span>{story.kind === 'poetry' ? 'Poetry' : 'Serial fiction'} · {story.chapters?.length || 0} chapters</span>
            </button>
          ))}
          {!ready && <span className="installed-library__loading">Opening the library…</span>}
          <button type="button" className="installed-library__book" onClick={onOpenBlueprints}>
            <span className="installed-library__cover"><img src={blueprintsCover} alt="" /></span>
            <strong>Blueprints for Tomorrow</strong>
            <span>Visual novel · {blueprints.chapters.length} chapters</span>
          </button>
        </div>
        <section className="installed-library__afterhours">
          <span className="installed-library__eyebrow">AFTER HOURS</span>
          <h2>A softer light for<br /><em>the next chapter.</em></h2>
          <p>Keep your place. Change the light whenever you need to.</p>
          <button type="button" onClick={onToggleTheme}>{themeKey === 'night' ? <Sun size={18} /> : <Moon size={18} />}{themeKey === 'night' ? 'Switch to paper' : 'Try night reading'} <ArrowRight size={16} /></button>
        </section>
        {!user && <button type="button" className="installed-library__pass" onClick={onOpenAuth}><UserRound size={20} /><span><strong>Make this place yours.</strong><small>Sign in to your Reader Pass.</small></span><ChevronRight size={18} /></button>}
        <p className="installed-library__closing">A quiet place to return to, whenever the day makes room.</p>
      </main>

      <nav className="installed-library__tabs" aria-label="App navigation">
        <span className="installed-library__tab installed-library__tab--active" aria-current="page"><BookOpen size={19} /> Library</span>
        <button type="button" className="installed-library__tab" onClick={onToggleTheme}>{themeKey === 'night' ? <Sun size={19} /> : <Moon size={19} />}{themeKey === 'night' ? 'Paper' : 'Night'}</button>
        <button type="button" className="installed-library__tab" onClick={user ? onOpenAccount : onOpenAuth}><UserRound size={19} /> Account</button>
      </nav>
    </div>
  );
}

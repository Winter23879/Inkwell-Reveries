import { BookOpen, ChevronRight, Moon, Sun, UserRound } from 'lucide-react';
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
  onOpenStory, onOpenBlueprints, onContinue, onToggleTheme, onOpenAccount, onOpenAuth,
}) {
  const books = [...stories, blueprints];
  const hasProgress = Boolean(progress?.hash && books.some((story) => story.id === progress.storyId));

  return (
    <div className="installed-library">
      <a className="ir-skip" href="#installed-books">Skip to stories</a>
      <header className="installed-library__header">
        <div className="installed-library__brand"><BrandMark /><span>Inkwell <em>Reveries</em></span></div>
        <button type="button" className="installed-library__account" onClick={user ? onOpenAccount : onOpenAuth} aria-label={user ? 'Open your account' : 'Sign in'}><UserRound size={19} strokeWidth={1.6} /></button>
      </header>

      <main id="installed-books" className="installed-library__main">
        <span className="installed-library__eyebrow">THE COLLECTION &nbsp; / &nbsp; STORIES BY WINTER</span>
        <h1>Stories for<br /><em>the in-between.</em></h1>
        <p className="installed-library__intro">Find a world to stay in awhile.</p>

        {hasProgress && (
          <button type="button" className="installed-library__continue" onClick={onContinue}>
            <span className="installed-library__eyebrow">PICK UP WHERE YOU LEFT OFF</span>
            <strong>{progress.storyTitle || books.find((book) => book.id === progress.storyId)?.title}</strong>
            <span>{progress.chapterTitle || 'Continue reading'} <ChevronRight size={16} /></span>
          </button>
        )}

        <div className="installed-library__section"><span>NOW ON THE SHELF</span><span>{books.length.toString().padStart(2, '0')} STORIES ↗</span></div>
        <div className="installed-library__books">
          {stories.map((story) => (
            <button type="button" key={story.id} className="installed-library__book" onClick={() => onOpenStory(story)}>
              <span className="installed-library__cover">
                {story.coverUrl || knownCovers[story.id]
                  ? <img src={story.coverUrl || knownCovers[story.id]} alt="" />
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

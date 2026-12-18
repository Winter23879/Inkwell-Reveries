import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Bookmark, BookOpen, Download, Moon, Smartphone, Sun, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrandMark } from './BrandMark';
import coffeeCover from '../assets/cold-filter-coffee-cover.png';
import blueprintsCover from '../assets/blueprints-for-tomorrow-cover.jpg';
import './GetAppPage.css';

gsap.registerPlugin(ScrollTrigger);

// Add finished, silent files to public/app-clips/ and replace these null values.
const CLIPS = {
  afterHours: null,
  paperNight: null,
  shelf: null,
};

function StoryCover({ story }) {
  if (story === 'coffee') return <img src={coffeeCover} alt="Cold Filter Coffee cover" />;
  if (story === 'blueprints') return <img src={blueprintsCover} alt="Blueprints for Tomorrow cover" />;
  return <img src="/assets/aathi-cover.jpg" alt="Aathi cover" />;
}

function LibraryView() {
  return (
    <div className="demo-library">
      <div className="demo-ui__eyebrow">THE COLLECTION</div>
      <h3>Stories for<br /><em>the in-between.</em></h3>
      <p>Find a world to stay in awhile.</p>
      <div className="demo-library__section">NOW ON THE SHELF <span>03 STORIES ↗</span></div>
      <div className="demo-library__shelf">
        <div className="demo-library__book"><StoryCover story="coffee" /><strong>Cold Filter Coffee</strong><span>Serial fiction · 33 chapters</span></div>
        <div className="demo-library__book"><StoryCover story="aathi" /><strong>Aathi</strong><span>Folk horror · 5 chapters</span></div>
      </div>
      <div className="demo-library__next"><span className="demo-library__next-mark">B</span><span><small>VISUAL NOVEL · 18 CHAPTERS</small><strong>Blueprints for Tomorrow</strong></span><ArrowRight size={13} /></div>
    </div>
  );
}

function ReadingView({ night = false }) {
  return (
    <div className={`demo-reading${night ? ' demo-reading--night' : ''}`}>
      <div className="demo-reading__toolbar"><span>← &nbsp; COLD FILTER COFFEE</span><Bookmark size={15} strokeWidth={1.5} /></div>
      <div className="demo-reading__content">
        <div className="demo-ui__eyebrow">CHAPTER XXX</div>
        <h3>Two Suitcases</h3>
        <div className="demo-reading__byline">WINTER &nbsp; · &nbsp; 5 MIN READ</div>
        <div className="demo-reading__ornament">✦</div>
        <div className="demo-reading__prose">
          <p>There were two suitcases by the door. Neither was quite full. That, somehow, made leaving feel more real.</p>
          <p>Outside the window, the city carried on with the quiet certainty of a morning that belonged to everyone.</p>
          <p>He turned back once, just to look at the room. At the light across the table, and the small things they would remember.</p>
          <p>Some stories stay with us long after we turn the page.</p>
        </div>
      </div>
      <div className="demo-reading__footer"><span>CHAPTER 30 / 30</span><span>A− &nbsp;&nbsp; A+</span><i /></div>
    </div>
  );
}

function PhoneDemo({ active = 'library', scroll = false, controls = false, className = '', onNavigate }) {
  return (
    <div className={`app-device ${className}${scroll ? ' app-device--scroll' : ''}${controls ? ' app-device--controls' : ''}`} aria-label="Illustrative Inkwell Reveries app preview">
      <div className="app-device__rim">
        <div className="app-device__screen">
          <div className="app-device__island" />
          <div className="app-device__status"><span>9:41</span><span>▰ ▰</span></div>
          <div className="app-device__masthead"><span>Inkwell <em>Reveries</em></span><span>✧</span></div>
          <div className="app-device__views">
            <div className="app-device__view app-device__view--library" data-active={active === 'library'}><LibraryView /></div>
            <div className="app-device__view app-device__view--paper" data-active={active === 'paper'}><ReadingView /></div>
            <div className="app-device__view app-device__view--night" data-active={active === 'night'}><ReadingView night /></div>
            {scroll && <div className="app-device__shared-cover" aria-hidden="true"><img src={coffeeCover} alt="" /></div>}
          </div>
          {controls && (
            <nav className="app-device__tabs" aria-label="Preview screens">
              <button type="button" aria-label="Show library" aria-current={active === 'library' ? 'page' : undefined} onClick={() => onNavigate?.('library')}><BookOpen size={16} /> Library</button>
              <button type="button" aria-label="Show paper reader" aria-current={active === 'paper' ? 'page' : undefined} onClick={() => onNavigate?.('paper')}>☼ Read</button>
              <button type="button" aria-label="Show night reader" aria-current={active === 'night' ? 'page' : undefined} onClick={() => onNavigate?.('night')}>☾ Night</button>
            </nav>
          )}
          <div className="app-device__homebar" />
        </div>
      </div>
    </div>
  );
}

function ClipLayer({ src }) {
  if (!src) return null;
  return <video className="app-clip" src={src} muted autoPlay loop playsInline preload="metadata" aria-hidden="true" onError={(event) => { event.currentTarget.hidden = true; }} />;
}

function ScrollExperience() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      const device = root.querySelector('.app-device');
      const views = ['library', 'paper', 'night'].map((name) => root.querySelector(`.app-device__view--${name}`));
      const captions = [...root.querySelectorAll('.app-walk__caption')];
      const dots = [...root.querySelectorAll('.app-walk__dot')];
      const books = [...root.querySelectorAll('.demo-library__book')];
      const bookImage = books[0].querySelector('img');
      const viewWindow = root.querySelector('.app-device__views');
      const sharedCover = root.querySelector('.app-device__shared-cover');
      const paperProse = root.querySelector('.app-device__view--paper .demo-reading__prose');
      const nightProse = root.querySelector('.app-device__view--night .demo-reading__prose');
      const phoneChrome = root.querySelectorAll('.app-device__masthead, .app-device__status');
      const nightLayer = root.querySelector('.app-walk__night-layer');
      const exitLayer = root.querySelector('.app-walk__exit-layer');
      const exitCopy = root.querySelectorAll('.app-walk__exit-copy > *');
      gsap.fromTo(root.querySelector('.app-walk__copy'),
        { y: 90, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, ease: 'none', scrollTrigger: {
          trigger: root, start: 'top bottom', end: 'top 18%', scrub: 0.45, invalidateOnRefresh: true,
        } });
      gsap.fromTo(root.querySelector('.app-walk__visual'),
        { y: 150, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, ease: 'none', scrollTrigger: {
          trigger: root, start: 'top 85%', end: 'top 12%', scrub: 0.55, invalidateOnRefresh: true,
        } });
      const getCoverBounds = () => {
        const book = bookImage.getBoundingClientRect();
        const windowRect = viewWindow.getBoundingClientRect();
        const scale = windowRect.width / viewWindow.offsetWidth;
        return {
          left: (book.left - windowRect.left) / scale,
          top: (book.top - windowRect.top) / scale,
          width: book.width / scale,
          height: book.height / scale,
        };
      };
      const mobile = window.matchMedia('(max-width: 740px)').matches;
      const phoneScale = mobile
        ? Math.min(0.75, Math.max(0.48, (Math.max(window.innerHeight, 620) * 0.49) / 600))
        : 1;

      gsap.set(views[1], { autoAlpha: 0, xPercent: 0 });
      gsap.set(views[2], { autoAlpha: 1, clipPath: 'inset(0 100% 0 0)' });
      gsap.set(captions.slice(1), { autoAlpha: 0, y: 32 });
      gsap.set(sharedCover, {
        left: () => getCoverBounds().left,
        top: () => getCoverBounds().top,
        width: () => getCoverBounds().width,
        height: () => getCoverBounds().height,
        autoAlpha: 0,
      });

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: root,
          start: 'top top',
           end: '+=340%',
          pin: root.querySelector('.app-walk__stage'),
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => {
             const index = progress < 0.26 ? 0 : progress < 0.54 ? 1 : 2;
             dots.forEach((dot, i) => dot.classList.toggle('is-current', i === index));
             root.classList.toggle('is-night', progress > 0.62);
          },
        },
      });

      timeline
        .fromTo(device, { xPercent: mobile ? -5 : -18, rotation: -5, scale: phoneScale * 0.91 }, { xPercent: 0, rotation: 0, scale: phoneScale, duration: 1 }, 0)
        .to(books, { y: -12, stagger: 0.08, duration: 0.7 }, 0.18)
        .to(sharedCover, { autoAlpha: 1, duration: 0.12 }, 0.78)
        .to(sharedCover, {
          left: 0, top: 0,
          width: () => viewWindow.offsetWidth,
          height: () => viewWindow.offsetHeight,
          borderRadius: 0,
          duration: 0.65,
          ease: 'power2.inOut',
        }, 0.83)
        .to(views[0], { autoAlpha: 0, duration: 0.32 }, 1.04)
        .to(views[1], { autoAlpha: 1, duration: 0.38 }, 1.18)
        .to(sharedCover, { autoAlpha: 0, duration: 0.4 }, 1.2)
        .to(captions[0], { autoAlpha: 0, y: -26, duration: 0.28 }, 0.86)
        .to(captions[1], { autoAlpha: 1, y: 0, duration: 0.36 }, 0.88)
        .fromTo(captions[1].querySelectorAll('h3, p'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.55 }, 0.96)
        .to(paperProse, { y: -58, duration: 0.85 }, 1.45)
        .to(nightProse, { y: -58, duration: 0.85 }, 1.45)
        .to(device, { xPercent: mobile ? 5 : 14, rotation: 4, scale: phoneScale * 0.96, duration: 1.1 }, 1.42)
        .to(views[2], { clipPath: 'inset(0 0% 0 0)', duration: 0.72, ease: 'power2.inOut' }, 1.88)
        .to(nightLayer, { clipPath: 'inset(0 0 0 0%)', duration: 0.8, ease: 'power2.inOut' }, 1.88)
        .to(root.querySelectorAll('.app-walk__copy h2, .app-walk__caption h3'), { color: '#f4efe6', duration: 0.42 }, 2.22)
        .to(root.querySelectorAll('.app-walk__caption p'), { color: '#c3bbad', duration: 0.42 }, 2.22)
        .to(phoneChrome, { backgroundColor: '#1c1c1a', color: '#f1e9db', borderColor: '#444038', duration: 0.38 }, 2.2)
        .to(captions[1], { autoAlpha: 0, y: -26, duration: 0.28 }, 1.94)
        .to(captions[2], { autoAlpha: 1, y: 0, duration: 0.38 }, 2.02)
        .fromTo(captions[2].querySelectorAll('h3, p'), { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.55 }, 2.03)
        .to(nightProse, { y: -88, duration: 0.8 }, 2.35)
        .fromTo(exitLayer, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(160% at 50% 50%)', duration: 0.85, ease: 'power2.inOut' }, 3.15)
        .fromTo(exitCopy, { y: 45, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.08 }, 3.2);
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section className="app-walk" ref={ref} aria-label="Scroll through the Inkwell reading experience">
      <div className="app-walk__stage">
        <div className="app-walk__night-layer" aria-hidden="true" />
        <div className="ir-wrap app-walk__grid">
          <div className="app-walk__copy">
            <span className="ir-eyebrow">An invitation to slow down</span>
            <h2 className="ir-heading">Every page,<br /><em>your pace.</em></h2>
            <div className="app-walk__captions">
              <div className="app-walk__caption"><span>01 / THE LIBRARY</span><h3>Find your next world.</h3><p>Real stories, on a shelf made for wandering.</p></div>
              <div className="app-walk__caption"><span>02 / THE READING ROOM</span><h3>Let the chapter unfold.</h3><p>Paper-toned pages and a reading rhythm that follows you.</p></div>
              <div className="app-walk__caption"><span>03 / AFTER HOURS</span><h3>Stay until the last line.</h3><p>When the light changes, the story stays.</p></div>
            </div>
            <div className="app-walk__dots" aria-hidden="true"><i className="app-walk__dot is-current" /><i className="app-walk__dot" /><i className="app-walk__dot" /></div>
          </div>
            <div className="app-walk__visual"><div className="app-walk__glow" /><PhoneDemo scroll /></div>
        </div>
        <div className="app-walk__exit-layer">
          <div className="ir-wrap app-walk__exit-copy">
            <span className="ir-eyebrow">A little less noise</span>
            <h2 className="ir-heading">Made for <em>the story.</em></h2>
            <p>The kind of details that disappear when you&apos;re deep in a chapter.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GetAppPage({
  themeKey, onToggleTheme, onBackToLibrary, user, penName, isAdmin,
  installPrompt, onInstallPromptUsed, onOpenAdmin, onOpenAccount, onOpenAuth, authModal, accountModal,
}) {
  const [heroScreen, setHeroScreen] = useState('library');
  const [installGuide, setInstallGuide] = useState(null);
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches || Boolean(window.navigator.standalone));
  const pageRef = useRef(null);
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, []);
  useEffect(() => {
    const onInstalled = () => {
      setInstalled(true);
      onInstallPromptUsed();
      setInstallGuide(null);
    };
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, [onInstallPromptUsed]);
  useEffect(() => {
    if (!installGuide) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setInstallGuide(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [installGuide]);
  const installOnAndroid = async () => {
    if (!installPrompt) {
      setInstallGuide('android');
      return;
    }
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    onInstallPromptUsed();
    if (choice.outcome === 'accepted') setInstallGuide(null);
  };
  const downloadNow = () => {
    if (installed) return;
    if (installPrompt) {
      installOnAndroid();
    } else if (/iPad|iPhone|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
      setInstallGuide('ios');
    } else if (/Android/i.test(navigator.userAgent)) {
      setInstallGuide('android');
    } else {
      setInstallGuide('choose');
    }
  };
  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let updateFinaleText = () => {};
    const context = gsap.context(() => {
      gsap.fromTo(
        '.app-hero__copy > .ir-eyebrow, .app-hero__copy > h1, .app-hero__copy > p, .app-hero__actions, .app-hero__note',
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.09, ease: 'power3.out' }
      );
      gsap.fromTo('.app-hero__scene', { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'power3.out' });
      const finale = page.querySelector('.app-finale');
      const endnote = finale.querySelector('.app-endnote');
      const inkOrigin = () => `${endnote.offsetTop + Math.min(endnote.offsetHeight * 0.22, 180)}px`;
      gsap.timeline({
        scrollTrigger: {
          trigger: endnote,
          start: 'top 105%',
          end: 'top 20%',
          scrub: 0.5,
          invalidateOnRefresh: true,
        },
      })
        .fromTo(finale.querySelector('.app-finale__ink'),
          { clipPath: () => `circle(0% at 50% ${inkOrigin()})` },
          { clipPath: () => `circle(180% at 50% ${inkOrigin()})`, duration: 1, ease: 'none' }, 0)
        .to(finale.querySelectorAll('.app-feature--shelf .app-feature__copy h3, .app-feature--shelf .app-feature__copy p, .app-feature--shelf .app-feature__link'),
          { color: '#f4efe6', duration: 0.18 }, 0.07)
      const finaleLines = [...endnote.querySelectorAll('.app-endnote__content > svg, .app-endnote__content > .ir-eyebrow, .app-endnote__line, .app-endnote__content > p, .app-endnote__actions, .app-endnote__note')];
      updateFinaleText = () => {
        const position = (window.innerHeight * 0.82 - endnote.getBoundingClientRect().top) / (window.innerHeight * 0.74);
        finaleLines.forEach((element, index) => {
          const amount = gsap.utils.clamp(0, 1, (position - index * 0.09) / 0.38);
          gsap.set(element, {
            autoAlpha: amount,
            y: (1 - amount) * 60,
            filter: `blur(${(1 - amount) * 8}px)`,
          });
        });
      };
      updateFinaleText();
      const bridge = page.querySelector('.app-transition');
      const bridgeReveal = bridge.querySelector('.app-transition__reveal');
      const bridgeContent = bridge.querySelector('.app-transition__content');
      const bridgeRings = bridge.querySelector('.app-transition__rings');
      gsap.timeline({
        scrollTrigger: {
          trigger: bridge,
          start: 'top top',
          end: '+=110%',
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
        .fromTo(bridgeReveal, { clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(160% at 50% 50%)', duration: 1, ease: 'none' }, 0)
        .fromTo(bridgeContent, { y: 65, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35 }, 0.3)
        .to(bridgeRings, { autoAlpha: 0, duration: 0.25 }, 0.72);
      gsap.fromTo('.app-feature__phone--paper', { x: -65, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.app-feature__visual--modes', start: 'top 78%', toggleActions: 'play none none reverse' },
      });
      gsap.fromTo('.app-feature__phone--night', { x: 65, autoAlpha: 0 }, {
        x: 0, autoAlpha: 1, duration: 1.1, delay: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.app-feature__visual--modes', start: 'top 78%', toggleActions: 'play none none reverse' },
      });
      gsap.fromTo('.app-feature__book', { y: 60, autoAlpha: 0, scale: 0.9 }, {
        y: 0, autoAlpha: 1, scale: 1, duration: 1, stagger: 0.14, ease: 'power3.out',
        scrollTrigger: { trigger: '.app-feature__visual--books', start: 'top 78%', toggleActions: 'play none none reverse' },
      });
      gsap.utils.toArray('.app-feature__copy').forEach((copy) => {
        gsap.fromTo(copy.children, { y: 22, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.09, ease: 'power2.out',
          scrollTrigger: { trigger: copy, start: 'top 83%', toggleActions: 'play none none reverse' },
        });
      });
    }, page);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    window.addEventListener('scroll', updateFinaleText, { passive: true });
    window.addEventListener('resize', updateFinaleText);
    return () => {
      window.removeEventListener('scroll', updateFinaleText);
      window.removeEventListener('resize', updateFinaleText);
      context.revert();
    };
  }, []);

  return (
    <div className="ir-page app-page" ref={pageRef}>
      <a className="ir-skip" href="#app-main">Skip to content</a>
      <header className="ir-header">
        <div className="ir-wrap ir-header-inner">
          <button type="button" className="ir-brand" onClick={onBackToLibrary} aria-label="Inkwell Reveries, home"><BrandMark /><span className="ir-brand__name">Inkwell <em>Reveries</em></span></button>
          <nav className="ir-nav" aria-label="Primary"><a href="#/" onClick={onBackToLibrary}>Library</a><a href="#/app" aria-current="page">Get the App</a></nav>
          <div className="ir-header-tools">
            <button type="button" className="ir-icon-btn" onClick={onToggleTheme} aria-pressed={themeKey === 'night'} aria-label={themeKey === 'night' ? 'Switch to Paper mode' : 'Switch to Night mode'}>{themeKey === 'night' ? <Sun size={16} /> : <Moon size={16} />}<span className="hidden sm:inline">{themeKey === 'night' ? 'Paper' : 'Night'}</span></button>
            {isAdmin && <button type="button" className="ir-icon-btn ir-icon-btn--bordered app-admin-link" onClick={onOpenAdmin}>Admin</button>}
            <button type="button" className="ir-icon-btn ir-icon-btn--bordered" onClick={user ? onOpenAccount : onOpenAuth}><span className="max-w-[90px] truncate">{user ? penName : 'Reader Pass'}</span></button>
          </div>
        </div>
      </header>

      <main id="app-main">
        <section className="app-hero">
          <div className="ir-wrap app-hero__grid">
            <div className="app-hero__copy">
              <span className="ir-eyebrow">The Inkwell Reveries reading app</span>
              <h1 className="ir-heading">Your stories.<br /><em>In your pocket.</em></h1>
              <p>Carry Cold Filter Coffee, Aathi, and Blueprints for Tomorrow with you. Open a chapter whenever the day makes room.</p>
              <div className="app-hero__actions">
                {installed ? (
                  <span className="app-hero__installed">✓ &nbsp; Inkwell is installed on this device</span>
                ) : (
                  <>
                    <button className="app-install-btn app-install-btn--primary" type="button" onClick={installOnAndroid}><Download size={17} /> <span><small>FOR ANDROID</small>Download now</span></button>
                    <button className="app-install-btn app-install-btn--secondary" type="button" onClick={() => setInstallGuide('ios')}><Smartphone size={18} /> <span><small>FOR IPHONE</small>Add to Home Screen</span></button>
                  </>
                )}
              </div>
              <a className="app-hero__explore" href="#app-experience">See the app in motion <ArrowDown size={15} /></a>
              <span className="app-hero__note">Free to install from your browser. No App Store or Play Store listing required.</span>
            </div>
            <div className="app-hero__scene">
              <div className="app-hero__light" />
              <div className="app-hero__device"><PhoneDemo active={heroScreen} controls onNavigate={setHeroScreen} /></div>
              <ClipLayer src={CLIPS.afterHours} />
            </div>
          </div>
        </section>

        <section className="app-transition" id="app-experience" aria-label="The reading experience begins">
          <div className="app-transition__reveal" aria-hidden="true"><div className="app-transition__rings" /></div>
          <div className="ir-wrap app-transition__content">
            <span className="ir-eyebrow">The reading experience</span>
            <p className="ir-heading">A whole world<br /><em>opens here.</em></p>
            <span className="app-transition__hint">Scroll to turn the page <ArrowDown size={16} /></span>
          </div>
        </section>
        <ScrollExperience />

        <div className="app-finale">
          <div className="app-finale__ink" aria-hidden="true" />
          <section className="app-features ir-wrap">
            <div className="app-features__intro app-features__intro--static"><span className="ir-eyebrow">A little less noise</span><h2 className="ir-heading">Made for <em>the story.</em></h2><p>The kind of details that disappear when you&apos;re deep in a chapter.</p></div>
          <article className="app-feature">
            <div className="app-feature__visual app-feature__visual--modes">
              <div className="app-feature__phone app-feature__phone--paper"><PhoneDemo active="paper" /></div>
              <div className="app-feature__phone app-feature__phone--night"><PhoneDemo active="night" /></div>
              <ClipLayer src={CLIPS.paperNight} />
            </div>
            <div className="app-feature__copy"><span>01 &nbsp; / &nbsp; PAPER &amp; NIGHT</span><h3 className="ir-heading">The right light for <em>every hour.</em></h3><p>Warm paper by day. Deep ink after dark. The chapter stays exactly where you left it.</p></div>
          </article>
          <article className="app-feature app-feature--shelf">
            <div className="app-feature__copy"><span>02 &nbsp; / &nbsp; YOUR LIBRARY</span><h3 className="ir-heading">Three stories.<br /><em>Many evenings.</em></h3><p>Cold Filter Coffee, Aathi, and Blueprints for Tomorrow. An entire shelf to come back to.</p><a href="#/" onClick={onBackToLibrary} className="app-feature__link">Browse the library <ArrowRight size={15} /></a></div>
            <div className="app-feature__visual app-feature__visual--books"><div className="app-feature__book app-feature__book--first"><StoryCover story="coffee" /></div><div className="app-feature__book app-feature__book--second"><StoryCover story="aathi" /></div><div className="app-feature__book app-feature__book--third"><StoryCover story="blueprints" /></div><ClipLayer src={CLIPS.shelf} /></div>
          </article>
          </section>

          <section className="app-endnote"><div className="ir-wrap app-endnote__content"><BookOpen size={26} strokeWidth={1.3} /><span className="ir-eyebrow">Take the stories with you</span><h2 className="ir-heading"><span className="app-endnote__line">A place to return to,</span><em className="app-endnote__line">wherever you are.</em></h2><p>Install Inkwell on your phone from the browser, free on Android and iPhone. No app-store account needed.</p><div className="app-endnote__actions"><button className="ir-btn ir-btn--solid" type="button" onClick={downloadNow} disabled={installed}><Download size={16} /> {installed ? 'Already installed' : 'Download now'}</button><a className="app-endnote__link" href="#/" onClick={onBackToLibrary}>Keep reading online <ArrowRight size={15} /></a></div><span className="app-endnote__note">A browser-installed app, not an App Store or Google Play listing.</span></div></section>
        </div>
      </main>
      <footer className="app-footer ir-wrap"><button type="button" className="ir-brand" onClick={onBackToLibrary}><BrandMark /><span className="ir-brand__name">Inkwell <em>Reveries</em></span></button><span>Written after hours in Chennai · © 2026 Winter</span><a href="#/" onClick={onBackToLibrary}>Back to the library ↑</a></footer>
      {installGuide && (
        <div className="app-install-overlay" onClick={() => setInstallGuide(null)}>
          <div className="app-install-dialog" role="dialog" aria-modal="true" aria-labelledby="app-install-title" onClick={(event) => event.stopPropagation()}>
            <button className="app-install-dialog__close" type="button" aria-label="Close installation instructions" autoFocus onClick={() => setInstallGuide(null)}><X size={19} /></button>
            <span className="ir-eyebrow">Inkwell, wherever you go</span>
            <h2 id="app-install-title" className="ir-heading">{installGuide === 'choose' ? 'Read wherever you go.' : installGuide === 'ios' ? 'Add it to your iPhone.' : 'Install it on Android.'}</h2>
            {installGuide === 'choose' ? (
              <><p>Open this page on your phone to add Inkwell to your home screen. Which phone do you use?</p><div className="app-install-dialog__choices"><button type="button" onClick={() => setInstallGuide('android')}>Android <ArrowRight size={15} /></button><button type="button" onClick={() => setInstallGuide('ios')}>iPhone <ArrowRight size={15} /></button></div></>
            ) : (
              <><p>{installGuide === 'ios' ? 'Open this page in Safari, then:' : 'Open this page in Chrome or another supported browser, then:'}</p><ol>{installGuide === 'ios' ? (
                <><li>Tap the <strong>Share</strong> button in the browser toolbar.</li><li>Scroll down and choose <strong>Add to Home Screen</strong>.</li><li>Tap <strong>Add</strong>. Inkwell appears with your apps.</li></>
              ) : (
                <><li>Open the browser menu <strong>⋮</strong>.</li><li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li><li>Confirm to add Inkwell to your phone.</li></>
              )}</ol></>
            )}
            <p className="app-install-dialog__foot">This installs the website as an app. It is not a listing in the Apple App Store or Google Play.</p>
          </div>
        </div>
      )}
      {authModal}{accountModal}
    </div>
  );
}

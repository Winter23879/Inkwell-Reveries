import React from 'react';
import { X } from 'lucide-react';

const STORY_NOTES = {
  xyz: {
    eyebrow: 'On Cold Filter Coffee',
    text: 'Cold Filter Coffee started from noticing how much goes unsaid in South Indian middle-class houses—money, pride, old debts, and people who show love by paying a bill without mentioning it.',
  },
  aathi: {
    eyebrow: 'On Aathi',
    text: 'Aathi grew out of Cauvery-delta folklore, old family wells, and the quiet dread of things villages agree never to speak aloud—told through a forensic pathologist who only trusts what she can examine.',
  },
  blueprints: {
    eyebrow: 'On Blueprints for Tomorrow',
    text: 'Blueprints for Tomorrow is an experiment in telling a story with monsoon rain, sound, and pauses instead of just paragraphs—following a twenty-two-year-old holding her household together one shift at a time.',
  },
};

export function AuthorModal({ open, onClose, story = null }) {
  if (!open) return null;

  const storyNote = story ? STORY_NOTES[story.id] : null;

  return (
    <div
      onClick={onClose}
      style={{ backgroundColor: 'rgba(20, 18, 15, 0.72)', backdropFilter: 'blur(4px)' }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="ir-framed-box w-full max-w-lg p-7 sm:p-9"
        role="dialog"
        aria-modal="true"
        aria-labelledby="author-dialog-title"
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="ir-eyebrow" style={{ marginBottom: '0.5rem' }}>
                {story ? `About the Writer · ${story.title}` : 'About the Writer'}
              </p>
              <h2 id="author-dialog-title" className="ir-heading" style={{ fontSize: '2rem' }}>
                Winter
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close author bio"
              className="ir-icon-btn"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            className="mt-5 space-y-4"
            style={{ color: 'var(--ink-soft)', fontSize: '1.04rem', lineHeight: 1.7 }}
          >
            <p>
              I write under Winter so my fiction can live in its own quiet space away from my day job. I work in software during the week and write late at night in Chennai once the traffic on OMR finally dies down.
            </p>
            <p>
              I built Inkwell Reveries because I got tired of posting chapters onto platforms where they vanish under algorithmic feeds or turn into endless word-count races. I wanted one quiet corner on the internet that actually looks and feels like a book.
            </p>
            {storyNote ? (
              <div
                className="pt-3"
                style={{ borderTop: '1px solid var(--rule)' }}
              >
                <p className="ir-eyebrow" style={{ marginBottom: '0.35rem' }}>
                  {storyNote.eyebrow}
                </p>
                <p style={{ margin: 0 }}>{storyNote.text}</p>
              </div>
            ) : (
              <p>
                Most of what I write is rooted in South India—slow-burn family dramas, Cauvery-delta folk horror, and visual stories built around atmosphere and quiet endurance.
              </p>
            )}
          </div>

          <div
            className="mt-6 pt-4 flex items-center justify-between gap-3"
            style={{ borderTop: '1px solid var(--rule)' }}
          >
            <span className="ir-small-caps">Chennai · Writing after hours</span>
            <button
              type="button"
              onClick={onClose}
              className="ir-btn ir-btn--solid ir-btn--sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

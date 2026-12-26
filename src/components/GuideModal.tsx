import {
  Bookmark,
  Code2,
  Keyboard,
  Layers,
  LayoutGrid,
  MonitorSmartphone,
  Palette,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useEffect } from 'react';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
  welcomeDismissed: boolean;
  onShowWelcomeAgain: () => void;
  onOpenGallery: () => void;
}

export function GuideModal({
  open,
  onClose,
  welcomeDismissed,
  onShowWelcomeAgain,
  onOpenGallery,
}: GuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="guide-modal-backdrop"
      className="ts-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="ts-modal ts-guide-modal">
        <div className="ts-modal-header">
          <div>
            <h2 id="guide-modal-title" className="ts-modal-title">
              How TypeSpecimen Helps
            </h2>
            <div className="ts-modal-subtitle">
              A 3-step typography workflow for graphic designers, UI/UX teams, and developers
            </div>
          </div>

          <button
            id="btn-close-guide"
            type="button"
            className="ts-icon-btn"
            onClick={onClose}
            aria-label="Close guide"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
        </div>

        <div className="ts-guide-body">
          <div className="ts-guide-section-label">3-Step Workflow</div>
          <div className="ts-guide-steps">
            <div className="ts-guide-step">
              <div className="ts-guide-step-icon" aria-hidden="true">
                <LayoutGrid size={15} strokeWidth={1.7} />
              </div>
              <div>
                <div className="ts-guide-step-title">1. Pick a Pairing</div>
                <p>
                  Filter 44 curated pairings by design trend in the sidebar or
                  compare live specimens by font anatomy in the Gallery.
                </p>
              </div>
            </div>

            <div className="ts-guide-step">
              <div className="ts-guide-step-icon" aria-hidden="true">
                <SlidersHorizontal size={15} strokeWidth={1.7} />
              </div>
              <div>
                <div className="ts-guide-step-title">2. Tune &amp; Preview</div>
                <p>
                  Adjust weights, tracking, and responsive clamp() sizing while
                  testing Hero, Article, and UI Cards at any breakpoint.
                </p>
              </div>
            </div>

            <div className="ts-guide-step">
              <div className="ts-guide-step-icon" aria-hidden="true">
                <Code2 size={15} strokeWidth={1.7} />
              </div>
              <div>
                <div className="ts-guide-step-title">3. Export or Download</div>
                <p>
                  Click any font chip to download from Google Fonts for Figma or
                  Illustrator, or copy production CSS &amp; Tailwind tokens.
                </p>
              </div>
            </div>
          </div>

          <div className="ts-guide-section-label">Built For</div>
          <div className="ts-guide-roles">
            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Palette size={15} strokeWidth={1.7} />
                <span>Graphic Designers</span>
              </div>
              <p>
                Explore trend-curated pairings across Luxury, Swiss, Poster,
                Brand, and Publishing styles, shortlist favorites, and grab
                Google Fonts for print or brand decks.
              </p>
            </div>

            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Layers size={15} strokeWidth={1.7} />
                <span>UI / UX Designers</span>
              </div>
              <p>
                Verify heading and body hierarchy across real Hero sections,
                long-form Articles, and UI Cards in both Light and Dark themes
                across Desktop, Tablet, and Mobile widths.
              </p>
            </div>

            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Code2 size={15} strokeWidth={1.7} />
                <span>Frontend Developers</span>
              </div>
              <p>
                Dial in fluid CSS clamp() scales with live computed pixel
                readouts, preview GSAP ScrollTrigger reveals, and export clean
                CSS variables or Tailwind config in one click.
              </p>
            </div>
          </div>

          <div className="ts-guide-section-label">Shortcuts &amp; Tips</div>
          <ul className="ts-guide-tips">
            <li>
              <Keyboard size={14} strokeWidth={1.7} />
              <span>
                Press <strong>/</strong> to focus pairing search,{' '}
                <strong>↑ / ↓</strong> to cycle pairings, and{' '}
                <strong>Esc</strong> to close modals or drawers.
              </span>
            </li>
            <li>
              <MonitorSmartphone size={14} strokeWidth={1.7} />
              <span>
                Click the live viewport readout pill (e.g.{' '}
                <strong>Desktop</strong>) in the canvas toolbar to cycle
                Desktop, Tablet, and Mobile breakpoints.
              </span>
            </li>
            <li>
              <Bookmark size={14} strokeWidth={1.7} />
              <span>
                Bookmark pairings in the sidebar or Gallery to compare your
                shortlist under <strong>Saved</strong>.
              </span>
            </li>
          </ul>
        </div>

        <div className="ts-guide-footer">
          {welcomeDismissed ? (
            <button
              id="btn-restore-welcome"
              type="button"
              className="ts-link-btn"
              onClick={() => {
                onShowWelcomeAgain();
                onClose();
              }}
            >
              Show quick-start strip again
            </button>
          ) : (
            <span className="ts-guide-footer-note">
              44 pairings · 59 Google Fonts · Zero sign-up
            </span>
          )}

          <div className="ts-guide-footer-actions">
            <button
              type="button"
              className="ts-welcome-primary"
              onClick={() => {
                onOpenGallery();
                onClose();
              }}
            >
              Browse Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

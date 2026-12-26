import {
  Bookmark,
  Code2,
  Layers,
  MonitorSmartphone,
  Palette,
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
              About TypeSpecimen
            </h2>
            <div className="ts-modal-subtitle">
              What it is, who it helps, and how to get the most out of it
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
          <p className="ts-guide-intro">
            <strong>TypeSpecimen</strong> is an interactive typography playground
            that helps you choose confident font pairings, preview them in realistic
            interfaces instead of static screenshots, and turn optical tweaks into
            clean production tokens.
          </p>

          <div className="ts-guide-section-label">Who it helps</div>
          <div className="ts-guide-roles">
            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Palette size={15} strokeWidth={1.7} />
                <span>Graphic Designers</span>
              </div>
              <p>
                Explore 44 trend-curated pairings across Luxury, Swiss, Poster,
                Brand, and Publishing styles, shortlist favorites, and click any
                font chip to download it directly from Google Fonts for Figma,
                Illustrator, or InDesign.
              </p>
            </div>

            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Layers size={15} strokeWidth={1.7} />
                <span>UI / UX Designers</span>
              </div>
              <p>
                Verify how headings and body copy scale across real Hero sections,
                long-form Articles, and UI Cards—and simulate Desktop, Tablet, and
                Mobile widths in both Light and Dark mode before handoff.
              </p>
            </div>

            <div className="ts-guide-role-card">
              <div className="ts-guide-role-head">
                <Code2 size={15} strokeWidth={1.7} />
                <span>Frontend Developers</span>
              </div>
              <p>
                Dial in responsive CSS <code>clamp()</code> formulas with live
                computed pixel readouts, inspect GSAP ScrollTrigger text reveals,
                and copy production-ready CSS Variables or Tailwind Config in one
                click.
              </p>
            </div>
          </div>

          <div className="ts-guide-section-label">Quick tips</div>
          <ul className="ts-guide-tips">
            <li>
              <MonitorSmartphone size={14} strokeWidth={1.7} />
              <span>
                Use <strong>Desktop / Tablet / Mobile</strong> in the top bar to
                watch fluid <code>clamp()</code> typography and card grids adapt
                live.
              </span>
            </li>
            <li>
              <Bookmark size={14} strokeWidth={1.7} />
              <span>
                Click the <strong>bookmark icon</strong> on any pairing to save a
                shortlist under the <strong>Saved</strong> filter tab.
              </span>
            </li>
            <li>
              <Code2 size={14} strokeWidth={1.7} />
              <span>
                Use <strong>⇄ Swap</strong> in the inspector to instantly test
                inverted heading and body pairings, or edit{' '}
                <strong>Custom Copy</strong> to test your own brand headlines.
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
              Show Quick-Start banner again
            </button>
          ) : (
            <span className="ts-guide-footer-note">
              Free &amp; open for designers and developers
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
              Explore 44 Pairings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

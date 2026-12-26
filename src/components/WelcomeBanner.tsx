import { Code2, LayoutGrid, SlidersHorizontal, X } from 'lucide-react';

interface WelcomeBannerProps {
  onDismiss: () => void;
  onOpenGallery: () => void;
  onOpenGuide: () => void;
}

export function WelcomeBanner({
  onDismiss,
  onOpenGallery,
  onOpenGuide,
}: WelcomeBannerProps) {
  return (
    <section
      id="welcome-banner"
      className="ts-welcome"
      aria-label="Welcome to TypeSpecimen"
    >
      <div className="ts-welcome-top">
        <div className="ts-welcome-copy">
          <div className="ts-welcome-kicker">
            Free Font Pairing &amp; Fluid Typography Studio
          </div>
          <h2 className="ts-welcome-title">
            Find, test, and ship better typography in minutes.
          </h2>
          <p className="ts-welcome-desc">
            Built for <strong>graphic designers</strong>,{' '}
            <strong>UI/UX designers</strong>, and <strong>developers</strong> to
            compare 44 curated Google Font pairings on real layouts, fine-tune
            responsive <code>clamp()</code> scales, and grab fonts or ready-to-use
            CSS &amp; Tailwind code.
          </p>
        </div>

        <button
          id="btn-dismiss-welcome"
          type="button"
          className="ts-icon-btn ts-welcome-close"
          onClick={onDismiss}
          aria-label="Dismiss quick-start guide"
          title="Dismiss (reopen anytime via ? in top bar)"
        >
          <X size={15} strokeWidth={1.8} />
        </button>
      </div>

      <div className="ts-welcome-steps">
        <div className="ts-welcome-step">
          <div className="ts-welcome-step-icon" aria-hidden="true">
            <LayoutGrid size={15} strokeWidth={1.7} />
          </div>
          <div>
            <div className="ts-welcome-step-title">1. Pick a Pairing</div>
            <p className="ts-welcome-step-text">
              Filter 44 pairings by design trend on the left or compare them side
              by side in the Gallery.
            </p>
          </div>
        </div>

        <div className="ts-welcome-step">
          <div className="ts-welcome-step-icon" aria-hidden="true">
            <SlidersHorizontal size={15} strokeWidth={1.7} />
          </div>
          <div>
            <div className="ts-welcome-step-title">2. Tune &amp; Preview</div>
            <p className="ts-welcome-step-text">
              Adjust weights, spacing, fluid <code>clamp()</code> sizes, and test
              Hero, Article, and UI Cards at any width.
            </p>
          </div>
        </div>

        <div className="ts-welcome-step">
          <div className="ts-welcome-step-icon" aria-hidden="true">
            <Code2 size={15} strokeWidth={1.7} />
          </div>
          <div>
            <div className="ts-welcome-step-title">3. Export or Download</div>
            <p className="ts-welcome-step-text">
              Click any font to download for Figma &amp; Illustrator, or hit{' '}
              <strong>Export Code</strong> for live CSS &amp; Tailwind tokens.
            </p>
          </div>
        </div>
      </div>

      <div className="ts-welcome-actions">
        <button
          id="btn-welcome-gallery"
          type="button"
          className="ts-welcome-primary"
          onClick={onOpenGallery}
        >
          Browse 44 Pairings
        </button>
        <button
          id="btn-welcome-guide"
          type="button"
          className="ts-welcome-secondary"
          onClick={onOpenGuide}
        >
          See how it helps
        </button>
        <button
          id="btn-welcome-got-it"
          type="button"
          className="ts-welcome-dismiss-text"
          onClick={onDismiss}
        >
          Dismiss
        </button>
      </div>
    </section>
  );
}

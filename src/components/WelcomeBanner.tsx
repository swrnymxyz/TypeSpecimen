import { Code2, LayoutGrid, SlidersHorizontal, X } from 'lucide-react';
import type { PreviewLayout } from '../types/typography';

interface WelcomeBannerProps {
  activeLayout: PreviewLayout;
  onDismiss: () => void;
  onPrimaryAction: () => void;
  onOpenGuide: () => void;
}

export function WelcomeBanner({
  activeLayout,
  onDismiss,
  onPrimaryAction,
  onOpenGuide,
}: WelcomeBannerProps) {
  const onGallery = activeLayout === 'gallery';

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
            compare 44 curated Google Font pairings side by side, customize fluid{' '}
            <code>clamp()</code> scales on real layouts, and grab fonts or
            ready-to-use CSS &amp; Tailwind code.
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
              Click any pairing below to open it in the live Hero playground, or
              filter by trend and font style.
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
              Click any font chip to download for Figma &amp; Illustrator, or hit{' '}
              <strong>Export Code</strong> for live CSS &amp; Tailwind tokens.
            </p>
          </div>
        </div>
      </div>

      <div className="ts-welcome-actions">
        <button
          id="btn-welcome-primary"
          type="button"
          className="ts-welcome-primary"
          onClick={onPrimaryAction}
        >
          {onGallery ? 'Open Live Playground' : 'Browse All 44 Pairings'}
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

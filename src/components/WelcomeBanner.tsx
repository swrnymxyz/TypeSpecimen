import { Sparkles, X } from 'lucide-react';

interface WelcomeBannerProps {
  onDismiss: () => void;
  onOpenGuide: () => void;
}

export function WelcomeBanner({
  onDismiss,
  onOpenGuide,
}: WelcomeBannerProps) {
  return (
    <div
      id="welcome-banner"
      className="ts-welcome-strip"
      role="region"
      aria-label="Quick introduction to TypeSpecimen"
    >
      <div className="ts-welcome-strip-main">
        <span className="ts-welcome-strip-icon" aria-hidden="true">
          <Sparkles size={14} strokeWidth={1.8} />
        </span>
        <p className="ts-welcome-strip-text">
          <strong>Font Pairing &amp; Fluid Type Studio</strong> — Compare 44
          Google Font pairings, tune responsive clamp() scales on real layouts,
          and export CSS or Tailwind code.
        </p>
      </div>

      <div className="ts-welcome-strip-actions">
        <button
          id="btn-welcome-guide"
          type="button"
          className="ts-welcome-strip-link"
          onClick={onOpenGuide}
        >
          See how it helps
        </button>

        <button
          id="btn-dismiss-welcome"
          type="button"
          className="ts-welcome-strip-close"
          onClick={onDismiss}
          aria-label="Dismiss welcome strip"
          title="Dismiss (reopen anytime via ?)"
        >
          <X size={14} strokeWidth={1.9} />
        </button>
      </div>
    </div>
  );
}

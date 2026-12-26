import type { SpecimenCopy, TypographyState } from '../../types/typography';

interface UiCardPreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
}

const PRODUCT_PLANS = [
  {
    badge: 'Personal',
    status: 'Free',
    title: 'Starter Kit',
    excerpt:
      'Essential webfont tokens and responsive clamp() rules for portfolios and side projects.',
    specs: [
      { key: 'Formats', val: 'WOFF2' },
      { key: 'Exports', val: 'CSS Variables' },
      { key: 'Projects', val: 'Unlimited' },
    ],
    price: '$0',
    unit: '/mo',
    cta: 'Get Started',
    featured: false,
  },
  {
    badge: 'Recommended',
    status: 'Most Popular',
    title: 'Pro Studio',
    excerpt:
      'Complete variable font weights, Tailwind tokens, and optical spacing presets for product teams.',
    specs: [
      { key: 'Formats', val: 'WOFF2 + Variable' },
      { key: 'Exports', val: 'CSS + Tailwind' },
      { key: 'Seats', val: 'Up to 10' },
    ],
    price: '$29',
    unit: '/mo',
    cta: 'Start Trial',
    featured: true,
  },
  {
    badge: 'Organization',
    status: 'Custom',
    title: 'Enterprise',
    excerpt:
      'Multi-brand type scales, native iOS & web tokens, and automated design-system sync.',
    specs: [
      { key: 'Formats', val: 'Full Source' },
      { key: 'Platforms', val: 'Web, iOS, macOS' },
      { key: 'Support', val: 'Dedicated' },
    ],
    price: '$99',
    unit: '/mo',
    cta: 'Contact',
    featured: false,
  },
];

export function UiCardPreview({ copy, typography }: UiCardPreviewProps) {
  return (
    <section className="ts-preview-inner" aria-label="UI card grid specimen">
      <div className="ts-cards-header">
        <div>
          <div className="spec-eyebrow" style={{ marginBottom: 6 }}>
            {copy.kicker}
          </div>
          <h1 className="spec-heading ts-cards-title">
            {typography.heading.family} + {typography.body.family}
          </h1>
        </div>
        <span className="ts-cards-sub">Component hierarchy preview</span>
      </div>

      <div className="ts-cards-grid">
        {PRODUCT_PLANS.map((card) => (
          <article key={card.title} className="ts-ui-card">
            <div>
              <div className="ts-card-top-row">
                <span className="ts-card-badge">{card.badge}</span>
                <span className="ts-card-status">{card.status}</span>
              </div>

              <h2 className="spec-heading ts-card-heading">{card.title}</h2>
              <p className="spec-body ts-card-excerpt">{card.excerpt}</p>

              <div className="ts-card-specs">
                {card.specs.map((spec) => (
                  <div key={spec.key} className="ts-card-spec-row">
                    <span className="ts-card-spec-key">{spec.key}</span>
                    <span className="ts-card-spec-val">{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ts-card-footer">
              <div className="ts-card-price">
                {card.price}
                <span>{card.unit}</span>
              </div>
              <button
                type="button"
                className={`ts-card-cta${card.featured ? ' is-featured' : ''}`}
              >
                {card.cta}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

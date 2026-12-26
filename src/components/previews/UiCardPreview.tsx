import type { SpecimenCopy, TypographyState } from '../../types/typography';

interface UiCardPreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
}

const SPECIMEN_EDITIONS = [
  {
    index: '01',
    badge: 'Foundry License',
    title: 'Editorial Web Kit',
    excerpt:
      'Variable WOFF2 cuts tuned for crisp retina rendering, optical sizing, and fluid clamp() hierarchies.',
    specs: [
      { key: 'Format', val: 'WOFF2 / Variable' },
      { key: 'Languages', val: 'Latin Extended' },
      { key: 'Pageviews', val: 'Up to 250k / mo' },
    ],
    price: '$140',
    unit: 'once',
    cta: 'Select Kit',
    featured: false,
  },
  {
    index: '02',
    badge: 'Studio Complete',
    title: 'Print & Digital Suite',
    excerpt:
      'Full desktop OTF and webfont family engineered for monographs, design systems, and flagship products.',
    specs: [
      { key: 'Format', val: 'OTF + WOFF2' },
      { key: 'OpenType', val: 'Ligatures, Tabular' },
      { key: 'Seats', val: 'Up to 10 designers' },
    ],
    price: '$320',
    unit: 'once',
    cta: 'Acquire Suite',
    featured: true,
  },
  {
    index: '03',
    badge: 'Enterprise',
    title: 'Global Brand System',
    excerpt:
      'Unlimited web, native app embedding, and bespoke kerning tables tailored to multi-market editorial teams.',
    specs: [
      { key: 'Format', val: 'Full Source + SDK' },
      { key: 'Embedding', val: 'iOS, Android, Web' },
      { key: 'Support', val: 'Direct Foundry' },
    ],
    price: '$980',
    unit: 'year',
    cta: 'Inquire',
    featured: false,
  },
];

export function UiCardPreview({ copy, typography }: UiCardPreviewProps) {
  return (
    <section className="ts-preview-inner" aria-label="UI card grid specimen">
      <div className="ts-cards-header">
        <div>
          <div className="spec-eyebrow" style={{ marginBottom: 8 }}>
            {copy.kicker}
          </div>
          <h1 className="spec-heading ts-cards-title">
            Interface Hierarchy · {typography.heading.family} +{' '}
            {typography.body.family}
          </h1>
        </div>
        <span className="ts-hero-folio">3-TIER COMPONENT SCALE</span>
      </div>

      <div className="ts-cards-grid">
        {SPECIMEN_EDITIONS.map((card) => (
          <article key={card.index} className="ts-ui-card">
            <div>
              <div className="ts-card-top-row">
                <span className="ts-card-badge">{card.badge}</span>
                <span className="ts-card-index">/{card.index}</span>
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
                <span>/{card.unit}</span>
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

import type { SpecimenCopy, TypographyState } from '../../types/typography';

interface ArticlePreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
}

export function ArticlePreview({ copy, typography }: ArticlePreviewProps) {
  return (
    <article className="ts-preview-inner" aria-label="Editorial article specimen">
      <div className="ts-article-wrap">
        <div className="ts-article-category">
          <span className="ts-article-rule" aria-hidden="true" />
          <span className="spec-eyebrow">{copy.kicker}</span>
        </div>

        <h1 className="spec-heading ts-article-title">
          {copy.headlineStart}{' '}
          {copy.headlineAccent && (
            <em className="ts-hero-accent">{copy.headlineAccent}</em>
          )}{' '}
          {copy.headlineEnd}
        </h1>

        <p className="spec-body ts-article-deck">{copy.subhead}</p>

        <div className="ts-article-byline">
          <div>
            By <span className="ts-article-author">Clara Lindholm</span> ·{' '}
            <span>Zurich &amp; Kyoto</span>
          </div>
          <div>December 2026 · 6 min read</div>
        </div>

        <div className="spec-body ts-article-prose">
          <p className="ts-dropcap">{copy.bodyLead}</p>

          <p>
            Pairing <strong>{typography.heading.family}</strong> with{' '}
            <strong>{typography.body.family}</strong> creates deliberate structural
            tension between voice and utility. As explored in classic{' '}
            <a
              href="#specimen-waterfall"
              className="ts-inline-link"
            >
              Swiss grid monographs
            </a>
            , optical sizing is never merely mathematical — line length, x-height,
            and negative space around each hairline rule carry equal weight.
          </p>

          <blockquote className="ts-pullquote">
            <p className="spec-heading ts-pullquote-text">
              &ldquo;Legibility is a quiet agreement between the letterform, the
              column measure, and the reader&rsquo;s eye.&rdquo;
            </p>
            <cite className="ts-pullquote-cite">
              Notes on Typographic Proportion · Vol. IV
            </cite>
          </blockquote>

          <p>{copy.bodySecond}</p>
        </div>
      </div>
    </article>
  );
}

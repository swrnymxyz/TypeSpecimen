import type { SpecimenCopy, TypographyState } from '../../types/typography';

interface ArticlePreviewProps {
  copy: SpecimenCopy;
  typography: TypographyState;
}

export function ArticlePreview({ copy, typography }: ArticlePreviewProps) {
  return (
    <article className="ts-preview-inner" aria-label="Article specimen">
      <div className="ts-article-wrap">
        <div className="ts-article-category">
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
          <span className="ts-article-author">Design Engineering</span>
          <span>5 min read</span>
        </div>

        <div className="spec-body ts-article-prose">
          <p className="ts-dropcap">{copy.bodyLead}</p>

          <p>
            Combining <strong>{typography.heading.family}</strong> for headlines
            with <strong>{typography.body.family}</strong> for body text keeps
            hierarchy clear across both long-form reading and dense interface
            screens. You can compare every step directly in the{' '}
            <a href="#specimen-waterfall" className="ts-inline-link">
              live type scale
            </a>{' '}
            below.
          </p>

          <blockquote className="ts-pullquote">
            <p className="spec-heading ts-pullquote-text">
              &ldquo;When typography is tuned well, the interface disappears and
              only the content remains.&rdquo;
            </p>
            <cite className="ts-pullquote-cite">Human Interface Principles</cite>
          </blockquote>

          <p>{copy.bodySecond}</p>
        </div>
      </div>
    </article>
  );
}

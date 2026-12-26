import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RotateCw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { PreviewLayout, TypographyState } from '../types/typography';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealDemoProps {
  typography: TypographyState;
  activeLayout: PreviewLayout;
}

const LINE_MASK_LINES = [
  'Restraint gives',
  'every letterform room',
  'to resonate.',
];

const WORD_REVEAL_TEXT =
  'In editorial choreography, motion follows typographic hierarchy: lines emerge from clean baselines, sentences settle without bounce, and italic emphasis arrives as a quiet pause.';

export function ScrollRevealDemo({
  typography,
  activeLayout,
}: ScrollRevealDemoProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: false,
          toggleActions: 'play none none none',
        },
      });

      // 1. Staggered line mask reveal
      tl.fromTo(
        '.ts-line-inner',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.82,
          stagger: 0.11,
          ease: 'power4.out',
        },
        0
      );

      // 2. Subtle fade-up word reveal
      tl.fromTo(
        '.ts-word-token',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.02,
          ease: 'power3.out',
        },
        0.28
      );

      // 3. Hairline rule + italic emphasis sweep
      tl.fromTo(
        '.ts-sweep-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.72,
          ease: 'power3.inOut',
        },
        0.52
      );

      tl.fromTo(
        '.ts-sweep-prefix',
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power2.out',
        },
        0.64
      );

      tl.fromTo(
        '.ts-sweep-italic',
        {
          opacity: 0,
          x: -14,
          clipPath: 'inset(0 100% 0 0)',
        },
        {
          opacity: 1,
          x: 0,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.78,
          ease: 'power3.out',
        },
        0.74
      );

      timelineRef.current = tl;
    }, sectionRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, []);

  // Refresh ScrollTrigger positions whenever preview layout height changes
  useEffect(() => {
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);
    return () => window.clearTimeout(id);
  }, [activeLayout]);

  const handleReplay = () => {
    if (timelineRef.current) {
      timelineRef.current.restart(true);
    }
  };

  const words = WORD_REVEAL_TEXT.split(' ');

  return (
    <section
      id="scroll-reveal-demo"
      ref={sectionRef}
      className="ts-reveal-section"
      aria-labelledby="reveal-demo-title"
    >
      <div className="ts-reveal-header">
        <div>
          <div className="ts-lower-kicker">03 / GSAP ScrollTrigger Choreography</div>
          <h2 id="reveal-demo-title" className="ts-lower-title">
            Editorial Text Reveal Studies
          </h2>
        </div>

        <button
          id="btn-replay-reveal"
          type="button"
          className="ts-replay-btn"
          onClick={handleReplay}
        >
          <RotateCw size={13} strokeWidth={1.6} />
          <span>Replay Animation</span>
        </button>
      </div>

      {/* Study A: Staggered Line Mask Reveal */}
      <div className="ts-reveal-study">
        <div className="ts-study-label">Study A · Staggered Line Mask Reveal</div>
        <div className="spec-heading ts-reveal-headline">
          {LINE_MASK_LINES.map((line) => (
            <span key={line} className="ts-line-mask">
              <span className="ts-line-inner">{line}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Study B: Subtle Fade-Up Word Reveal */}
      <div className="ts-reveal-study">
        <div className="ts-study-label">Study B · Staggered Word Fade-Up</div>
        <p className="spec-body ts-word-reveal-paragraph">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className="ts-word-token">
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Study C: Italic Emphasis Sweep */}
      <div className="ts-reveal-study">
        <div className="ts-study-label">Study C · Hairline Rule &amp; Italic Emphasis Sweep</div>
        <div className="ts-italic-sweep-wrap">
          <div className="ts-sweep-rule" aria-hidden="true" />
          <div className="spec-heading ts-sweep-line">
            <span className="ts-sweep-prefix">
              {typography.heading.family} paired with {typography.body.family} —{' '}
            </span>
            <em className="ts-sweep-italic">composed for enduring legibility.</em>
          </div>
        </div>
      </div>
    </section>
  );
}

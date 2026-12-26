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
  'Smooth motion brings',
  'typography to life',
  'without distraction.',
];

const WORD_REVEAL_TEXT =
  'Subtle scroll choreography guides focus naturally—lines rise cleanly into view, words settle smoothly, and accents highlight key ideas.';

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

      tl.fromTo(
        '.ts-line-inner',
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.78,
          stagger: 0.1,
          ease: 'power4.out',
        },
        0
      );

      tl.fromTo(
        '.ts-word-token',
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.02,
          ease: 'power3.out',
        },
        0.26
      );

      tl.fromTo(
        '.ts-sweep-rule',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.68,
          ease: 'power3.inOut',
        },
        0.48
      );

      tl.fromTo(
        '.ts-sweep-prefix',
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        0.58
      );

      tl.fromTo(
        '.ts-sweep-italic',
        {
          opacity: 0,
          x: -12,
          clipPath: 'inset(0 100% 0 0)',
        },
        {
          opacity: 1,
          x: 0,
          clipPath: 'inset(0 0% 0 0)',
          duration: 0.72,
          ease: 'power3.out',
        },
        0.68
      );

      timelineRef.current = tl;
    }, sectionRef);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, []);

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
          <h2 id="reveal-demo-title" className="ts-lower-title">
            Scroll Motion
          </h2>
          <div className="ts-reveal-subtitle">
            GSAP ScrollTrigger text reveal previews
          </div>
        </div>

        <button
          id="btn-replay-reveal"
          type="button"
          className="ts-replay-btn"
          onClick={handleReplay}
        >
          <RotateCw size={13} strokeWidth={1.8} />
          <span>Replay</span>
        </button>
      </div>

      <div className="ts-reveal-study">
        <div className="ts-study-label">Line Reveal</div>
        <div className="spec-heading ts-reveal-headline">
          {LINE_MASK_LINES.map((line) => (
            <span key={line} className="ts-line-mask">
              <span className="ts-line-inner">{line}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="ts-reveal-study">
        <div className="ts-study-label">Word Cadence</div>
        <p className="spec-body ts-word-reveal-paragraph">
          {words.map((word, index) => (
            <span key={`${word}-${index}`} className="ts-word-token">
              {word}
            </span>
          ))}
        </p>
      </div>

      <div className="ts-reveal-study">
        <div className="ts-study-label">Emphasis Sweep</div>
        <div className="ts-italic-sweep-wrap">
          <div className="ts-sweep-rule" aria-hidden="true" />
          <div className="spec-heading ts-sweep-line">
            <span className="ts-sweep-prefix">
              {typography.heading.family} + {typography.body.family} —{' '}
            </span>
            <em className="ts-sweep-italic">built for modern interfaces.</em>
          </div>
        </div>
      </div>
    </section>
  );
}

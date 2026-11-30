import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import universeData from '../data/universe.json';
import { withBase } from '../lib/url';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollStorytelling() {
  const chapters = universeData.storyChapters;
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeChapter = chapters[activeIndex] || chapters[0];

  return (
    <section
      ref={sectionRef}
      id="storytelling"
      className="section section--burgundy"
      aria-labelledby="story-heading"
    >
      <div className="container">
        <div style={{ maxWidth: '720px', marginBottom: 'clamp(2.5rem, 5vw, 4.25rem)' }} data-reveal>
          <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
            PHOTOGRAPHIC STORYTELLING
          </span>
          <h2 id="story-heading" className="display-lg">
            A world of <em>firsts.</em>
          </h2>
          <p className="lead" style={{ marginTop: '0.9rem' }}>
            Scroll through authentic moments across Maharaja Agrasen Global School — where tradition, inquiry, expression and belonging meet every day.
          </p>
        </div>

        <div className="story-grid">
          {/* Narrative Chapters Column */}
          <div className="story-steps">
            {chapters.map((ch, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={ch.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  className={`story-step ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <div className="story-step-header">
                    <span className="story-step-num">{ch.num}</span>
                    <span className="story-step-eyebrow">{ch.eyebrow}</span>
                  </div>
                  <h3 className="display-md" style={{ color: 'var(--warm-ivory)', marginBottom: '0.75rem' }}>
                    {ch.title}
                  </h3>
                  <p style={{ color: 'var(--text-light-muted)', lineHeight: 1.72, fontSize: '0.98rem' }}>
                    {ch.text}
                  </p>

                  {/* Mobile-only inline photo so mobile storytelling is complete without sticky side column */}
                  <figure className="story-mobile-media">
                    <img src={withBase(ch.image)} alt={ch.caption} loading="lazy" />
                    <figcaption>{ch.caption}</figcaption>
                  </figure>
                </article>
              );
            })}
          </div>

          {/* Sticky Desktop Photographic Viewport */}
          <div className="story-sticky-col" aria-live="polite">
            <div className="story-frame">
              {chapters.map((ch, idx) => (
                <img
                  key={ch.num}
                  src={withBase(ch.image)}
                  alt={ch.caption}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`story-frame-img ${idx === activeIndex ? 'is-visible' : ''}`}
                />
              ))}
              <div className="story-frame-overlay">
                <span className="story-frame-count">
                  {activeChapter.num} / 0{chapters.length}
                </span>
                <p className="story-frame-caption">{activeChapter.caption}</p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.15rem', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '0.45rem' }}>
                {chapters.map((ch, idx) => (
                  <button
                    key={ch.num}
                    type="button"
                    aria-label={`View chapter ${ch.num}: ${ch.title}`}
                    aria-pressed={idx === activeIndex}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      width: idx === activeIndex ? '34px' : '12px',
                      height: '6px',
                      borderRadius: '999px',
                      border: 0,
                      background: idx === activeIndex ? 'var(--luminous-gold)' : 'rgba(248, 243, 233, 0.25)',
                      cursor: 'pointer',
                      transition: 'all 0.35s ease',
                    }}
                  />
                ))}
              </div>
              <a href={withBase('/galleries/')} className="editorial-link" style={{ color: 'var(--luminous-gold)' }}>
                <span>Explore all 44 photographs</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .story-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
          align-items: start;
        }
        @media (min-width: 960px) {
          .story-grid {
            grid-template-columns: 0.95fr 1.05fr;
            gap: clamp(2.5rem, 5vw, 5rem);
          }
        }
        .story-steps {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }
        .story-step {
          padding: clamp(1.35rem, 2.5vw, 2rem);
          border-radius: var(--radius-md);
          border: 1px solid rgba(199, 155, 86, 0.2);
          background: rgba(23, 14, 25, 0.42);
          cursor: pointer;
          transition: border-color 0.35s ease, background-color 0.35s ease, transform 0.35s ease;
        }
        .story-step.is-active {
          border-color: var(--luminous-gold);
          background: rgba(23, 14, 25, 0.78);
          box-shadow: 0 22px 50px -24px rgba(0, 0, 0, 0.72);
        }
        .story-step-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.65rem;
        }
        .story-step-num {
          font-family: var(--font-display);
          font-size: 1.25rem;
          color: var(--luminous-gold);
          font-weight: 600;
        }
        .story-step-eyebrow {
          font-size: 0.7rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--antique-gold);
          font-weight: 600;
        }
        .story-mobile-media {
          margin: 1.15rem 0 0;
        }
        .story-mobile-media img {
          width: 100%;
          aspect-ratio: 16 / 10;
          object-fit: cover;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(199, 155, 86, 0.28);
        }
        .story-mobile-media figcaption {
          font-size: 0.8rem;
          color: var(--text-light-subtle);
          margin-top: 0.5rem;
        }
        .story-sticky-col {
          display: none;
        }
        @media (min-width: 960px) {
          .story-mobile-media {
            display: none;
          }
          .story-sticky-col {
            display: block;
            position: sticky;
            top: calc(var(--header-h) + 28px);
          }
        }
        .story-frame {
          position: relative;
          aspect-ratio: 4 / 3;
          border-radius: var(--radius-lg);
          overflow: hidden;
          border: 1px solid var(--gold-hairline-strong);
          background: #170e19;
          box-shadow: 0 32px 72px -24px rgba(0, 0, 0, 0.78);
        }
        .story-frame-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.04);
          transition: opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .story-frame-img.is-visible {
          opacity: 1;
          transform: scale(1);
        }
        .story-frame-overlay {
          position: absolute;
          inset-inline: 0;
          bottom: 0;
          padding: 2.25rem 1.5rem 1.35rem;
          background: linear-gradient(180deg, transparent 0%, rgba(23, 14, 25, 0.88) 100%);
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 1rem;
        }
        .story-frame-count {
          font-family: var(--font-display);
          font-size: 1.35rem;
          color: var(--luminous-gold);
          white-space: nowrap;
        }
        .story-frame-caption {
          font-size: 0.88rem;
          color: var(--warm-ivory);
          text-align: right;
        }
      `}</style>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUpRight, Compass, HeartHandshake } from 'lucide-react';
import universeData from '../data/universe.json';
import { withBase } from '../lib/url';

type AudienceKey = 'parent' | 'child';

export default function AudienceExperience() {
  const [audience, setAudience] = useState<AudienceKey>('parent');
  const [chapterIdx, setChapterIdx] = useState<number>(0);

  const currentAudience = universeData.audienceJourneys[audience];
  const chapter = currentAudience.chapters[chapterIdx] || currentAudience.chapters[0];

  const handleAudienceChange = (next: AudienceKey) => {
    setAudience(next);
    setChapterIdx(0);
  };

  return (
    <section
      id="audience-journeys"
      className="section section--ivory"
      aria-labelledby="audience-heading"
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1.75rem 3rem',
            alignItems: 'end',
            marginBottom: 'clamp(2.25rem, 4vw, 3.5rem)',
          }}
        >
          <div data-reveal>
            <span className="eyebrow" style={{ marginBottom: '0.85rem' }}>
              TWO PERSPECTIVES · ONE SCHOOL
            </span>
            <h2 id="audience-heading" className="display-lg" style={{ color: 'var(--ink-dark)' }}>
              Big dreams.<br />
              <em>Warm beginnings.</em>
            </h2>
          </div>

          <div
            data-reveal
            style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-start' }}
          >
            <p className="lead" style={{ margin: 0 }}>
              {currentAudience.intro}
            </p>
            <div
              role="group"
              aria-label="Choose your perspective"
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: '0.45rem',
                padding: '0.35rem',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--warm-ivory-soft)',
                border: '1px solid var(--warm-ivory-border)',
              }}
            >
              <button
                type="button"
                aria-pressed={audience === 'parent'}
                data-audience-tab="parent"
                onClick={() => handleAudienceChange('parent')}
                className={audience === 'parent' ? 'btn btn--burgundy' : 'btn btn--ghost-dark'}
                style={{
                  minHeight: '40px',
                  padding: '0.5rem 1.15rem',
                  borderColor: audience === 'parent' ? 'transparent' : 'transparent',
                }}
              >
                <HeartHandshake size={15} aria-hidden="true" />
                <span>I&apos;m a Parent</span>
              </button>
              <button
                type="button"
                aria-pressed={audience === 'child'}
                data-audience-tab="child"
                onClick={() => handleAudienceChange('child')}
                className={audience === 'child' ? 'btn btn--burgundy' : 'btn btn--ghost-dark'}
                style={{
                  minHeight: '40px',
                  padding: '0.5rem 1.15rem',
                  borderColor: audience === 'child' ? 'transparent' : 'transparent',
                }}
              >
                <Compass size={15} aria-hidden="true" />
                <span>I&apos;m a Young Explorer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Story Stage */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(1.75rem, 4vw, 3.75rem)',
            alignItems: 'center',
            padding: 'clamp(1.5rem, 3.5vw, 3rem)',
            borderRadius: 'var(--radius-lg)',
            background: '#FFFFFF',
            border: '1px solid var(--warm-ivory-border)',
            boxShadow: '0 24px 60px -34px rgba(84, 35, 46, 0.28)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }} aria-live="polite">
            <span className="eyebrow">{chapter.kicker}</span>
            <h3 className="display-md" style={{ color: 'var(--ink-dark)' }}>
              {chapter.title}
            </h3>
            <p style={{ fontSize: '1.02rem', lineHeight: 1.75, color: 'var(--ink-muted)' }}>
              {chapter.text}
            </p>

            <div style={{ paddingTop: '0.35rem' }}>
              <a href={withBase(chapter.href)} className="editorial-link" style={{ color: 'var(--burgundy)' }}>
                <span>{chapter.cta}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>

            {/* Chapter Selector */}
            <div
              role="group"
              aria-label="Choose a story chapter"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.6rem',
                paddingTop: '1.15rem',
                marginTop: '0.5rem',
                borderTop: '1px solid var(--warm-ivory-border)',
              }}
            >
              {currentAudience.chapters.map((c, idx) => {
                const active = idx === chapterIdx;
                return (
                  <button
                    key={c.num}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setChapterIdx(idx)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.55rem 1rem',
                      borderRadius: 'var(--radius-pill)',
                      border: `1px solid ${active ? 'var(--burgundy)' : 'var(--warm-ivory-border)'}`,
                      background: active ? 'var(--burgundy)' : 'var(--warm-ivory)',
                      color: active ? 'var(--warm-ivory)' : 'var(--ink-dark)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <span style={{ color: active ? 'var(--luminous-gold)' : 'var(--burgundy)' }}>
                      {c.num}
                    </span>
                    <span>{c.kicker.split(' / ')[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <figure
            style={{
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                aspectRatio: '4 / 3',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                border: '1px solid rgba(199, 155, 86, 0.35)',
                background: 'var(--warm-ivory-soft)',
              }}
            >
              <img
                key={`${audience}-${chapterIdx}`}
                src={withBase(chapter.image)}
                alt={chapter.caption}
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.7s ease',
                }}
              />
            </div>
            <figcaption
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                fontSize: '0.82rem',
                color: 'var(--ink-muted)',
              }}
            >
              <span>{chapter.caption}</span>
              <span style={{ fontWeight: 600, color: 'var(--burgundy)', whiteSpace: 'nowrap' }}>
                {chapter.num} / 03
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

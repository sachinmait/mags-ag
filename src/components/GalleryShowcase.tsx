import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import galleriesData from '../data/galleries.json';
import { withBase } from '../lib/url';

interface FlatPhoto {
  src: string;
  alt: string;
  caption: string;
  albumTitle: string;
  category: string;
}

export default function GalleryShowcase() {
  const categories = ['All', 'Campus', 'Cultural', 'Events'];
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visibleAlbums = useMemo(
    () =>
      activeCategory === 'All'
        ? galleriesData.albums
        : galleriesData.albums.filter((a) => a.category === activeCategory),
    [activeCategory]
  );

  const flatPhotos: FlatPhoto[] = useMemo(
    () =>
      visibleAlbums.flatMap((album) =>
        album.photos.map((p) => ({
          ...p,
          albumTitle: album.title,
          category: album.category,
        }))
      ),
    [visibleAlbums]
  );

  useEffect(() => {
    const isOpen = lightboxIdx !== null;
    document.body.style.overflow = isOpen ? 'hidden' : '';
    window.dispatchEvent(new CustomEvent('mags:modal-state', { detail: { open: isOpen } }));
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((i) => (i === null ? null : (i + 1) % flatPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((i) => (i === null ? null : (i - 1 + flatPhotos.length) % flatPhotos.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, flatPhotos.length]);

  const openPhoto = (src: string) => {
    const idx = flatPhotos.findIndex((p) => p.src === src);
    if (idx >= 0) setLightboxIdx(idx);
  };

  const currentPhoto = lightboxIdx !== null ? flatPhotos[lightboxIdx] : null;

  return (
    <div>
      {/* Category Filter Bar */}
      <div
        role="group"
        aria-label="Filter gallery albums by category"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: 'clamp(2rem, 4vw, 3.25rem)',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--warm-ivory-border)',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
          {categories.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIdx(null);
                }}
                className={active ? 'btn btn--burgundy' : 'btn btn--ghost-dark'}
                style={{ minHeight: '40px', padding: '0.45rem 1.15rem' }}
              >
                {cat}
              </button>
            );
          })}
        </div>
        <span style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', fontWeight: 500 }}>
          Showing {visibleAlbums.length} {visibleAlbums.length === 1 ? 'album' : 'albums'} · {flatPhotos.length} authentic photographs
        </span>
      </div>

      {/* Editorial Albums */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(3.25rem, 6vw, 5.25rem)' }}>
        {visibleAlbums.map((album, albumIdx) => (
          <section key={album.id} id={album.id} aria-labelledby={`album-${album.id}`}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '1rem 2rem',
                marginBottom: '1.5rem',
              }}
            >
              <div>
                <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>
                  0{albumIdx + 1} / {album.category}
                </span>
                <h2 id={`album-${album.id}`} className="display-md" style={{ color: 'var(--ink-dark)' }}>
                  {album.title}
                </h2>
              </div>
              <p style={{ maxWidth: '46ch', color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
                {album.description}
              </p>
            </div>

            <div className="mags-editorial-album">
              {album.photos.map((photo, pIdx) => (
                <button
                  key={photo.src}
                  type="button"
                  onClick={() => openPhoto(photo.src)}
                  className={`album-photo-tile ${pIdx === 0 ? 'album-photo-tile--lead' : ''}`}
                  aria-label={`Open photograph: ${photo.alt}`}
                >
                  <img src={withBase(photo.src)} alt={photo.alt} loading="lazy" />
                  <span className="album-photo-caption">{photo.caption}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Accessible Full-Screen Lightbox */}
      {currentPhoto && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photograph viewer: ${currentPhoto.alt}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1400,
            background: 'rgba(15, 8, 17, 0.94)',
            backdropFilter: 'blur(14px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'clamp(1rem, 3vw, 2rem)',
            color: 'var(--warm-ivory)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <div>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--luminous-gold)' }}>
                {currentPhoto.albumTitle} · {lightboxIdx + 1} / {flatPhotos.length}
              </span>
            </div>
            <button
              type="button"
              className="icon-pill-btn menu-trigger-btn"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photograph viewer"
            >
              <X size={16} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              minHeight: 0,
              paddingBlock: '1rem',
            }}
          >
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setLightboxIdx((lightboxIdx - 1 + flatPhotos.length) % flatPhotos.length)}
              aria-label="Previous photograph"
              style={{ flexShrink: 0 }}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>

            <figure style={{ margin: 0, maxWidth: 'min(980px, 78vw)', maxHeight: '74vh', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src={withBase(currentPhoto.src)}
                alt={currentPhoto.alt}
                style={{
                  maxHeight: '66vh',
                  maxWidth: '100%',
                  objectFit: 'contain',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--gold-hairline)',
                }}
              />
              <figcaption style={{ fontSize: '0.94rem', color: 'var(--text-light-muted)', textAlign: 'center' }}>
                {currentPhoto.caption}
              </figcaption>
            </figure>

            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => setLightboxIdx((lightboxIdx + 1) % flatPhotos.length)}
              aria-label="Next photograph"
              style={{ flexShrink: 0 }}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>

          <div style={{ textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-light-subtle)' }}>
            Use ← / → arrow keys to browse photographs · Press Esc to close
          </div>
        </div>
      )}

      <style>{`
        .mags-editorial-album {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
          gap: 0.95rem;
        }
        @media (min-width: 900px) {
          .mags-editorial-album {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
          .album-photo-tile--lead {
            grid-column: span 2;
            grid-row: span 2;
          }
        }
        .album-photo-tile {
          position: relative;
          display: block;
          padding: 0;
          border: 1px solid var(--warm-ivory-border);
          border-radius: var(--radius-md);
          overflow: hidden;
          background: var(--warm-ivory-soft);
          aspect-ratio: 4 / 3;
          cursor: pointer;
          text-align: left;
        }
        .album-photo-tile--lead {
          aspect-ratio: auto;
          min-height: 280px;
        }
        .album-photo-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .album-photo-tile:hover img {
          transform: scale(1.05);
        }
        .album-photo-caption {
          position: absolute;
          inset-inline: 0;
          bottom: 0;
          padding: 1.75rem 0.9rem 0.7rem;
          background: linear-gradient(180deg, transparent 0%, rgba(23, 14, 25, 0.86) 100%);
          color: var(--warm-ivory);
          font-size: 0.8rem;
          font-weight: 500;
          opacity: 0.92;
        }
      `}</style>
    </div>
  );
}

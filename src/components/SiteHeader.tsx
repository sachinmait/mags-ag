import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Compass, Menu, Search, X } from 'lucide-react';
import schoolData from '../data/school.json';
import admissionsData from '../data/admissions.json';
import galleriesData from '../data/galleries.json';
import academicsData from '../data/academics.json';
import leadershipData from '../data/leadership.json';
import resourcesData from '../data/resources.json';
import { withBase } from '../lib/url';

interface Props {
  currentPath: string;
}

interface NavPreviewItem {
  label: string;
  href: string;
  kicker: string;
  summary: string;
  image: string;
}

interface SearchResultItem {
  url: string;
  title: string;
  excerpt: string;
}

const NAV_GROUPS: { title: string; items: NavPreviewItem[] }[] = [
  {
    title: 'Discover MAGS',
    items: [
      {
        label: 'The World of MAGS',
        href: '/',
        kicker: 'HOME · INTERACTIVE UNIVERSE',
        summary: 'Every child is a world of possibilities — begin your interactive journey.',
        image: '/images/school-building.jpg',
      },
      {
        label: 'Our School & Heritage',
        href: '/our-school/',
        kicker: 'FOUNDED UNDER MATES (1998)',
        summary: 'The philosophy of Maharaja Agrasen, our 27-year educational legacy and our motto.',
        image: '/images/new-session-03.jpg',
      },
      {
        label: 'Leadership Messages',
        href: '/leadership/',
        kicker: 'PATRON · CHAIRMAN · PRINCIPAL',
        summary: 'Words of vision and warmth from Dr. Nand Kishore Garg, Er. T.R. Garg and Mrs. Meetu Aggarwal.',
        image: '/images/teachers-day-07.jpg',
      },
      {
        label: 'Campus & Facilities',
        href: '/campus/',
        kicker: 'SECTOR-22, ROHINI',
        summary: 'Library, Computer, Mathematics, Biotechnology & Chemistry Labs, Sports and Cultural spaces.',
        image: '/images/computer-lab-05.jpg',
      },
    ],
  },
  {
    title: 'Learning & School Life',
    items: [
      {
        label: 'Academics & Counselling',
        href: '/academics/',
        kicker: 'CBSE · SCHOLARSHIPS · CARE',
        summary: 'Conceptual clarity beyond textbooks, Merit Scholarships and five-dimension student counselling.',
        image: '/images/computer-lab-02.jpg',
      },
      {
        label: 'School Galleries',
        href: '/galleries/',
        kicker: '44 AUTHENTIC PHOTOGRAPHS',
        summary: 'Explore Computer Lab, Annual Function, Teachers’ Day, New Session, Ram Navami and Inauguration.',
        image: '/images/annual-function-04.jpg',
      },
    ],
  },
  {
    title: 'Admissions & Families',
    items: [
      {
        label: 'Admissions 2027–28',
        href: '/admissions/',
        kicker: 'REGISTRATION OPENS 1 DEC 2026',
        summary: 'Age criteria, 100-point DoE system, interactive point explorer, dates and documents checklist.',
        image: '/images/school-building.jpg',
      },
      {
        label: 'Notices & Downloads',
        href: '/resources/',
        kicker: 'OFFICIAL PDFS & CIRCULARS',
        summary: 'Download the 2027–28 Admissions Guidelines PDF alongside school archive notices.',
        image: '/images/ram-navami-08.jpg',
      },
      {
        label: 'Visit & Contact Us',
        href: '/contact/',
        kicker: 'MON – SAT · 8:00 AM – 2:00 PM',
        summary: '1, Lakhi Ram Park, Opp. Sector-22, Rohini, Delhi – 110086 · +91 89206 65645.',
        image: '/images/inauguration-03.jpg',
      },
      {
        label: 'Search the Site',
        href: '/search/',
        kicker: 'INSTANT LOCAL INDEX',
        summary: 'Search across admissions criteria, facilities, leadership, galleries and school circulars.',
        image: '/images/annual-function-07.jpg',
      },
    ],
  },
];

// Client-side fallback search index (used only in astro dev before Pagefind runs on dist)
const LOCAL_FALLBACK_DOCS: { url: string; title: string; body: string }[] = [
  {
    url: '/admissions/',
    title: 'Admissions 2027–28 — Criteria, 100-Point System & Schedule',
    body: `${admissionsData.intro} Balvatika 1 Nursery LKG UKG Class I 100-point distance 0-1 km 50 points sibling 30 staff 20 EWS DG CWSN 25% December 1 2026 December 28 2026 January 20 2027 February 5 2027 March 12 2027 Birth Certificate Aadhaar Transfer Certificate fees transport`,
  },
  {
    url: '/our-school/',
    title: 'Our School, Heritage & Philosophy',
    body: `${schoolData.motto.full} ${schoolData.heritage.paragraphs.join(' ')} ${schoolData.society.paragraphs.join(' ')} ${schoolData.society.institutions.map((institution) => `${institution.title} ${institution.shortName} ${institution.detail}`).join(' ')} ${schoolData.mission.paragraphs.join(' ')}`,
  },
  {
    url: '/leadership/',
    title: 'Leadership Messages — Patron, Chairman & Principal',
    body: leadershipData.leaders.map((l) => `${l.name} ${l.role} ${l.pullquote} ${l.paragraphs.join(' ')}`).join(' '),
  },
  {
    url: '/academics/',
    title: 'Academics, Scholarships & Five-Dimension Counselling',
    body: `${academicsData.overview.lead} ${academicsData.overview.body} Merit Scholarships Merit-cum-Means Counselling Personal Educational Developmental Social Spiritual Cultural Music Dance Drama CBSE`,
  },
  {
    url: '/campus/',
    title: 'Campus & Facilities — Rohini Sector-22',
    body: academicsData.facilities.map((f) => `${f.title} ${f.summary}`).join(' '),
  },
  {
    url: '/galleries/',
    title: 'School Photo Galleries',
    body: galleriesData.albums.map((a) => `${a.title} ${a.category} ${a.description}`).join(' '),
  },
  {
    url: '/resources/',
    title: 'Notices & Downloads (PDFs)',
    body: resourcesData.documents.map((d) => `${d.title} ${d.category} ${d.summary}`).join(' '),
  },
  {
    url: '/contact/',
    title: 'Visit & Contact Maharaja Agrasen Global School',
    body: `${schoolData.contact.shortAddress} ${schoolData.contact.hours} +91 89206 65645 011-8448186948 Rohini Sector 22 Lakhi Ram Park`,
  },
];

export default function SiteHeader({ currentPath }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activePreview, setActivePreview] = useState<NavPreviewItem>(NAV_GROUPS[0].items[0]);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [searching, setSearching] = useState(false);
  const [engineLabel, setEngineLabel] = useState<'pagefind' | 'local'>('pagefind');

  const searchInputRef = useRef<HTMLInputElement>(null);
  const pagefindRef = useRef<any>(null);

  // Sync Lenis modal lock and body overflow
  useEffect(() => {
    const isAnyModal = menuOpen || searchOpen;
    document.body.style.overflow = isAnyModal ? 'hidden' : '';
    window.dispatchEvent(new CustomEvent('mags:modal-state', { detail: { open: isAnyModal } }));
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, searchOpen]);

  // Keyboard shortcuts (Escape & Cmd/Ctrl+K)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setMenuOpen(false);
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Focus search input & lazy-load Pagefind bundle
  useEffect(() => {
    if (!searchOpen) return;
    const t = window.setTimeout(() => searchInputRef.current?.focus(), 60);

    if (!pagefindRef.current) {
      const pfPath = withBase('/pagefind/pagefind.js');
      import(/* @vite-ignore */ pfPath)
        .then(async (pf) => {
          if (pf && typeof pf.search === 'function') {
            await pf.init?.();
            pagefindRef.current = pf;
            setEngineLabel('pagefind');
          } else {
            setEngineLabel('local');
          }
        })
        .catch(() => {
          setEngineLabel('local');
        });
    }
    return () => window.clearTimeout(t);
  }, [searchOpen]);

  // Execute search query against Pagefind (with local fallback in dev)
  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    let cancelled = false;
    const run = async () => {
      setSearching(true);
      try {
        if (pagefindRef.current) {
          const searchRes = await pagefindRef.current.search(trimmed);
          const items = await Promise.all(
            searchRes.results.slice(0, 8).map(async (r: any) => {
              const d = await r.data();
              return {
                url: withBase(d.url),
                title: d.meta?.title || d.url,
                excerpt: d.excerpt || '',
              };
            })
          );
          if (!cancelled) setResults(items);
        } else {
          const tokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
          const matched = LOCAL_FALLBACK_DOCS.filter((doc) => {
            const hay = `${doc.title} ${doc.body}`.toLowerCase();
            return tokens.every((tk) => hay.includes(tk));
          }).map((doc) => ({
            url: withBase(doc.url),
            title: doc.title,
            excerpt: doc.body.slice(0, 155) + '…',
          }));
          if (!cancelled) setResults(matched);
        }
      } finally {
        if (!cancelled) setSearching(false);
      }
    };

    const timer = window.setTimeout(run, 140);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [query]);

  const isCurrent = (href: string) => {
    const resolved = withBase(href);
    return href === '/' ? currentPath === resolved : currentPath.startsWith(resolved);
  };

  return (
    <>
      <header className="site-header" style={menuOpen ? { visibility: 'hidden' } : undefined}>
        <div className="header-inner">
          <a href={withBase('/')} className="brand-lockup" aria-label="Maharaja Agrasen Global School — Home">
            <span className="brand-crest">
              <img src={withBase('/images/logo.png')} alt="MAGS Crest" width={36} height={36} />
            </span>
            <span className="brand-text">
              <span className="brand-name">
                <span className="brand-name-full">Maharaja Agrasen Global School</span>
                <span className="brand-name-short">MAGS</span>
              </span>
              <span className="brand-sub">
                Rohini, Delhi<span className="brand-sub-motto"> · आत्म दीपो भवः</span>
              </span>
            </span>
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href={withBase('/our-school/')} aria-current={isCurrent('/our-school/') ? 'page' : undefined}>
              Our School
            </a>
            <a href={withBase('/academics/')} aria-current={isCurrent('/academics/') ? 'page' : undefined}>
              Academics
            </a>
            <a href={withBase('/campus/')} aria-current={isCurrent('/campus/') ? 'page' : undefined}>
              Campus
            </a>
            <a href={withBase('/galleries/')} aria-current={isCurrent('/galleries/') ? 'page' : undefined}>
              Galleries
            </a>
            <a
              href={withBase('/admissions/')}
              className="nav-admissions-pill"
              aria-current={isCurrent('/admissions/') ? 'page' : undefined}
            >
              Admissions 2027–28
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-pill-btn"
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(true);
              }}
              aria-label="Search Maharaja Agrasen Global School"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
            >
              <Search size={16} aria-hidden="true" />
              <span className="search-btn-label">Search</span>
            </button>

            <button
              type="button"
              className="icon-pill-btn menu-trigger-btn"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen(true);
              }}
              aria-label="Open full-screen school navigation"
              aria-controls="mags-nav-overlay"
              aria-expanded={menuOpen}
            >
              <Menu size={16} aria-hidden="true" />
              <span>Explore</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Contextual Navigation Overlay */}
      {menuOpen && (
        <div
          id="mags-nav-overlay"
          className="nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Explore Maharaja Agrasen Global School"
        >
          <div className="nav-overlay-bar">
            <a
              href={withBase('/')}
              className="brand-lockup"
              onClick={() => setMenuOpen(false)}
            >
              <span className="brand-crest">
                <img src={withBase('/images/logo.png')} alt="MAGS Crest" width={36} height={36} />
              </span>
              <span className="brand-text">
                <span className="brand-name">The World of MAGS</span>
                <span className="brand-sub">आत्म दीपो भवः — Be your own light</span>
              </span>
            </a>

            <button
              type="button"
              className="icon-pill-btn menu-trigger-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation overlay"
            >
              <X size={17} aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>

          <div className="nav-overlay-body">
            <nav className="nav-overlay-groups" aria-label="Full school directory">
              {NAV_GROUPS.map((group) => (
                <section key={group.title}>
                  <h2 className="nav-group-label">{group.title}</h2>
                  <ul className="nav-group-list">
                    {group.items.map((item) => (
                      <li key={item.href}>
                        <a
                          href={withBase(item.href)}
                          className="nav-overlay-link"
                          onMouseEnter={() => setActivePreview(item)}
                          onFocus={() => setActivePreview(item)}
                          onClick={() => setMenuOpen(false)}
                        >
                          <span>{item.label}</span>
                          <span className="arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </nav>

            <aside className="nav-overlay-preview" aria-live="polite">
              <div className="nav-preview-frame">
                <img src={withBase(activePreview.image)} alt={activePreview.label} />
              </div>
              <div>
                <p className="eyebrow" style={{ marginBottom: '0.6rem' }}>
                  {activePreview.kicker}
                </p>
                <h3 className="display-sm" style={{ marginBottom: '0.55rem', color: 'var(--warm-ivory)' }}>
                  {activePreview.label}
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-light-muted)', marginBottom: '1.1rem' }}>
                  {activePreview.summary}
                </p>
                <a
                  href={withBase(activePreview.href)}
                  className="btn btn--gold"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>Visit Section</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>

          <div className="nav-overlay-meta">
            <span>{schoolData.contact.shortAddress}</span>
            <span>Office Hours: {schoolData.contact.hours}</span>
            <span>Admissions 2027–28: Registration opens 1 December 2026</span>
          </div>
        </div>
      )}

      {/* Instant Pagefind Search Modal */}
      {searchOpen && (
        <div
          className="search-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Maharaja Agrasen Global School"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="search-panel">
            <div className="search-input-row">
              <Search size={18} color="#EAC180" aria-hidden="true" />
              <input
                ref={searchInputRef}
                type="search"
                className="search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search admissions 2027–28, Balvatika, labs, scholarships, notices..."
                aria-label="Search the MAGS website"
              />
              <button
                type="button"
                className="icon-pill-btn"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="search-results-body">
              {!query.trim() && (
                <div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--antique-gold)', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Popular Searches
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                    {['Admissions 2027–28', '100-point system', 'Balvatika', 'Scholarships', 'Computer Laboratory', 'Leadership'].map((term) => (
                      <button
                        key={term}
                        type="button"
                        className="icon-pill-btn"
                        onClick={() => setQuery(term)}
                      >
                        <Compass size={14} aria-hidden="true" />
                        <span>{term}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {query.trim() && searching && (
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.92rem' }}>
                  Searching the World of MAGS...
                </p>
              )}

              {query.trim() && !searching && results.length === 0 && (
                <p style={{ color: 'var(--text-light-muted)', fontSize: '0.92rem' }}>
                  No matching pages found for “{query}”. Try searching for <em>Admissions</em>, <em>Balvatika</em>, <em>Labs</em>, or <em>Leadership</em>.
                </p>
              )}

              {results.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  className="search-result-item"
                  onClick={() => setSearchOpen(false)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.35rem' }}>
                    <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', color: 'var(--warm-ivory)' }}>
                      {item.title}
                    </strong>
                    <ArrowUpRight size={16} color="#C79B56" aria-hidden="true" />
                  </div>
                  <p
                    style={{ fontSize: '0.86rem', color: 'var(--text-light-muted)', lineHeight: 1.55 }}
                    dangerouslySetInnerHTML={{ __html: item.excerpt }}
                  />
                </a>
              ))}

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid rgba(199,155,86,0.16)', fontSize: '0.76rem', color: 'var(--text-light-subtle)' }}>
                <span>Powered locally by {engineLabel === 'pagefind' ? 'Pagefind static index' : 'local site index'}</span>
                <a href={withBase('/search/')} style={{ color: 'var(--luminous-gold)' }} onClick={() => setSearchOpen(false)}>
                  Open full search page →
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

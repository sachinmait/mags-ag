import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search } from 'lucide-react';
import { withBase } from '../lib/url';

interface SearchResult {
  url: string;
  title: string;
  excerpt: string;
}

export default function SearchPageWidget() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const pfRef = useRef<any>(null);

  useEffect(() => {
    const pfPath = withBase('/pagefind/pagefind.js');
    import(/* @vite-ignore */ pfPath)
      .then(async (pf) => {
        if (pf && typeof pf.search === 'function') {
          await pf.init?.();
          pfRef.current = pf;
          setStatus('ready');
        } else {
          setStatus('fallback');
        }
      })
      .catch(() => setStatus('fallback'));
  }, []);

  useEffect(() => {
    const q = query.trim();
    if (!q) {
      setResults([]);
      return;
    }
    let active = true;
    const run = async () => {
      setLoading(true);
      try {
        if (pfRef.current) {
          const res = await pfRef.current.search(q);
          const list = await Promise.all(
            res.results.slice(0, 12).map(async (r: any) => {
              const d = await r.data();
              return {
                url: withBase(d.url),
                title: d.meta?.title || d.url,
                excerpt: d.excerpt || '',
              };
            })
          );
          if (active) setResults(list);
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    const t = window.setTimeout(run, 150);
    return () => {
      active = false;
      window.clearTimeout(t);
    };
  }, [query]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.9rem',
          padding: '0.95rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          background: '#FFFFFF',
          border: '1px solid rgba(84, 35, 46, 0.25)',
          boxShadow: '0 14px 36px -22px rgba(84, 35, 46, 0.28)',
        }}
      >
        <Search size={20} color="#54232E" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Admissions 2027–28, Balvatika, 100-point system, labs, leadership, downloads..."
          aria-label="Search Maharaja Agrasen Global School website"
          style={{
            flex: 1,
            border: 0,
            outline: 'none',
            fontSize: '1.02rem',
            color: 'var(--ink-dark)',
            background: 'transparent',
            minWidth: 0,
          }}
        />
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginRight: '0.35rem' }}>
          Quick topics:
        </span>
        {['Admissions 2027–28', 'Balvatika', '100-point', 'Dr. Nand Kishore Garg', 'Computer Laboratory', 'Scholarships', 'Counselling'].map((term) => (
          <button
            key={term}
            type="button"
            onClick={() => setQuery(term)}
            className="btn btn--ghost-dark"
            style={{ minHeight: '36px', padding: '0.35rem 0.9rem', fontSize: '0.8rem' }}
          >
            {term}
          </button>
        ))}
      </div>

      {status === 'fallback' && (
        <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
          The static Pagefind index activates automatically in the production build (`npm run build`). Use the header Search button for instant preview in development mode.
        </p>
      )}

      {loading && <p style={{ color: 'var(--ink-muted)' }}>Searching...</p>}

      {query.trim() && !loading && status === 'ready' && results.length === 0 && (
        <p style={{ color: 'var(--ink-muted)' }}>
          No results found for “{query}”. Try another term such as <strong>Admissions</strong>, <strong>Rohini</strong>, or <strong>CBSE</strong>.
        </p>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {results.map((r) => (
          <a
            key={r.url}
            href={r.url}
            style={{
              display: 'block',
              padding: '1.35rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              background: '#FFFFFF',
              border: '1px solid var(--warm-ivory-border)',
              transition: 'border-color 0.25s ease, transform 0.25s ease',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '0.45rem' }}>
              <h2 className="display-sm" style={{ color: 'var(--burgundy)' }}>{r.title}</h2>
              <ArrowUpRight size={18} color="#54232E" aria-hidden="true" />
            </div>
            <p
              style={{ fontSize: '0.92rem', color: 'var(--ink-muted)', lineHeight: 1.65 }}
              dangerouslySetInnerHTML={{ __html: r.excerpt }}
            />
          </a>
        ))}
      </div>
    </div>
  );
}

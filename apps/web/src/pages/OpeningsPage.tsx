import { useMemo, useRef, useState } from 'react';
import { formatMoves, getBook, parseMoves, type Opening, type OpeningGroup, type Side, type StringKey } from '@nachess/core';
import { useI18n } from '../i18n/I18nContext';
import { href, navigate } from '../router';

const GROUPS: OpeningGroup[] = ['e4', 'd4', 'flank'];
const MAX_CHIPS = 4;

interface OptionCard {
  icon: string;
  kind: 'learn' | 'practice';
  title: StringKey;
  desc: StringKey;
  cta: StringKey;
  action: () => void;
}

function OpeningCard({ opening }: { opening: Opening }) {
  const { t, l, san } = useI18n();
  const root = parseMoves(opening.roots[opening.roots.length - 1]);
  const extra = opening.lines.length - MAX_CHIPS;
  return (
    <a className="card opening-card" href={href(`/opening/${opening.id}`)}>
      <div className="card-top">
        <span className="eco">{opening.eco}</span>
        <span className="muted small">{t('opening.lines', { count: opening.lines.length })}</span>
      </div>
      <h3>{l(opening.name)}</h3>
      <p className="moves-preview">{formatMoves(root.map(san))}</p>
      <p className="desc">{l(opening.description)}</p>
      <div className="chips">
        {opening.lines.slice(0, MAX_CHIPS).map((line) => (
          <span key={line.id} className="chip">{l(line.name)}</span>
        ))}
        {extra > 0 && <span className="chip more">+{extra}</span>}
      </div>
    </a>
  );
}

export function OpeningsPage({ params }: { params: URLSearchParams }) {
  const { t } = useI18n();
  const book = getBook();
  const side: Side = params.get('side') === 'black' ? 'black' : 'white';
  const [query, setQuery] = useState('');
  const catalogRef = useRef<HTMLElement>(null);

  const totalLines = book.openings.reduce((sum, o) => sum + o.lines.length, 0);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return book.openings;
    return book.openings.filter((o) =>
      [o.name.en, o.name.es, o.eco, ...o.lines.flatMap((li) => [li.name.en, li.name.es])].some((text) =>
        text.toLowerCase().includes(q),
      ),
    );
  }, [book, query]);

  const countBySide = (s: Side) => matches.filter((o) => o.side === s).length;
  const visible = matches.filter((o) => o.side === side);

  const options: OptionCard[] = [
    {
      icon: '📖',
      kind: 'learn',
      title: 'home.study.title',
      desc: 'home.study.desc',
      cta: 'home.study.cta',
      action: () => catalogRef.current?.scrollIntoView({ behavior: 'smooth' }),
    },
    { icon: '🧭', kind: 'learn', title: 'home.explore.title', desc: 'home.explore.desc', cta: 'home.explore.cta', action: () => navigate('/explore') },
    {
      icon: '🎯',
      kind: 'practice',
      title: 'home.replicate.title',
      desc: 'home.replicate.desc',
      cta: 'home.replicate.cta',
      action: () => navigate('/train', { mode: 'replicate' }),
    },
    { icon: '💡', kind: 'practice', title: 'home.guess.title', desc: 'home.guess.desc', cta: 'home.guess.cta', action: () => navigate('/train', { mode: 'guess' }) },
  ];

  return (
    <div className="page">
      <section className="hero">
        <h1>{t('app.tagline')}</h1>
        <p className="hero-sub">
          {t('home.subtitle')} <span className="muted">{t('home.stats', { openings: book.openings.length, lines: totalLines })}</span>
        </p>
      </section>

      <section className="options">
        {options.map((o) => (
          <button key={o.title} type="button" className={`card option-card ${o.kind}`} onClick={o.action}>
            <span className="option-kind">{t(o.kind === 'learn' ? 'home.learn' : 'home.practice')}</span>
            <span className="option-icon" aria-hidden>{o.icon}</span>
            <strong>{t(o.title)}</strong>
            <span className="muted">{t(o.desc)}</span>
            <span className="option-cta">{t(o.cta)} →</span>
          </button>
        ))}
      </section>

      <section className="catalog" ref={catalogRef}>
        <h2>{t('catalog.title')}</h2>

        <div className="toolbar">
          <div className="side-tabs" role="tablist">
            {(['white', 'black'] as const).map((s) => (
              <a
                key={s}
                role="tab"
                aria-selected={s === side}
                className={`side-tab ${s} ${s === side ? 'active' : ''}`}
                href={href('/', { side: s === 'black' ? 'black' : undefined })}
                onClick={(e) => {
                  e.preventDefault();
                  // Replace the hash without jumping back to the top of the page.
                  history.replaceState(null, '', href('/', { side: s === 'black' ? 'black' : undefined }));
                  window.dispatchEvent(new HashChangeEvent('hashchange'));
                }}
              >
                <span className="side-piece" aria-hidden>{s === 'white' ? '♔' : '♚'}</span>
                <span>
                  <strong>{t(s === 'white' ? 'catalog.white' : 'catalog.black')}</strong>
                  <span className="muted small">{t(s === 'white' ? 'catalog.white.desc' : 'catalog.black.desc')}</span>
                </span>
                <span className="count">{countBySide(s)}</span>
              </a>
            ))}
          </div>
          <input
            className="search"
            type="search"
            value={query}
            placeholder={t('filter.search')}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {visible.length === 0 && <p className="muted">{t('filter.empty')}</p>}

        {GROUPS.map((group) => {
          const items = visible.filter((o) => o.group === group);
          if (items.length === 0) return null;
          return (
            <div key={group} className="catalog-group">
              <h3 className="group-title">
                {t(`catalog.${side}.${group}` as StringKey)} <span className="muted small">({items.length})</span>
              </h3>
              <div className="grid">
                {items.map((o) => (
                  <OpeningCard key={o.id} opening={o} />
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}

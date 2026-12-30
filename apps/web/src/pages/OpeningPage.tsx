import { useEffect, useMemo, useState } from 'react';
import { fensAlong, formatMoves, getBook, sanToSquares } from '@nachess/core';
import { Board } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { useBoardKeys } from '../hooks/useBoardKeys';
import { useI18n } from '../i18n/I18nContext';
import { href, navigate } from '../router';

export function OpeningPage({ id, lineParam }: { id: string; lineParam: string | null }) {
  const { t, l, san, locale } = useI18n();
  const book = getBook();
  const opening = book.getOpening(id);
  const lineId = lineParam && opening?.lines.some((li) => li.id === lineParam) ? lineParam : opening?.lines[0]?.id;
  const line = lineId ? book.getLine(lineId) : undefined;
  const [ply, setPly] = useState(0);

  const fens = useMemo(() => (line ? fensAlong(line.moves) : []), [line]);

  useEffect(() => {
    if (line) setPly(line.namedAt);
  }, [line]);

  useBoardKeys(ply, line?.moves.length ?? 0, setPly);

  if (!opening || !line) {
    return (
      <div className="page">
        <a href={href('/')}>{t('opening.back')}</a>
        <p>{t('opening.notFound')}</p>
      </div>
    );
  }

  const lastMove = ply > 0 ? sanToSquares(fens[ply - 1], line.moves[ply - 1]) : null;
  const current = book.displayName(book.identify(line.moves.slice(0, ply)), locale);

  return (
    <div className="page">
      <a className="back" href={href('/', { side: opening.side === 'black' ? 'black' : undefined })}>{t('opening.back')}</a>
      <div className="opening-header">
        <div>
          <h1>{l(opening.name)}</h1>
          <p className="muted">
            <span className="eco">{opening.eco}</span>{' '}
            <span className={`badge ${opening.side}`}>{t(opening.side === 'white' ? 'side.forWhite' : 'side.forBlack')}</span>
          </p>
        </div>
        <p className="lead">{l(opening.description)}</p>
      </div>

      <div className="layout">
        <div className="board-col">
          <Board fen={fens[ply]} orientation={opening.side} lastMove={lastMove} id="study-board" />
          <div className="controls">
            <button type="button" onClick={() => setPly(0)} title={t('controls.start')}>⏮</button>
            <button type="button" onClick={() => setPly(Math.max(0, ply - 1))} title={t('controls.prev')}>◀</button>
            <button type="button" onClick={() => setPly(Math.min(line.moves.length, ply + 1))} title={t('controls.next')}>▶</button>
            <button type="button" onClick={() => setPly(line.moves.length)} title={t('controls.end')}>⏭</button>
          </div>
        </div>

        <div className="side-col">
          <div className="panel">
            <h3>{l(line.name)}</h3>
            {line.idea && <p>{l(line.idea)}</p>}
            <p className="position-name">{current ?? '—'}</p>
            <MoveList moves={line.moves} current={ply} onSelect={setPly} />
            <div className="row">
              <button
                type="button"
                className="btn primary"
                onClick={() => navigate('/train', { mode: 'replicate', opening: opening.id, line: line.id })}
              >
                {t('opening.practice')}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => navigate('/explore', { moves: line.moves.slice(0, ply).join(',') })}
              >
                {t('opening.explore')}
              </button>
            </div>
          </div>

          <div className="panel">
            <h3>{t('opening.lines', { count: opening.lines.length })}</h3>
            <ul className="line-list">
              {opening.lines.map((li) => (
                <li key={li.id}>
                  <a className={li.id === line.id ? 'active' : ''} href={href(`/opening/${opening.id}`, { line: li.id })}>
                    <strong>{l(li.name)}</strong>
                    <span className="moves-preview">{formatMoves(li.moves.map(san))}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


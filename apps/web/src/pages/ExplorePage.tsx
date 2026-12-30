import { useMemo, useState } from 'react';
import { fensAlong, getBook, sanToSquares, tryMove, type Side } from '@nachess/core';
import { Board } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { useBoardKeys } from '../hooks/useBoardKeys';
import { useI18n } from '../i18n/I18nContext';
import { href } from '../router';

function initialMoves(param: string | null): string[] {
  if (!param) return [];
  const moves = param.split(',').filter(Boolean);
  try {
    fensAlong(moves);
    return moves;
  } catch {
    return [];
  }
}

export function ExplorePage({ movesParam }: { movesParam: string | null }) {
  const { t, l, san, locale } = useI18n();
  const book = getBook();
  const [history, setHistory] = useState<string[]>(() => initialMoves(movesParam));
  const [cursor, setCursor] = useState(history.length);
  const [orientation, setOrientation] = useState<Side>('white');

  const moves = history.slice(0, cursor);
  const fens = useMemo(() => fensAlong(history), [history]);
  const fen = fens[cursor];
  const status = useMemo(() => book.status(moves), [book, moves.join(' ')]); // eslint-disable-line react-hooks/exhaustive-deps
  const continuations = useMemo(() => book.continuations(fen), [book, fen]);
  const name = book.displayName(status.identification, locale);
  const lastMove = cursor > 0 ? sanToSquares(fens[cursor - 1], history[cursor - 1]) : null;

  useBoardKeys(cursor, history.length, setCursor);

  const play = (moveSan: string) => {
    if (history[cursor] === moveSan) {
      setCursor(cursor + 1);
    } else {
      setHistory([...moves, moveSan]);
      setCursor(cursor + 1);
    }
  };

  const onMove = (from: string, to: string) => {
    const played = tryMove(fen, from, to);
    if (!played) return false;
    play(played.san);
    return true;
  };

  const reset = () => {
    setHistory([]);
    setCursor(0);
  };

  return (
    <div className="page">
      <h1>{t('explore.title')}</h1>
      <p className="muted">{t('explore.intro')}</p>

      <div className="layout">
        <div className="board-col">
          <Board fen={fen} orientation={orientation} onMove={onMove} lastMove={lastMove} id="explore-board" />
          <div className="controls">
            <button type="button" onClick={() => setCursor(0)} title={t('controls.start')}>⏮</button>
            <button type="button" onClick={() => setCursor(Math.max(0, cursor - 1))} title={t('controls.prev')}>◀</button>
            <button type="button" onClick={() => setCursor(Math.min(history.length, cursor + 1))} title={t('controls.next')}>▶</button>
            <button type="button" onClick={() => setCursor(history.length)} title={t('controls.end')}>⏭</button>
            <button type="button" onClick={() => setOrientation(orientation === 'white' ? 'black' : 'white')} title={t('controls.flip')}>⇅</button>
            <button type="button" onClick={reset} title={t('controls.reset')}>↺</button>
          </div>
        </div>

        <div className="side-col">
          <div className="panel name-panel">
            <p className="position-name big">
              {cursor === 0 ? t('explore.startPosition') : name ?? t('explore.unknown')}
            </p>
            {cursor > 0 && (
              <p className={`status ${status.inBook ? 'ok' : 'warn'}`}>
                {status.inBook
                  ? t('explore.inBook')
                  : t('explore.outOfBook', { move: `${Math.ceil(status.leftBookAt! / 2)}${status.leftBookAt! % 2 === 1 ? '.' : '...'}` })}
              </p>
            )}
            {status.identification?.line?.idea && cursor > 0 && <p>{l(status.identification.line.idea)}</p>}
          </div>

          <div className="panel">
            <h3>{t('explore.bookMoves')}</h3>
            {continuations.length === 0 ? (
              <p className="muted">{t('explore.noBookMoves')}</p>
            ) : (
              <ul className="book-moves">
                {continuations.map((c) => (
                  <li key={c.san}>
                    <button type="button" onClick={() => play(c.san)}>
                      <span className="san">{san(c.san)}</span>
                      <span className="muted small">
                        {book.displayName(c.leadsTo ?? null, locale) ??
                          [...new Set(c.lines.map((li) => l(book.getOpening(li.openingId)!.name)))].join(' · ')}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="panel">
            <h3>{t('explore.moves')}</h3>
            <MoveList moves={history} current={cursor} onSelect={setCursor} />
          </div>

          {status.lines.length > 0 && cursor > 0 && (
            <div className="panel">
              <h3>{t('explore.linesHere')}</h3>
              <ul className="line-list compact">
                {status.lines.map((li) => (
                  <li key={li.id}>
                    <a href={href(`/opening/${li.openingId}`, { line: li.id })}>{book.lineDisplayName(li, locale)}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

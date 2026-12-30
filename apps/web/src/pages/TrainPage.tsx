import { useEffect, useMemo, useState } from 'react';
import {
  createGuessPuzzle,
  createReplicateSession,
  fensAlong,
  filterLines,
  formatMoves,
  getBook,
  isUserTurn,
  judgeMove,
  pickRandom,
  sanToSquares,
  tryMove,
  type Line,
  type Side,
} from '@nachess/core';
import { Board } from '../components/Board';
import { MoveList } from '../components/MoveList';
import { useI18n } from '../i18n/I18nContext';
import { href } from '../router';

type Mode = 'replicate' | 'guess';
type SideChoice = 'auto' | 'white' | 'black' | 'any';

interface Config {
  mode: Mode;
  openingId: string;
  lineId: string;
  side: SideChoice;
  /** Full moves, null = whole line. */
  depth: number | null;
}

interface Feedback {
  kind: 'ok' | 'warn' | 'error' | 'info';
  text: string;
}

const DEPTHS = [3, 4, 5, 6, 8, 10];
const book = getBook();

function linesFor(config: Config): Line[] {
  return filterLines(book, {
    openingIds: config.openingId ? [config.openingId] : undefined,
    lineId: config.lineId || undefined,
  });
}

function resolveSide(choice: SideChoice, line: Line): Side | undefined {
  if (choice === 'white' || choice === 'black') return choice;
  if (choice === 'auto') return book.getOpening(line.openingId)!.side;
  return undefined;
}

/** Name of the position a book move leads to, used for "also theory" feedback. */
function useBookMoveName() {
  const { locale, l } = useI18n();
  return (fen: string, san: string) => {
    const c = book.continuations(fen).find((x) => x.san === san);
    if (!c) return '';
    return book.displayName(c.leadsTo ?? null, locale) ?? l(book.getOpening(c.lines[0].openingId)!.name);
  };
}

function FeedbackBox({ feedback }: { feedback: Feedback | null }) {
  if (!feedback) return <div className="feedback empty" />;
  return <div className={`feedback ${feedback.kind}`}>{feedback.text}</div>;
}

// ───────────────────────────── Replicate ─────────────────────────────

function ReplicateTrainer({ config }: { config: Config }) {
  const { t, l, san } = useI18n();
  const bookMoveName = useBookMoveName();
  const lines = useMemo(() => linesFor(config), [config]);

  const newSession = (excludeId?: string) => {
    const pool = excludeId && lines.length > 1 ? lines.filter((li) => li.id !== excludeId) : lines;
    const line = pickRandom(pool);
    return createReplicateSession(line, resolveSide(config.side, line) ?? 'white', config.depth);
  };

  const [session, setSession] = useState(() => newSession());
  const [ply, setPly] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [hint, setHint] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const fens = useMemo(() => fensAlong(session.moves), [session]);
  const total = session.moves.length;
  const done = ply >= total;
  const userTurn = !done && isUserTurn(session, ply);
  const expected = done ? null : sanToSquares(fens[ply], session.moves[ply]);

  // The opponent plays the book reply automatically.
  useEffect(() => {
    if (done || userTurn) return;
    const id = window.setTimeout(() => setPly((p) => p + 1), ply === 0 ? 500 : 650);
    return () => window.clearTimeout(id);
  }, [done, userTurn, ply]);

  const restart = (next: typeof session) => {
    setSession(next);
    setPly(0);
    setMistakes(0);
    setHint(0);
    setFeedback(null);
  };

  const onMove = (from: string, to: string) => {
    if (!userTurn) return false;
    const played = tryMove(fens[ply], from, to);
    if (!played) return false;
    const verdict = judgeMove(book, fens[ply], session.moves[ply], played.san);
    if (verdict === 'correct') {
      setPly(ply + 1);
      setHint(0);
      setFeedback({ kind: 'ok', text: t('train.correct') });
      return true;
    }
    if (verdict === 'book') {
      setFeedback({ kind: 'warn', text: t('train.bookElsewhere', { move: san(played.san), name: bookMoveName(fens[ply], played.san) }) });
    } else {
      setMistakes((m) => m + 1);
      setFeedback({ kind: 'error', text: t('train.wrong', { move: san(played.san) }) });
    }
    return false;
  };

  const userMoves = session.moves.filter((_, i) => isUserTurn(session, i)).length;
  const lastMove = ply > 0 ? sanToSquares(fens[ply - 1], session.moves[ply - 1]) : null;

  return (
    <div className="layout">
      <div className="board-col">
        <Board
          fen={fens[ply]}
          orientation={session.userSide}
          onMove={onMove}
          movableSide={session.userSide}
          lastMove={lastMove}
          hintSquare={userTurn && hint >= 1 ? expected?.from : null}
          arrows={userTurn && hint >= 2 && expected ? [[expected.from, expected.to, 'rgba(76,175,80,0.8)']] : []}
          id="replicate-board"
        />
        <div className="progress">
          <div className="progress-bar" style={{ width: `${(ply / total) * 100}%` }} />
        </div>
      </div>

      <div className="side-col">
        <div className="panel">
          <p className="muted small">{l(book.getOpening(session.line.openingId)!.name)}</p>
          <h3>{l(session.line.name)}</h3>
          <div className="stats">
            <span>{t('train.youPlay', { side: t(session.userSide === 'white' ? 'side.white' : 'side.black') })}</span>
            <span>{t('train.progress', { current: Math.min(Math.floor(ply / 2) + 1, Math.ceil(total / 2)), total: Math.ceil(total / 2) })}</span>
            <span>{t('train.mistakes')}: {mistakes}</span>
          </div>
        </div>

        {!done ? (
          <div className="panel">
            <p className="turn">{userTurn ? t('train.yourMove') : t('train.computerThinking')}</p>
            <FeedbackBox feedback={hint >= 2 && expected ? { kind: 'info', text: t('train.answerText', { move: san(session.moves[ply]) }) } : feedback} />
            <div className="row">
              <button type="button" className="btn" disabled={!userTurn || hint >= 1} onClick={() => setHint(1)}>
                {t('train.hint')}
              </button>
              <button type="button" className="btn" disabled={!userTurn || hint >= 2} onClick={() => setHint(2)}>
                {t('train.showAnswer')}
              </button>
            </div>
          </div>
        ) : (
          <div className="panel success">
            <h3>{t('train.lineDone')}</h3>
            <p>{t('train.lineDoneStats', { moves: userMoves, mistakes })}</p>
            {session.line.idea && <p className="muted">{l(session.line.idea)}</p>}
            <div className="row">
              <button type="button" className="btn primary" onClick={() => restart({ ...session })}>{t('train.again')}</button>
              {lines.length > 1 && (
                <button type="button" className="btn" onClick={() => restart(newSession(session.line.id))}>{t('train.nextLine')}</button>
              )}
              <a className="btn" href={href(`/opening/${session.line.openingId}`, { line: session.line.id })}>{t('opening.study')}</a>
            </div>
          </div>
        )}

        <div className="panel">
          <MoveList moves={session.moves} current={ply} revealed={ply} />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────── Guess ───────────────────────────────

function GuessTrainer({ config }: { config: Config }) {
  const { t, l, san } = useI18n();
  const bookMoveName = useBookMoveName();
  const lines = useMemo(() => linesFor(config), [config]);

  const newPuzzle = () => {
    const line = pickRandom(lines);
    return createGuessPuzzle([line], { side: resolveSide(config.side, line) });
  };

  const [puzzle, setPuzzle] = useState(newPuzzle);
  const [solved, setSolved] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [streak, setStreak] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const answer = useMemo(() => sanToSquares(puzzle.fen, puzzle.answer)!, [puzzle]);
  const fenAfter = useMemo(() => tryMove(puzzle.fen, answer.from, answer.to)!.fen, [puzzle, answer]);
  const prevFen = useMemo(() => fensAlong(puzzle.history), [puzzle]);
  const lastMove = solved
    ? answer
    : puzzle.history.length > 0
      ? sanToSquares(prevFen[puzzle.history.length - 1], puzzle.history[puzzle.history.length - 1])
      : null;

  const fail = () => {
    if (!attempted) {
      setAttempted(true);
      setScore((s) => ({ ...s, total: s.total + 1 }));
      setStreak(0);
    }
  };

  const onMove = (from: string, to: string) => {
    if (solved) return false;
    const played = tryMove(puzzle.fen, from, to);
    if (!played) return false;
    const verdict = judgeMove(book, puzzle.fen, puzzle.answer, played.san);
    if (verdict === 'correct') {
      if (!attempted) {
        setScore((s) => ({ correct: s.correct + 1, total: s.total + 1 }));
        setStreak((s) => s + 1);
      }
      setSolved(true);
      setFeedback({ kind: 'ok', text: t('train.correct') });
      return true;
    }
    if (verdict === 'book') {
      setFeedback({ kind: 'warn', text: t('train.bookElsewhere', { move: san(played.san), name: bookMoveName(puzzle.fen, played.san) }) });
    } else {
      fail();
      setFeedback({ kind: 'error', text: t('train.wrong', { move: san(played.san) }) });
    }
    return false;
  };

  const reveal = () => {
    fail();
    setSolved(true);
    setFeedback({ kind: 'info', text: t('train.answerText', { move: san(puzzle.answer) }) });
  };

  const next = () => {
    setPuzzle(newPuzzle());
    setSolved(false);
    setAttempted(false);
    setHint(false);
    setFeedback(null);
  };

  const opening = book.getOpening(puzzle.line.openingId)!;

  return (
    <div className="layout">
      <div className="board-col">
        <Board
          fen={solved ? fenAfter : puzzle.fen}
          orientation={puzzle.toMove}
          onMove={onMove}
          movableSide={solved ? undefined : puzzle.toMove}
          lastMove={lastMove}
          hintSquare={!solved && hint ? answer.from : null}
          id="guess-board"
        />
      </div>

      <div className="side-col">
        <div className="panel">
          <div className="stats">
            <span>{t('train.score')}: {score.correct}/{score.total}</span>
            <span>{t('train.streak')}: {streak} 🔥</span>
          </div>
        </div>
        <div className="panel">
          <p className="muted small">{l(opening.name)}</p>
          <h3>{l(puzzle.line.name)}</h3>
          <p className="turn">
            {t('train.findMove')} — {t('side.toMove', { side: t(puzzle.toMove === 'white' ? 'side.white' : 'side.black') })}
          </p>
          <p className="moves-preview">{formatMoves(puzzle.history.map(san)) || '—'}</p>
          <FeedbackBox feedback={feedback} />
          <div className="row">
            {!solved ? (
              <>
                <button type="button" className="btn" disabled={hint} onClick={() => setHint(true)}>{t('train.hint')}</button>
                <button type="button" className="btn" onClick={reveal}>{t('train.showAnswer')}</button>
              </>
            ) : (
              <>
                <button type="button" className="btn primary" onClick={next}>{t('train.nextPuzzle')}</button>
                <a className="btn" href={href(`/opening/${opening.id}`, { line: puzzle.line.id })}>{t('opening.study')}</a>
              </>
            )}
          </div>
        </div>
        <div className="panel">
          <MoveList moves={puzzle.line.moves} current={puzzle.history.length + (solved ? 1 : 0)} revealed={puzzle.history.length + (solved ? 1 : 0)} />
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────── Setup ───────────────────────────────

function TrainSetup({ config, onChange, onStart }: { config: Config; onChange: (c: Config) => void; onStart: () => void }) {
  const { t, l } = useI18n();
  const opening = config.openingId ? book.getOpening(config.openingId) : undefined;
  const available = linesFor(config).length;

  return (
    <div className="setup">
      <div className="mode-cards">
        {(['replicate', 'guess'] as const).map((mode) => (
          <button
            key={mode}
            type="button"
            className={`card mode-card ${config.mode === mode ? 'active' : ''}`}
            onClick={() => onChange({ ...config, mode })}
          >
            <strong>{t(`train.mode.${mode}`)}</strong>
            <span className="muted">{t(`train.mode.${mode}.desc`)}</span>
          </button>
        ))}
      </div>

      <div className="panel form">
        <label>
          <span>{t('train.opening')}</span>
          <select value={config.openingId} onChange={(e) => onChange({ ...config, openingId: e.target.value, lineId: '' })}>
            <option value="">{t('train.anyOpening')}</option>
            {book.openings.map((o) => (
              <option key={o.id} value={o.id}>{l(o.name)}</option>
            ))}
          </select>
        </label>
        <label>
          <span>{t('train.line')}</span>
          <select value={config.lineId} disabled={!opening} onChange={(e) => onChange({ ...config, lineId: e.target.value })}>
            <option value="">{t('train.randomLine')}</option>
            {opening?.lines.map((li) => (
              <option key={li.id} value={li.id}>{l(li.name)}</option>
            ))}
          </select>
        </label>
        <label>
          <span>{t('train.side')}</span>
          <select value={config.side} onChange={(e) => onChange({ ...config, side: e.target.value as SideChoice })}>
            <option value="auto">{t('train.side.auto')}</option>
            <option value="white">{t('side.white')}</option>
            <option value="black">{t('side.black')}</option>
            {config.mode === 'guess' && <option value="any">{t('train.side.any')}</option>}
          </select>
        </label>
        {config.mode === 'replicate' && (
          <label>
            <span>{t('train.depth')}</span>
            <select
              value={config.depth ?? ''}
              onChange={(e) => onChange({ ...config, depth: e.target.value ? Number(e.target.value) : null })}
            >
              <option value="">{t('train.depth.full')}</option>
              {DEPTHS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
        )}
        {available === 0 && <p className="feedback error">{t('train.noLines')}</p>}
        <button type="button" className="btn primary big" disabled={available === 0} onClick={onStart}>
          {t('train.start')}
        </button>
      </div>
    </div>
  );
}

export function TrainPage({ params }: { params: URLSearchParams }) {
  const { t } = useI18n();
  const initial = (): Config => {
    const openingId = params.get('opening') ?? '';
    const lineId = params.get('line') ?? '';
    return {
      mode: params.get('mode') === 'guess' ? 'guess' : 'replicate',
      openingId: book.getOpening(openingId) ? openingId : '',
      lineId: book.getLine(lineId) ? lineId : '',
      side: 'auto',
      depth: null,
    };
  };
  const [config, setConfig] = useState<Config>(initial);
  const [running, setRunning] = useState(() => Boolean(params.get('line')));
  const [runId, setRunId] = useState(0);

  // Keep sessions stable: only the config at start time matters.
  const [activeConfig, setActiveConfig] = useState<Config>(config);

  const start = () => {
    setActiveConfig(config);
    setRunId((n) => n + 1);
    setRunning(true);
  };

  return (
    <div className="page">
      <div className="page-head">
        <h1>{t('train.title')}</h1>
        {running && (
          <button type="button" className="btn" onClick={() => setRunning(false)}>{t('train.setup')}</button>
        )}
      </div>
      {!running ? (
        <TrainSetup config={config} onChange={setConfig} onStart={start} />
      ) : activeConfig.mode === 'replicate' ? (
        <ReplicateTrainer key={runId} config={activeConfig} />
      ) : (
        <GuessTrainer key={runId} config={activeConfig} />
      )}
    </div>
  );
}

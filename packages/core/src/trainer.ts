import { fensAlong, sideToMove } from './chess';
import type { Book } from './book';
import type { Line, Side } from './types';

export type Rng = () => number;

export function pickRandom<T>(items: readonly T[], rng: Rng = Math.random): T {
  if (items.length === 0) throw new Error('pickRandom: empty list');
  return items[Math.floor(rng() * items.length)];
}

export interface LineFilter {
  openingIds?: string[];
  lineId?: string;
  /** Only openings usually played by this side. */
  side?: Side;
}

export function filterLines(book: Book, filter: LineFilter = {}): Line[] {
  if (filter.lineId) {
    const line = book.getLine(filter.lineId);
    return line ? [line] : [];
  }
  return book.allLines.filter((line) => {
    const opening = book.getOpening(line.openingId)!;
    if (filter.openingIds?.length && !filter.openingIds.includes(opening.id)) return false;
    if (filter.side && opening.side !== filter.side) return false;
    return true;
  });
}

export type MoveVerdict =
  /** The expected move. */
  | 'correct'
  /** Not the expected move, but a known book move from this position. */
  | 'book'
  | 'wrong';

export function judgeMove(book: Book, fenBefore: string, expectedSan: string, playedSan: string): MoveVerdict {
  if (playedSan === expectedSan) return 'correct';
  return book.isBookMove(fenBefore, playedSan) ? 'book' : 'wrong';
}

// ───────────────────────── Replicate mode ─────────────────────────

export interface ReplicateSession {
  line: Line;
  userSide: Side;
  /** Moves to play (the line truncated to the chosen depth). */
  moves: string[];
}

/**
 * Builds a "replicate the line" session.
 * @param maxFullMoves limit in full moves (e.g. 5 = up to move 5), or null for the whole line.
 */
export function createReplicateSession(line: Line, userSide: Side, maxFullMoves: number | null): ReplicateSession {
  const limit = maxFullMoves == null ? line.moves.length : Math.min(line.moves.length, maxFullMoves * 2);
  return { line, userSide, moves: line.moves.slice(0, limit) };
}

export function isUserTurn(session: ReplicateSession, ply: number): boolean {
  return (ply % 2 === 0 ? 'white' : 'black') === session.userSide;
}

// ─────────────────────────── Guess mode ───────────────────────────

export interface GuessPuzzle {
  line: Line;
  /** Moves already played on the board. */
  history: string[];
  fen: string;
  answer: string;
  toMove: Side;
}

export interface GuessOptions {
  /** Only ask moves for this side. */
  side?: Side;
  /** Minimum plies already played (default 2). */
  minPly?: number;
}

export function createGuessPuzzle(lines: readonly Line[], options: GuessOptions = {}, rng: Rng = Math.random): GuessPuzzle {
  const minPly = options.minPly ?? 2;
  const candidates: { line: Line; ply: number }[] = [];
  for (const line of lines) {
    for (let ply = Math.min(minPly, line.moves.length - 1); ply < line.moves.length; ply++) {
      const side: Side = ply % 2 === 0 ? 'white' : 'black';
      if (options.side && options.side !== side) continue;
      candidates.push({ line, ply });
    }
  }
  const { line, ply } = pickRandom(candidates, rng);
  const history = line.moves.slice(0, ply);
  const fen = fensAlong(history)[ply];
  return { line, history, fen, answer: line.moves[ply], toMove: sideToMove(fen) };
}

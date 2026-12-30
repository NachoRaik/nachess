import { Chess } from 'chess.js';

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** Identifies a position regardless of move counters. */
export function positionKey(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}

export function parseMoves(moves: string): string[] {
  return moves.split(/\s+/).filter((m) => m.length > 0 && m !== '|');
}

/** Replays SAN moves from the initial position. Throws on illegal moves. */
export function replay(moves: readonly string[]): Chess {
  const chess = new Chess();
  for (const san of moves) {
    chess.move(san);
  }
  return chess;
}

/** FEN after each ply, index 0 being the initial position. */
export function fensAlong(moves: readonly string[]): string[] {
  const chess = new Chess();
  const fens = [chess.fen()];
  for (const san of moves) {
    chess.move(san);
    fens.push(chess.fen());
  }
  return fens;
}

export interface PlayedMove {
  san: string;
  from: string;
  to: string;
  fen: string;
}

/**
 * Tries to play a move given by squares on the given position.
 * Returns null when illegal. Promotions default to a queen.
 */
export function tryMove(fen: string, from: string, to: string, promotion = 'q'): PlayedMove | null {
  const chess = new Chess(fen);
  try {
    const move = chess.move({ from, to, promotion });
    return { san: move.san, from: move.from, to: move.to, fen: chess.fen() };
  } catch {
    return null;
  }
}

/** Converts a SAN move to its from/to squares on the given position. */
export function sanToSquares(fen: string, san: string): { from: string; to: string } | null {
  const chess = new Chess(fen);
  try {
    const move = chess.move(san);
    return { from: move.from, to: move.to };
  } catch {
    return null;
  }
}

export function legalTargets(fen: string, square: string): string[] {
  const chess = new Chess(fen);
  try {
    // chess.js types squares as a union; the cast keeps the core API string based.
    return chess.moves({ square: square as never, verbose: true }).map((m) => m.to);
  } catch {
    return [];
  }
}

export function sideToMove(fen: string): 'white' | 'black' {
  return fen.split(' ')[1] === 'w' ? 'white' : 'black';
}

/** Formats SAN moves with move numbers: "1. e4 e5 2. Nf3". */
export function formatMoves(moves: readonly string[], startPly = 0): string {
  const parts: string[] = [];
  moves.forEach((san, i) => {
    const ply = startPly + i;
    const number = Math.floor(ply / 2) + 1;
    if (ply % 2 === 0) parts.push(`${number}. ${san}`);
    else if (i === 0) parts.push(`${number}... ${san}`);
    else parts.push(san);
  });
  return parts.join(' ');
}

import { describe, expect, it } from 'vitest';
import {
  Book,
  OPENINGS,
  createGuessPuzzle,
  createReplicateSession,
  filterLines,
  judgeMove,
  localizeSan,
  parseMoves,
  replay,
  START_FEN,
  fensAlong,
} from '../src';

const book = new Book();

describe('opening data', () => {
  it('should contain only legal move sequences', () => {
    // Given / When / Then
    for (const opening of OPENINGS) {
      for (const root of opening.roots) {
        expect(() => replay(parseMoves(root)), `${opening.id} root ${root}`).not.toThrow();
      }
      for (const named of opening.named ?? []) {
        expect(() => replay(parseMoves(named.moves)), `${opening.id} named ${named.moves}`).not.toThrow();
      }
      for (const line of opening.lines) {
        expect(() => replay(parseMoves(line.moves)), line.id).not.toThrow();
      }
    }
  });

  it('should have unique line ids prefixed by their opening id', () => {
    // Given
    const ids = OPENINGS.flatMap((o) => o.lines.map((l) => l.id));

    // Then
    expect(new Set(ids).size).toBe(ids.length);
    for (const opening of OPENINGS) {
      for (const line of opening.lines) expect(line.id.startsWith(`${opening.id}.`)).toBe(true);
    }
  });

  it('should have names and descriptions in every locale', () => {
    for (const opening of OPENINGS) {
      expect(opening.name.en && opening.name.es).toBeTruthy();
      expect(opening.description.en && opening.description.es).toBeTruthy();
      for (const line of opening.lines) expect(line.name.en && line.name.es).toBeTruthy();
    }
  });
});

describe('Book.identify', () => {
  it('should name the Najdorf after 5...a6', () => {
    // Given
    const moves = parseMoves('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6');

    // When
    const id = book.identify(moves);

    // Then
    expect(book.displayName(id, 'en')).toBe('Sicilian Defense: Najdorf Variation');
    expect(book.displayName(id, 'es')).toBe('Defensa Siciliana: Variante Najdorf');
  });

  it('should keep the deepest name when continuing out of book', () => {
    // Given
    const moves = parseMoves('e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 a3');

    // When
    const status = book.status(moves);

    // Then
    expect(status.identification?.line?.id).toBe('sicilian.najdorf');
    expect(status.inBook).toBe(false);
    expect(status.leftBookAt).toBe(11);
  });

  it('should recognize transpositions', () => {
    // Given: QGD reached through 1.c4
    const moves = parseMoves('c4 e6 d4 d5');

    // When
    const id = book.identify(moves);

    // Then
    expect(id?.line?.id).toBe('queens-gambit.declined');
  });

  it('should use common names for generic positions', () => {
    expect(book.displayName(book.identify(['e4']), 'en')).toBe("King's Pawn Opening");
    expect(book.displayName(book.identify(['e4', 'e5']), 'es')).toBe('Juego Abierto');
  });

  it('should identify newly added openings and their lines', () => {
    expect(book.identify(parseMoves('e4 e5 Nc3'))?.opening?.id).toBe('vienna');
    expect(book.identify(parseMoves('d4 Nf6 c4 e6 g3 d5 Bg2 dxc4'))?.line?.id).toBe('catalan.open');
    expect(book.displayName(book.identify(parseMoves('e4 c5 Nf3 Nc6 Bb5')), 'es')).toBe('Defensa Siciliana: Variante Rossolimo');
  });

  it('should return null for the starting position', () => {
    expect(book.identify([])).toBeNull();
  });
});

describe('Book.continuations', () => {
  it('should list the main replies to 1.e4', () => {
    // When
    const sans = book.continuations(fensAlong(['e4'])[1]).map((c) => c.san);

    // Then
    expect(sans).toEqual(expect.arrayContaining(['e5', 'c5', 'e6', 'c6', 'd5', 'd6']));
  });

  it('should include all first moves from the start', () => {
    const sans = book.continuations(START_FEN).map((c) => c.san);
    expect(sans).toEqual(expect.arrayContaining(['e4', 'd4', 'c4']));
  });
});

describe('trainer', () => {
  it('should truncate replicate sessions to the chosen depth', () => {
    // Given
    const line = book.getLine('italian.giuoco-piano')!;

    // When
    const session = createReplicateSession(line, 'white', 3);

    // Then
    expect(session.moves).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5']);
  });

  it('should judge moves as correct, book or wrong', () => {
    // Given
    const fen = fensAlong(parseMoves('e4 e5 Nf3 Nc6'))[4];

    // Then
    expect(judgeMove(book, fen, 'Bc4', 'Bc4')).toBe('correct');
    expect(judgeMove(book, fen, 'Bc4', 'Bb5')).toBe('book');
    expect(judgeMove(book, fen, 'Bc4', 'h3')).toBe('wrong');
  });

  it('should create guess puzzles for the requested side', () => {
    // Given
    const lines = filterLines(book, { openingIds: ['french'] });
    let seed = 0;
    const rng = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);

    // When
    for (let i = 0; i < 20; i++) {
      const puzzle = createGuessPuzzle(lines, { side: 'black' }, rng);

      // Then
      expect(puzzle.toMove).toBe('black');
      expect(puzzle.line.moves[puzzle.history.length]).toBe(puzzle.answer);
    }
  });
});

describe('localizeSan', () => {
  it('should translate piece letters to Spanish', () => {
    expect(localizeSan('Nf3', 'es')).toBe('Cf3');
    expect(localizeSan('Qxd8+', 'es')).toBe('Dxd8+');
    expect(localizeSan('O-O', 'es')).toBe('O-O');
    expect(localizeSan('Bb5', 'en')).toBe('Bb5');
  });
});

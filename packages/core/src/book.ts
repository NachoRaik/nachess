import { Chess } from 'chess.js';
import { COMMON_POSITIONS, OPENINGS } from './data/openings';
import { parseMoves, positionKey } from './chess';
import type { Line, Locale, Localized, NamedPositionDef, Opening, OpeningDef } from './types';

/** Higher rank wins when several names land on the same position. */
const NameRank = { Common: 0, Root: 1, Named: 2, Line: 3 } as const;
type NameRank = (typeof NameRank)[keyof typeof NameRank];

interface NamedPosition {
  rank: NameRank;
  openingId?: string;
  lineId?: string;
  /** Sub-variation name (null for the opening itself). */
  subtitle: Localized | null;
  /** Full name for generic positions without an opening. */
  common?: Localized;
}

export interface Identification {
  opening?: Opening;
  line?: Line;
  subtitle: Localized | null;
  common?: Localized;
  /** Ply at which the identified name was reached. */
  ply: number;
}

export interface Continuation {
  san: string;
  lines: Line[];
  /** Name of the position reached after the move, when known. */
  leadsTo?: Identification;
}

export interface BookStatus {
  identification: Identification | null;
  /** True when the current position appears in some book line. */
  inBook: boolean;
  /** First ply that left the book, if any. */
  leftBookAt: number | null;
  /** Lines that pass through the current position. */
  lines: Line[];
}

function buildLine(openingId: string, def: OpeningDef['lines'][number]): Line {
  const tokens = def.moves.split(/\s+/).filter(Boolean);
  const marker = tokens.indexOf('|');
  const moves = tokens.filter((t) => t !== '|');
  return {
    id: def.id,
    openingId,
    name: def.name,
    idea: def.idea,
    moves,
    namedAt: marker === -1 ? moves.length : marker,
  };
}

export class Book {
  readonly openings: Opening[];
  private readonly openingById = new Map<string, Opening>();
  private readonly lineById = new Map<string, Line>();
  private readonly names = new Map<string, NamedPosition>();
  /** position key -> SAN -> line ids */
  private readonly edges = new Map<string, Map<string, Set<string>>>();
  /** position key -> line ids passing through */
  private readonly nodes = new Map<string, Set<string>>();

  constructor(defs: OpeningDef[] = OPENINGS, common: NamedPositionDef[] = COMMON_POSITIONS) {
    this.openings = defs.map((def) => ({ ...def, lines: def.lines.map((l) => buildLine(def.id, l)) }));

    for (const c of common) {
      this.register(parseMoves(c.moves), { rank: NameRank.Common, subtitle: null, common: c.name });
    }
    for (const opening of this.openings) {
      this.openingById.set(opening.id, opening);
      for (const root of opening.roots) {
        this.register(parseMoves(root), { rank: NameRank.Root, openingId: opening.id, subtitle: null });
      }
      for (const named of opening.named ?? []) {
        this.register(parseMoves(named.moves), { rank: NameRank.Named, openingId: opening.id, subtitle: named.name });
      }
      for (const line of opening.lines) {
        this.lineById.set(line.id, line);
        this.indexLine(line);
        this.register(line.moves.slice(0, line.namedAt), {
          rank: NameRank.Line,
          openingId: opening.id,
          lineId: line.id,
          subtitle: line.name,
        });
      }
    }
  }

  getOpening(id: string): Opening | undefined {
    return this.openingById.get(id);
  }

  getLine(id: string): Line | undefined {
    return this.lineById.get(id);
  }

  get allLines(): Line[] {
    return [...this.lineById.values()];
  }

  /** Identifies the deepest named position along the played moves. */
  identify(moves: readonly string[]): Identification | null {
    return this.status(moves).identification;
  }

  status(moves: readonly string[]): BookStatus {
    const chess = new Chess();
    const keys = [positionKey(chess.fen())];
    for (const san of moves) {
      chess.move(san);
      keys.push(positionKey(chess.fen()));
    }

    let identification: Identification | null = null;
    for (let ply = keys.length - 1; ply >= 1; ply--) {
      const named = this.names.get(keys[ply]);
      if (named) {
        identification = this.toIdentification(named, ply);
        break;
      }
    }

    let leftBookAt: number | null = null;
    for (let ply = 1; ply < keys.length; ply++) {
      if (!this.nodes.has(keys[ply])) {
        leftBookAt = ply;
        break;
      }
    }
    const current = keys[keys.length - 1];
    const lines = [...(this.nodes.get(current) ?? [])].map((id) => this.lineById.get(id)!);
    return { identification, inBook: this.nodes.has(current), leftBookAt, lines };
  }

  /** Book moves available from a position (by FEN). */
  continuations(fen: string): Continuation[] {
    const byMove = this.edges.get(positionKey(fen));
    if (!byMove) return [];
    const result: Continuation[] = [];
    for (const [san, ids] of byMove) {
      const chess = new Chess(fen);
      chess.move(san);
      const named = this.names.get(positionKey(chess.fen()));
      result.push({
        san,
        lines: [...ids].map((id) => this.lineById.get(id)!),
        leadsTo: named ? this.toIdentification(named, 0) : undefined,
      });
    }
    return result.sort((a, b) => b.lines.length - a.lines.length);
  }

  isBookMove(fen: string, san: string): boolean {
    return this.edges.get(positionKey(fen))?.has(san) ?? false;
  }

  /** Human readable name: "Sicilian Defense: Najdorf Variation". */
  displayName(id: Identification | null, locale: Locale): string | null {
    if (!id) return null;
    if (!id.opening) return id.common ? id.common[locale] : null;
    const base = id.opening.name[locale];
    return id.subtitle ? `${base}: ${id.subtitle[locale]}` : base;
  }

  lineDisplayName(line: Line, locale: Locale): string {
    const opening = this.openingById.get(line.openingId)!;
    return `${opening.name[locale]}: ${line.name[locale]}`;
  }

  private toIdentification(named: NamedPosition, ply: number): Identification {
    return {
      opening: named.openingId ? this.openingById.get(named.openingId) : undefined,
      line: named.lineId ? this.lineById.get(named.lineId) : undefined,
      subtitle: named.subtitle,
      common: named.common,
      ply,
    };
  }

  private register(moves: string[], named: NamedPosition): void {
    const chess = new Chess();
    for (const san of moves) chess.move(san);
    const key = positionKey(chess.fen());
    const existing = this.names.get(key);
    if (!existing || named.rank > existing.rank) {
      this.names.set(key, named);
    }
  }

  private indexLine(line: Line): void {
    const chess = new Chess();
    this.addNode(positionKey(chess.fen()), line.id);
    for (const san of line.moves) {
      const before = positionKey(chess.fen());
      chess.move(san);
      let byMove = this.edges.get(before);
      if (!byMove) {
        byMove = new Map();
        this.edges.set(before, byMove);
      }
      let ids = byMove.get(san);
      if (!ids) {
        ids = new Set();
        byMove.set(san, ids);
      }
      ids.add(line.id);
      this.addNode(positionKey(chess.fen()), line.id);
    }
  }

  private addNode(key: string, lineId: string): void {
    let set = this.nodes.get(key);
    if (!set) {
      set = new Set();
      this.nodes.set(key, set);
    }
    set.add(lineId);
  }
}

let defaultBook: Book | null = null;

/** Lazily built shared book with the bundled openings. */
export function getBook(): Book {
  defaultBook ??= new Book();
  return defaultBook;
}

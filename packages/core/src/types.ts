export type Locale = 'en' | 'es';
export type Localized = Record<Locale, string>;
export type Side = 'white' | 'black';
export type OpeningGroup = 'e4' | 'd4' | 'flank';

/**
 * Raw line definition. `moves` is a space separated SAN sequence from the
 * initial position. An optional `|` marks the point from which the line's name
 * applies (e.g. the Najdorf is named after 5...a6). Without a marker, the name
 * applies at the end of the line.
 */
export interface LineDef {
  id: string;
  name: Localized;
  moves: string;
  idea?: Localized;
}

export interface NamedPositionDef {
  moves: string;
  name: Localized;
}

export interface OpeningDef {
  id: string;
  name: Localized;
  eco: string;
  /** Side that usually chooses this opening (default training side). */
  side: Side;
  group: OpeningGroup;
  /** Move sequences that define the opening itself. */
  roots: string[];
  description: Localized;
  /** Extra intermediate names (sub-variations) that are not lines on their own. */
  named?: NamedPositionDef[];
  lines: LineDef[];
}

export interface Line {
  id: string;
  openingId: string;
  name: Localized;
  idea?: Localized;
  moves: string[];
  /** Number of plies after which the line's name applies. */
  namedAt: number;
}

export interface Opening extends Omit<OpeningDef, 'lines'> {
  lines: Line[];
}

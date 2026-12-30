import { useI18n } from '../i18n/I18nContext';

interface MoveListProps {
  moves: string[];
  /** Number of plies currently shown on the board. */
  current: number;
  onSelect?: (ply: number) => void;
  /** Plies after this index are rendered dimmed (e.g. not yet played). */
  revealed?: number;
}

export function MoveList({ moves, current, onSelect, revealed = moves.length }: MoveListProps) {
  const { san } = useI18n();
  const rows: { number: number; white?: number; black?: number }[] = [];
  for (let i = 0; i < moves.length; i += 2) {
    rows.push({ number: i / 2 + 1, white: i, black: i + 1 < moves.length ? i + 1 : undefined });
  }

  const cell = (ply: number | undefined) => {
    if (ply === undefined) return <span className="move-cell" />;
    const hidden = ply >= revealed;
    const active = ply === current - 1;
    return (
      <button
        type="button"
        className={`move-cell ${active ? 'active' : ''} ${hidden ? 'hidden' : ''}`}
        disabled={!onSelect || hidden}
        onClick={() => onSelect?.(ply + 1)}
      >
        {hidden ? '…' : san(moves[ply])}
      </button>
    );
  };

  if (moves.length === 0) return <div className="move-list empty">—</div>;

  return (
    <div className="move-list">
      {rows.map((row) => (
        <div className="move-row" key={row.number}>
          <span className="move-number">{row.number}.</span>
          {cell(row.white)}
          {cell(row.black)}
        </div>
      ))}
    </div>
  );
}

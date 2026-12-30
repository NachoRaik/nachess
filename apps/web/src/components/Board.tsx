import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Chessboard } from 'react-chessboard';
import { legalTargets, sideToMove, type Side } from '@nachess/core';

type Square = string;

export interface BoardProps {
  fen: string;
  orientation: Side;
  /** Called with a candidate move; return true to accept it. Omit for a read-only board. */
  onMove?: (from: Square, to: Square) => boolean;
  /** Restricts which side can be moved (defaults to the side to move). */
  movableSide?: Side;
  lastMove?: { from: Square; to: Square } | null;
  /** Square highlighted as a hint. */
  hintSquare?: Square | null;
  arrows?: [Square, Square, string?][];
  id?: string;
}

const LAST_MOVE_STYLE: CSSProperties = { background: 'rgba(255, 213, 79, 0.45)' };
const SELECTED_STYLE: CSSProperties = { background: 'rgba(100, 180, 255, 0.55)' };
const HINT_STYLE: CSSProperties = { boxShadow: 'inset 0 0 0 4px rgba(76, 175, 80, 0.95)' };
const TARGET_STYLE: CSSProperties = {
  background: 'radial-gradient(circle, rgba(0,0,0,0.25) 22%, transparent 24%)',
};

export function Board({ fen, orientation, onMove, movableSide, lastMove, hintSquare, arrows, id = 'board' }: BoardProps) {
  const [selected, setSelected] = useState<Square | null>(null);
  const turn = sideToMove(fen);
  const canMove = Boolean(onMove) && (!movableSide || movableSide === turn);

  useEffect(() => setSelected(null), [fen]);

  const targets = useMemo(() => (selected ? legalTargets(fen, selected) : []), [fen, selected]);

  const squareStyles = useMemo(() => {
    const styles: Record<string, CSSProperties> = {};
    if (lastMove) {
      styles[lastMove.from] = LAST_MOVE_STYLE;
      styles[lastMove.to] = LAST_MOVE_STYLE;
    }
    if (hintSquare) styles[hintSquare] = { ...styles[hintSquare], ...HINT_STYLE };
    if (selected) styles[selected] = SELECTED_STYLE;
    for (const t of targets) styles[t] = { ...styles[t], ...TARGET_STYLE };
    return styles;
  }, [lastMove, hintSquare, selected, targets]);

  const isOwnPiece = (piece: string | undefined) => Boolean(piece) && piece![0] === (turn === 'white' ? 'w' : 'b');

  const handleSquareClick = (square: Square, piece?: string) => {
    if (!canMove) return;
    if (selected && targets.includes(square)) {
      onMove!(selected, square);
      setSelected(null);
      return;
    }
    setSelected(isOwnPiece(piece) && square !== selected ? square : null);
  };

  return (
    <div className="board">
      <Chessboard
        id={id}
        position={fen}
        boardOrientation={orientation}
        arePiecesDraggable={canMove}
        isDraggablePiece={({ piece }) => canMove && isOwnPiece(piece)}
        onPieceDrop={(from, to) => (canMove ? onMove!(from, to) : false)}
        onSquareClick={(square, piece) => handleSquareClick(square, piece)}
        onPieceDragBegin={() => setSelected(null)}
        autoPromoteToQueen
        animationDuration={200}
        customSquareStyles={squareStyles}
        customArrows={arrows as never}
        customBoardStyle={{ borderRadius: '6px', boxShadow: '0 6px 24px rgba(0,0,0,0.25)' }}
        customDarkSquareStyle={{ backgroundColor: '#7a9a5b' }}
        customLightSquareStyle={{ backgroundColor: '#eeeed2' }}
      />
    </div>
  );
}

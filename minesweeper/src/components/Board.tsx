import type {Board as BoardType} from '../game/types';
import Cell from './Cell';

type Props = {
  board: BoardType;
  onReveal: (r: number, c: number) => void;
  onToggleFlag: (r: number, c: number) => void;
};

export default function Board({board, onReveal, onToggleFlag}: Props) {
  const rows = board.length;
  const cols = board[0].length;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 32px)`,
        gridTemplateRows: `repeat(${rows}, 32px)`,
        gap: 2,
        backgroundColor: '#777',
        padding: 4,
      }}
    >
      {board.map(row =>
        row.map(cell => (
          <Cell
            key={`${cell.r}-${cell.c}`}
            cell={cell}
            onReveal={() => onReveal(cell.r, cell.c)}
            onToggleFlag={() => onToggleFlag(cell.r, cell.c)}
          />
        )),
      )}
    </div>
  );
}

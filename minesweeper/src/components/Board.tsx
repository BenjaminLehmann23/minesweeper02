import type {Board as BoardType} from '../game/types';
import Cell from './cell';
import styles from './board.module.css';

type Props = {
  board: BoardType;
  onReveal: (r: number, c: number) => void;
  onToggleFlag: (r: number, c: number) => void;
};

type BoardStyle = React.CSSProperties & {
  '--cols': number;
  '--rows': number;
};

export default function Board({board, onReveal, onToggleFlag}: Props) {
  const rows = board.length;
  const cols = board[0].length;
  const boardStyle: BoardStyle = {'--cols': cols, '--rows': rows};

  return (
    <div className={styles.board} style={boardStyle}>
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

import type {Board, Cell} from './types';

export function createEmptyBoard(rows: number, cols: number): Board {
  const board: Board = [];
  for (let r = 0; r < rows; r++) {
    const row: Cell[] = [];
    for (let c = 0; c < cols; c++) {
      row.push({r, c, hasMine: false, adjacentMines: 0, state: 'hidden'});
    }
    board.push(row);
  }
  return board;
}

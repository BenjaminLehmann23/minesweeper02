import type {Board} from './types';
import {getNeighbors} from './neighbors';

export function computeAdjacents(board: Board): Board {
  const next = board.map(row => row.map(cell => ({...cell})));

  for (let r = 0; r < next.length; r++) {
    for (let c = 0; c < next[0].length; c++) {
      const cell = next[r][c];
      if (cell.hasMine) {
        cell.adjacentMines = 0;
        continue;
      }
      const count = getNeighbors(next, r, c).reduce((acc, p) => {
        return acc + (next[p.r][p.c].hasMine ? 1 : 0);
      }, 0);
      cell.adjacentMines = count;
    }
  }

  return next;
}

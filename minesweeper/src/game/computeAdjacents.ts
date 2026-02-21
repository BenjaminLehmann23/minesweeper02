import type {Board} from './types';
import {getNeighbors} from './neighbors';

export function computeAdjacents(board: Board): Board {
  const next = board.map(row => row.map(cell => ({...cell})));

  for (let r = 0; r < next.length; r++) {
    for (let c = 0; c < next[0].length; c++) {
      const cell = next[r][c];
      if (cell.hasMine) {
        // if the cell has a mine, you'll not need to show the number of
        // adjacent mines. Setting it to zero here (as below) assumes
        // Cell.adjacentMines is never relied on to provide the *actual*
        // number of adjacent mines as mines can (currently) be
        // placed next to each other, so this value would be wrong. I feel
        // that this could be over optimisation (how long would it really
        // take to calculate the value for mine square as well?)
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

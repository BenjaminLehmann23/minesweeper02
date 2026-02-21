import type {Board} from './types';

export function getNeighbors(board: Board, r: number, c: number) {
  const res: Array<{r: number; c: number}> = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const rr = r + dr;
      const cc = c + dc;
      if (rr < 0 || cc < 0) continue;
      if (rr >= board.length || cc >= board[0].length) continue;
      res.push({r: rr, c: cc});
    }
  }
  return res;
}

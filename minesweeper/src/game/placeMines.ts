import type {Board} from './types';

type Point = {r: number; c: number};

export function placeMines(
  board: Board,
  mineCount: number,
  exclude: Point[], // cells where mines cannot go
): Board {
  const rows = board.length;
  const cols = board[0].length;

  const excludeSet = new Set(exclude.map(p => `${p.r},${p.c}`));

  // Collect all allowed positions
  const candidates: Point[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (!excludeSet.has(`${r},${c}`)) candidates.push({r, c});
    }
  }

  // Fisher-Yates shuffle partially (enough to pick mineCount)
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }

  const next = board.map(row => row.map(cell => ({...cell, hasMine: false})));
  for (let i = 0; i < mineCount; i++) {
    const p = candidates[i];
    next[p.r][p.c].hasMine = true;
  }
  return next;
}

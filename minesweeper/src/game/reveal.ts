import type {Board, GameStatus} from './types';
import {getNeighbors} from './neighbors';

export function clickCell(board: Board, r: number, c: number): Board {
  const start = board[r][c];
  let next = board.slice();

  switch (start.state) {
    case 'flagged':
      break;
    case 'revealed':
      {
        let flaggedNeighbours = 0;
        const nb = getNeighbors(next, r, c);

        nb.forEach(point => {
          const nbCell = next[point.r][point.c];
          flaggedNeighbours += nbCell.state === 'flagged' ? 1 : 0;
        });

        if (start.adjacentMines <= flaggedNeighbours) {
          nb.forEach(point => {
            const nbCell = next[point.r][point.c];
            if (nbCell.state === 'hidden') {
              nbCell.state = 'revealed';
              next = clickCell(next, point.r, point.c);
            }
          });
        }
      }
      break;
    case 'hidden':
      {
        next = next.map(row => row.map(cell => ({...cell})));

        const queue: Array<{r: number; c: number}> = [{r, c}];
        const seen = new Set<string>();

        while (queue.length) {
          const cur = queue.shift()!;
          const key = `${cur.r},${cur.c}`;
          if (seen.has(key)) continue;
          seen.add(key);

          const cell = next[cur.r][cur.c];
          if (cell.state === 'flagged' || cell.state === 'revealed') continue;

          cell.state = 'revealed';

          // Only flood from zero cells (and not mines)
          if (!cell.hasMine && cell.adjacentMines === 0) {
            for (const nb of getNeighbors(next, cur.r, cur.c)) {
              const nbCell = next[nb.r][nb.c];
              if (nbCell.state === 'hidden') queue.push(nb);
            }
          }
        }
      }
      break;
  }

  return next;
}

export function revealAllMines(board: Board): Board {
  return board.map(row =>
    row.map(cell =>
      cell.hasMine ? {...cell, state: 'revealed' as const} : {...cell},
    ),
  );
}

export function flagAllMines(board: Board): Board {
  return board.map(row =>
    row.map(cell =>
      cell.hasMine ? {...cell, state: 'flagged' as const} : {...cell},
    ),
  );
}

export function computeStatus(board: Board, totalMines: number): GameStatus {
  let revealedSafe = 0;
  let exploded = false;

  for (const row of board) {
    for (const cell of row) {
      if (cell.state === 'revealed' && cell.hasMine) exploded = true;
      if (cell.state === 'revealed' && !cell.hasMine) revealedSafe++;
    }
  }

  if (exploded) return 'lost';

  const totalCells = board.length * board[0].length;
  const totalSafe = totalCells - totalMines;

  if (revealedSafe === totalSafe) return 'won';

  return 'playing';
}

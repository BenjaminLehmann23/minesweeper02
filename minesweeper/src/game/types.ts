export type CellState = 'hidden' | 'revealed' | 'flagged';

export type Cell = {
  r: number;
  c: number;
  hasMine: boolean;
  adjacentMines: number; // 0..8
  state: CellState;
};

export type Board = Cell[][];

export type GameStatus = 'ready' | 'playing' | 'won' | 'lost';

export type Difficulty = {
  rows: number;
  cols: number;
  mines: number;
};

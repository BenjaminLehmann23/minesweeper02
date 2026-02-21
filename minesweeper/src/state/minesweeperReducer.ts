import type {Board, Difficulty, GameStatus} from '../game/types';
import {createEmptyBoard} from '../game/createBoard';
import {getNeighbors} from '../game/neighbors';
import {placeMines} from '../game/placeMines';
import {computeAdjacents} from '../game/computeAdjacents';
import {
  computeStatus,
  flagAllMines,
  revealAllMines,
  clickCell,
} from '../game/reveal';

export type GameState = {
  difficulty: Difficulty;
  board: Board;
  status: GameStatus;
  startedAt: number | null;
  endedAt: number | null;
};

export type Action =
  | {type: 'NEW_GAME'; difficulty: Difficulty}
  | {type: 'CLICK'; r: number; c: number}
  | {type: 'TOGGLE_FLAG'; r: number; c: number};

export function makeInitialState(difficulty: Difficulty): GameState {
  return {
    difficulty,
    board: createEmptyBoard(difficulty.rows, difficulty.cols),
    status: 'ready',
    startedAt: null,
    endedAt: null,
  };
}

function toggleFlag(board: Board, r: number, c: number): Board {
  const cell = board[r][c];
  if (cell.state === 'revealed') return board;

  const next = board.map(row => row.map(cell => ({...cell})));
  const cur = next[r][c];
  cur.state = cur.state === 'flagged' ? 'hidden' : 'flagged';
  return next;
}

export function minesweeperReducer(
  state: GameState,
  action: Action,
): GameState {
  const {difficulty} = state;

  switch (action.type) {
    case 'NEW_GAME': {
      return makeInitialState(action.difficulty);
    }

    case 'TOGGLE_FLAG': {
      if (state.status === 'won' || state.status === 'lost') return state;
      return {...state, board: toggleFlag(state.board, action.r, action.c)};
    }

    case 'CLICK': {
      if (state.status === 'won' || state.status === 'lost') return state;

      const clicked = state.board[action.r][action.c];
      if (clicked.state === 'flagged') return state;

      const now = Date.now();

      // First reveal arms the board (first click safe)
      let armedBoard = state.board;
      let startedAt = state.startedAt;

      if (state.status === 'ready') {
        const exclude = [
          {r: action.r, c: action.c},
          ...getNeighbors(state.board, action.r, action.c),
        ];
        armedBoard = computeAdjacents(
          placeMines(state.board, difficulty.mines, exclude),
        );
        startedAt = now;
      }

      let nextBoard = clickCell(armedBoard, action.r, action.c);

      const status = computeStatus(nextBoard, difficulty.mines);
      let endedAt = state.endedAt;

      if (status === 'lost') {
        nextBoard = revealAllMines(nextBoard);
        endedAt = now;
      } else if (status === 'won') {
        nextBoard = flagAllMines(nextBoard);
        endedAt = now;
      }

      return {
        ...state,
        board: nextBoard,
        status,
        startedAt,
        endedAt,
      };
    }

    default:
      return state;
  }
}

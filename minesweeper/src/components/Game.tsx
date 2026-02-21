import {useMinesweeper} from '../state/useMinesweeper';
import type {Difficulty} from '../game/types';
import Board from './Board';

const beginner: Difficulty = {
  rows: 24,
  cols: 24,
  mines: 80,
};

export default function Game() {
  const {state, dispatch} = useMinesweeper(beginner);

  const handleReveal = (r: number, c: number) => {
    dispatch({type: 'CLICK', r, c});
  };

  const handleToggleFlag = (r: number, c: number) => {
    dispatch({type: 'TOGGLE_FLAG', r, c});
  };

  const handleReset = () => {
    dispatch({type: 'NEW_GAME', difficulty: beginner});
  };

  const flagsUsed = state.board
    .flat()
    .filter(cell => cell.state === 'flagged').length;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <h1>Minesweeper</h1>

      <div style={{display: 'flex', gap: 24}}>
        <div>Mines: {state.difficulty.mines - flagsUsed}</div>
        <div>Status: {state.status}</div>
        <button onClick={handleReset}>Reset</button>
      </div>

      <Board
        board={state.board}
        onReveal={handleReveal}
        onToggleFlag={handleToggleFlag}
      />
    </div>
  );
}

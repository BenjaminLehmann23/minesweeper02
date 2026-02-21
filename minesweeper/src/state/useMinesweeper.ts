import {useMemo, useReducer} from 'react';
import type {Difficulty} from '../game/types';
import {makeInitialState, minesweeperReducer} from './minesweeperReducer';

export function useMinesweeper(difficulty: Difficulty) {
  const initial = useMemo(() => makeInitialState(difficulty), [difficulty]);
  const [state, dispatch] = useReducer(minesweeperReducer, initial);

  return {state, dispatch};
}

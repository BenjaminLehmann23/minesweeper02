import React from 'react';
import type {Cell as CellType} from '../game/types';

type Props = {
  cell: CellType;
  onReveal: () => void;
  onToggleFlag: () => void;
};

export default function Cell({cell, onReveal, onToggleFlag}: Props) {
  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onToggleFlag();
  };

  let content: React.ReactNode = null;
  let background = '#bbb';
  let color = '#111'

  if (cell.state === 'revealed') {
    background = '#e0e0e0';
    color = '#888'

    if (cell.hasMine) {
      content = '💣';
      background = '#f8d7da';
    } else if (cell.adjacentMines > 0) {
      content = cell.adjacentMines;
    }
  } else if (cell.state === 'flagged') {
    content = '🚩';
  }

  return (
    <div
      onClick={onReveal}
      onContextMenu={handleRightClick}
      style={{
        width: 32,
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
        cursor: 'pointer',
        userSelect: 'none',
        background,
        color,
        border: '1px solid #888',
      }}
    >
      {content}
    </div>
  );
}

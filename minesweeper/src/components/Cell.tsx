import React from 'react';
import type {Cell as CellType} from '../game/types';
import styles from './cell.module.css';

type Props = {
  cell: CellType;
  onReveal: () => void;
  onToggleFlag: () => void;
};

type CellStyle = React.CSSProperties & {
  '--cell-bg': string;
  '--cell-fg': string;
};

export default function Cell({cell, onReveal, onToggleFlag}: Props) {
  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onToggleFlag();
  };

  let content: React.ReactNode = null;
  const cellStyle: CellStyle = {
    '--cell-bg': '--control-bg',
    '--cell-fg': '--control-fg',
  };

  if (cell.state === 'revealed') {
    cellStyle['--cell-bg'] = '--control-bg-active';

    if (cell.hasMine) {
      content = '💣';
      cellStyle['--cell-bg'] = '--control-bg-alert';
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
      className={styles.cell}
      style={cellStyle}
    >
      {content}
    </div>
  );
}

/*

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
      }}
    >


*/

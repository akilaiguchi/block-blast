import type { Block } from '@/types/game';

const SHAPE_DEFS: { id: string; shape: number[][] }[] = [
  // Singleton
  { id: 'SINGLE', shape: [[1]] },

  // Horizontal lines
  { id: 'H2', shape: [[1, 1]] },
  { id: 'H3', shape: [[1, 1, 1]] },
  { id: 'H4', shape: [[1, 1, 1, 1]] },
  { id: 'H5', shape: [[1, 1, 1, 1, 1]] },

  // Vertical lines
  { id: 'V2', shape: [[1], [1]] },
  { id: 'V3', shape: [[1], [1], [1]] },
  { id: 'V4', shape: [[1], [1], [1], [1]] },
  { id: 'V5', shape: [[1], [1], [1], [1], [1]] },

  // Squares
  { id: 'SQ2', shape: [[1, 1], [1, 1]] },
  { id: 'SQ3', shape: [[1, 1, 1], [1, 1, 1], [1, 1, 1]] },

  // L-shapes (2-cell)
  { id: 'L_BR', shape: [[1, 0], [1, 1]] },
  { id: 'L_BL', shape: [[0, 1], [1, 1]] },
  { id: 'L_TR', shape: [[1, 1], [1, 0]] },
  { id: 'L_TL', shape: [[1, 1], [0, 1]] },

  // L-shapes (3-cell corner)
  { id: 'L3_BR', shape: [[1, 0, 0], [1, 0, 0], [1, 1, 1]] },
  { id: 'L3_BL', shape: [[0, 0, 1], [0, 0, 1], [1, 1, 1]] },
  { id: 'L3_TR', shape: [[1, 1, 1], [1, 0, 0], [1, 0, 0]] },
  { id: 'L3_TL', shape: [[1, 1, 1], [0, 0, 1], [0, 0, 1]] },

  // T-shapes
  { id: 'T_DOWN', shape: [[1, 1, 1], [0, 1, 0]] },
  { id: 'T_UP',   shape: [[0, 1, 0], [1, 1, 1]] },
  { id: 'T_RIGHT', shape: [[1, 0], [1, 1], [1, 0]] },
  { id: 'T_LEFT',  shape: [[0, 1], [1, 1], [0, 1]] },

  // S/Z-shapes
  { id: 'S_H', shape: [[0, 1, 1], [1, 1, 0]] },
  { id: 'Z_H', shape: [[1, 1, 0], [0, 1, 1]] },
  { id: 'S_V', shape: [[1, 0], [1, 1], [0, 1]] },
  { id: 'Z_V', shape: [[0, 1], [1, 1], [1, 0]] },
];

export const SHAPES: Block[] = SHAPE_DEFS.map((def, i) => ({
  id: def.id,
  shape: def.shape,
  colorIndex: (i % 6) + 1,
  width: def.shape[0].length,
  height: def.shape.length,
}));

let _blockSeq = 0;

export function getRandomBlock(): Block {
  const base = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  return {
    ...base,
    id: `${base.id}-${++_blockSeq}`,
    colorIndex: Math.floor(Math.random() * 6) + 1,
  };
}

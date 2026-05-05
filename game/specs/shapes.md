# Shape Library: Block Blast Polyominoes

All shapes are defined as 2D matrices. `1` = occupied cell, `0` = empty cell.
These matrices map directly to `Block.shape: number[][]` in `shared_types.md`.
The Logic Engineer must define ALL of these in `lib/game-engine/shapes.ts`.

---

## Singleton
```
SINGLE:   [[1]]
```

---

## Lines (Horizontal)
```
H2:  [[1, 1]]
H3:  [[1, 1, 1]]
H4:  [[1, 1, 1, 1]]
H5:  [[1, 1, 1, 1, 1]]
```

## Lines (Vertical)
```
V2:  [[1], [1]]
V3:  [[1], [1], [1]]
V4:  [[1], [1], [1], [1]]
V5:  [[1], [1], [1], [1], [1]]
```

---

## Squares
```
SQ2:  [[1, 1],
        [1, 1]]

SQ3:  [[1, 1, 1],
        [1, 1, 1],
        [1, 1, 1]]
```

---

## L-Shapes (2-cell versions)
```
L_BR:  [[1, 0],    L_BL:  [[0, 1],
         [1, 1]]            [1, 1]]

L_TR:  [[1, 1],    L_TL:  [[1, 1],
         [1, 0]]            [0, 1]]
```

---

## L-Shapes (3-cell variants — corner pieces)
```
L3_BR:  [[1, 0, 0],    L3_BL:  [[0, 0, 1],
          [1, 0, 0],              [0, 0, 1],
          [1, 1, 1]]              [1, 1, 1]]

L3_TR:  [[1, 1, 1],    L3_TL:  [[1, 1, 1],
          [1, 0, 0],              [0, 0, 1],
          [1, 0, 0]]              [0, 0, 1]]
```

---

## T-Shapes
```
T_DOWN:  [[1, 1, 1],    T_UP:    [[0, 1, 0],
           [0, 1, 0]]              [1, 1, 1]]

T_RIGHT: [[1, 0],       T_LEFT:  [[0, 1],
           [1, 1],                  [1, 1],
           [1, 0]]                  [0, 1]]
```

---

## S/Z-Shapes
```
S_H:  [[0, 1, 1],    Z_H:  [[1, 1, 0],
        [1, 1, 0]]           [0, 1, 1]]

S_V:  [[1, 0],       Z_V:  [[0, 1],
        [1, 1],               [1, 1],
        [0, 1]]               [1, 0]]
```

---

## Notes
- No rotation is allowed at runtime (each orientation is a separate named shape).
- Each shape should be assigned a unique `id` string matching its name key (e.g., `"H3"`, `"L3_BR"`).
- `width` and `height` on `Block` are derived from the matrix: `shape[0].length` and `shape.length`.

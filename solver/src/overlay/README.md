# Overlay Layer

Responsible for rendering the algorithm's placement suggestions visually on top of the running game.

## Inputs

- `list[Placement]` from the algorithm layer: `[{"block": ..., "row": int, "col": int}]`
- The capture region bounds `(x, y, width, height)` — to align the overlay window on screen

## Outputs

- A transparent, click-through window rendered over the game showing exactly where each block should be placed

## Implementation (Python)

Use **PyQt6** for the overlay window:

```python
from PyQt6.QtWidgets import QWidget
from PyQt6.QtCore import Qt

class OverlayWindow(QWidget):
    def __init__(self):
        super().__init__()
        self.setWindowFlags(
            Qt.WindowType.FramelessWindowHint |
            Qt.WindowType.WindowStaysOnTopHint |
            Qt.WindowType.Tool
        )
        self.setAttribute(Qt.WidgetAttribute.WA_TranslucentBackground)
        self.setAttribute(Qt.WidgetAttribute.WA_TransparentForMouseEvents)
```

`paintEvent` draws each placement as a semi-transparent colored shape using `QPainter`. Call `update(placements)` whenever the algorithm produces new results.

Alternative: `pyobjc` with a raw `NSWindow` gives more native macOS control but requires Objective-C bridging — use PyQt6 unless overlay quality is insufficient.

## Coordinate Mapping

The overlay window is positioned at the capture region's screen coordinates and sized to match. Grid-to-pixel mapping:

```python
cell_w = overlay_width  / 8
cell_h = overlay_height / 8
pixel_x = col * cell_w
pixel_y = row * cell_h
```

If the board has padding inside the capture region, add a calibrated `(offset_x, offset_y)`.

## Visual Design

- Each suggested block is drawn as a semi-transparent filled rectangle per tile (matching the block's color, ~40% opacity) with a solid 2px border
- Color follows the same 6-color map as the game tiles
- Optional: render a small `1`, `2`, `3` label on each block to indicate placement order
- Clear all drawings when the algorithm returns an empty placement list (e.g., game over)

## Non-responsibilities

- Does not interact with the game — no input simulation, no mouse clicks
- Does not compute placements — receives the finished list from the algorithm layer
- Does not capture or interpret the screen — that is the capture and vision layers' jobs

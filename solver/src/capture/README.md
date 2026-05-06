# Capture Layer

Responsible for acquiring a pixel snapshot of the region of the screen containing the Block Blast game.

## Inputs

- A user-defined screen region `(x, y, width, height)` — set once via a resizable selector window placed over the game

## Outputs

- Raw image as a `PIL.Image` (RGB), ready to pass to the vision layer

## Implementation (Python)

Use [`mss`](https://python-mss.readthedocs.io/) for low-latency screen capture:

```python
import mss
from PIL import Image

with mss.mss() as sct:
    region = {"top": y, "left": x, "width": w, "height": h}
    screenshot = sct.grab(region)
    img = Image.frombytes("RGB", screenshot.size, screenshot.bgra, "raw", "BGRX")
```

`mss` is faster than `PIL.ImageGrab` and works headlessly.

## Responsibilities

- Request macOS screen recording permission on first launch (triggered automatically on first capture attempt; user grants in System Settings → Privacy & Security → Screen Recording)
- Provide a resizable, draggable transparent window the user positions over the game to define the capture region
- Capture that region on demand and return a `PIL.Image`

## Non-responsibilities

- Does not parse or interpret the image — that is the vision layer's job
- Does not manage the polling cadence — the caller decides when to capture

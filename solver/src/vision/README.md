# Vision Layer

Responsible for converting a raw screenshot of the game into a structured `GameState` that the algorithm layer can consume.

## Inputs

- `PIL.Image` from the capture layer (RGB pixels of the game region)

## Outputs

```python
GameState = {
    "grid": list[list[int]],      # 8×8, 0 = empty, 1–6 = color
    "hand": list[dict | None],    # up to 3 blocks; None if slot is empty
}
```

## Implementation (Python)

### Approach 1 — API-based (start here)

Encode the image as base64 and send it to Claude Vision with a structured prompt requesting `GameState` as JSON:

```python
import anthropic, base64, io

client = anthropic.Anthropic()

def extract_state(img) -> dict:
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    b64 = base64.b64encode(buf.getvalue()).decode()

    response = client.messages.create(
        model="claude-opus-4-7",
        max_tokens=1024,
        messages=[{
            "role": "user",
            "content": [
                {"type": "image", "source": {"type": "base64", "media_type": "image/png", "data": b64}},
                {"type": "text", "text": "Return the Block Blast game state as JSON: {grid: number[][], hand: ({shape: [number,number][], color: number} | null)[]}. Grid is 8x8, 0=empty, 1=blue, 2=red, 3=yellow, 4=green, 5=purple, 6=orange."}
            ]
        }]
    )
    return json.loads(response.content[0].text)
```

### Approach 2 — Local CV (optimize later if latency is a concern)

Use `OpenCV` + `Pillow` color thresholding: divide the board region into an 8×8 grid, sample the center pixel of each cell, and classify by HSV color range to a `CellValue`. Parse the hand panel similarly. Faster and cheaper but requires calibration per display resolution.

## Color Map

```
0 → empty  (dark gray ~#1f2937)
1 → blue   (~#3b82f6)
2 → red    (~#ef4444)
3 → yellow (~#facc15)
4 → green  (~#22c55e)
5 → purple (~#a855f7)
6 → orange (~#f97316)
```

## Non-responsibilities

- Does not decide what to do with the game state — that is the algorithm layer's job
- Does not interact with the screen directly — image comes from the capture layer

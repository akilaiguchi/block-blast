# File Structure of Block Blast Game

```bash
/block-blast
├── /specs                 # All md files for agents to follow
├── /app
│   ├── layout.tsx         # Root layout (fonts, metadata)
│   ├── page.tsx           # Main Game Page (wraps the GameContainer)
│   └── globals.css        # Global styles & Tailwind directives
├── /components
│   ├── /game              # Game-specific UI
│   │   ├── Board.tsx      # The 8x8 Grid
│   │   ├── Cell.tsx       # Individual Grid Square
│   │   ├── Block.tsx      # Draggable Block component
│   │   ├── Hand.tsx       # The bottom area (the 3 pieces)
│   │   └── Overlay.tsx    # Game Over / Score screens
│   └── /ui                # Generic UI (Buttons, Modals)
├── /hooks                 # The "Brain"
│   └── useGameLogic.ts    # Custom hook managing state, clears, and placement
├── /lib                   # Pure logic & Utilities
│   ├── /game-engine       # Non-React logic
│   │   ├── grid.ts        # Functions to check lines, clear cells
│   │   ├── shapes.ts      # Definitions of all polyomino shapes
│   │   └── scoring.ts     # Combo and streak calculation logic
│   └── utils.ts           # General helpers (cn for Tailwind)
├── /store                 # Global State (if not using hooks)
│   └── useGameStore.ts    # Optional: Zustand or Context for global state
├── /public                # Assets
│   ├── /sounds            # Clear, place, and game over SFX
│   └── /images            # UI icons
└── /types                 # TypeScript definitions
    └── game.d.ts          # Interfaces for Blocks, Grids, and GameState
```
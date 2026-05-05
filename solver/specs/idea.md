# Screen Overlay Block Blast Solver

This program operates as an overlay over a Mac screen. Implements a vision model to detect a block blast game and its current state.

The program then understands the current state and theh available blocks to place, then runs a model to come up with the best placements for that block.

2 goals: Game longevity, maximizing combos. In that order.

## Program Flow

Detect game stat -> Find best next moves -> Display on subtle transparent overlay
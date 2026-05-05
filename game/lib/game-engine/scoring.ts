export function calculateScore(
  tilesPlaced: number,
  linesCleared: number,
  streakCount: number
): number {
  const placementPoints = tilesPlaced;
  const comboMultiplier = linesCleared > 1 ? linesCleared : 1;
  const lineClearPoints = linesCleared * 10 * comboMultiplier;
  const streakBonus = streakCount > 0 ? streakCount * 5 : 0;
  return placementPoints + lineClearPoints + streakBonus;
}

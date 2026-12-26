import type { BoardSide, ColorGroup, Player, Tile, WinCondition } from '../types/game';

const LINE_TILES: Record<BoardSide, number[]> = {
  BOTTOM: [1, 2, 4, 5, 7],
  LEFT: [9, 11, 12, 13, 14],
  TOP: [17, 18, 20, 21, 22],
  RIGHT: [25, 26, 28, 30, 31],
};

const ALL_COLOR_GROUPS: ColorGroup[] = [
  'brown',
  'lightblue',
  'pink',
  'orange',
  'red',
  'yellow',
  'green',
  'darkblue',
];

export interface WinCheckResult {
  winner: Player;
  condition: WinCondition;
}

/**
 * Kiểm tra 4 điều kiện thắng theo thứ tự ưu tiên:
 * 1. ALL_RESORTS -> 2. FULL_LINE -> 3. FOUR_COLOR_SETS -> 4. LAST_STANDING
 */
export function checkWinCondition(
  players: Player[],
  tiles: Tile[]
): WinCheckResult | null {
  const activePlayers = players.filter((p) => !p.isBankrupt);

  // 1. ALL_RESORTS (4/4 Khu du lịch)
  for (const player of activePlayers) {
    const resortCount = tiles.filter(
      (t) => t.type === 'RESORT' && t.ownerId === player.id
    ).length;
    if (resortCount >= 4) {
      return { winner: player, condition: 'ALL_RESORTS' };
    }
  }

  // 2. FULL_LINE (5 ô có thể mua trên cùng 1 cạnh)
  for (const player of activePlayers) {
    const hasFullLine = (Object.values(LINE_TILES) as number[][]).some((ids) =>
      ids.every((id) => tiles[id]?.ownerId === player.id)
    );
    if (hasFullLine) {
      return { winner: player, condition: 'FULL_LINE' };
    }
  }

  // 3. FOUR_COLOR_SETS (4 cặp màu bất kỳ)
  for (const player of activePlayers) {
    let completedSets = 0;
    for (const group of ALL_COLOR_GROUPS) {
      const groupTiles = tiles.filter((t) => t.colorGroup === group);
      if (
        groupTiles.length === 2 &&
        groupTiles.every((t) => t.ownerId === player.id)
      ) {
        completedSets += 1;
      }
    }
    if (completedSets >= 4) {
      return { winner: player, condition: 'FOUR_COLOR_SETS' };
    }
  }

  // 4. LAST_STANDING (Chỉ còn 1 người chưa phá sản)
  if (activePlayers.length === 1 && players.length > 1) {
    return { winner: activePlayers[0], condition: 'LAST_STANDING' };
  }

  return null;
}

import type { BoardSide, Player, Tile } from '../types/game';

const LINE_TILES: Record<BoardSide, number[]> = {
  BOTTOM: [1, 2, 4, 5, 7],
  LEFT: [9, 11, 12, 13, 14],
  TOP: [17, 18, 20, 21, 22],
  RIGHT: [25, 26, 28, 30, 31],
};

function wouldCompleteColorSet(playerId: string, tile: Tile, tiles: Tile[]): boolean {
  if (!tile.colorGroup) return false;
  const peers = tiles.filter((t) => t.colorGroup === tile.colorGroup && t.id !== tile.id);
  return peers.length === 1 && peers[0].ownerId === playerId;
}

function wouldCompleteFullLine(playerId: string, tile: Tile, tiles: Tile[]): boolean {
  const line = LINE_TILES[tile.side];
  if (!line.includes(tile.id)) return false;
  return line.every((id) => id === tile.id || tiles[id]?.ownerId === playerId);
}

/** Lượt 3 trong tù bắt buộc trả $100; lượt 1-2 trả nếu money > $350. */
export function shouldBotPayJailFine(player: Player): boolean {
  if (!player.inJail) return false;
  if (player.jailTurns >= 2) return true;
  return player.money > 350;
}

/** Bot mua đất trống / Khu du lịch. */
export function shouldBotBuyProperty(
  player: Player,
  tile: Tile,
  tiles: Tile[],
  actualCost: number
): boolean {
  if (player.money < actualCost) return false;
  if (
    tile.type === 'RESORT' ||
    wouldCompleteColorSet(player.id, tile, tiles) ||
    wouldCompleteFullLine(player.id, tile, tiles)
  ) {
    return true;
  }
  return player.money - actualCost >= 200;
}

/** Bot nâng cấp Biểu tượng (Cấp 2). */
export function shouldBotUpgradeProperty(player: Player, actualCost: number): boolean {
  if (player.money < actualCost) return false;
  return player.money - actualCost >= 300;
}

/** Bot mua lại ô Cấp 1 của đối thủ. */
export function shouldBotTakeoverProperty(
  player: Player,
  tile: Tile,
  tiles: Tile[],
  actualCost: number
): boolean {
  if (player.money < actualCost) return false;
  if (wouldCompleteColorSet(player.id, tile, tiles)) return true;

  // Chặn đối thủ sắp đủ cặp màu
  if (tile.ownerId && wouldCompleteColorSet(tile.ownerId, tile, tiles)) {
    return true;
  }

  return player.money - actualCost >= 400;
}

/** Bot chọn ô bay tại Sân bay (Ô 16). Trả về null nếu không đủ $50. */
export function chooseBotAirportTarget(player: Player, tiles: Tile[]): number | null {
  if (player.money < 50) return null;

  // 1. Khu du lịch trống
  const emptyResort = tiles.find((t) => t.type === 'RESORT' && !t.ownerId);
  if (emptyResort) return emptyResort.id;

  // 2. Ô đất trống giúp hoàn thành cặp màu
  const setTile = tiles.find(
    (t) => t.type === 'PROPERTY' && !t.ownerId && wouldCompleteColorSet(player.id, t, tiles)
  );
  if (setTile) return setTile.id;

  // 3. Ô đất trống đắt nhất
  const emptyProps = tiles
    .filter((t) => t.type === 'PROPERTY' && !t.ownerId && t.price)
    .sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
  if (emptyProps.length > 0) return emptyProps[0].id;

  // 4. Ô Cấp 1 của mình để nâng Biểu tượng
  const ownLvl1 = tiles.find(
    (t) => t.type === 'PROPERTY' && t.ownerId === player.id && t.level === 1
  );
  if (ownLvl1) return ownLvl1.id;

  return null;
}

import type { Tile } from '../types/game';
import { CHARACTERS } from '../data/charactersData';

/** Làm tròn đến hàng chục gần nhất theo luật game. */
export function roundToTen(amount: number): number {
  return Math.round(amount / 10) * 10;
}

/** Tính phí thuê của 1 ô (Đất thường Cấp 1/2 + x2 cặp màu, hoặc Khu du lịch lũy tiến). */
export function calculateRent(tile: Tile, tiles: Tile[]): number {
  if (!tile.ownerId || tile.level === 0) return 0;

  if (tile.type === 'RESORT') {
    const resortCount = tiles.filter(
      (t) => t.type === 'RESORT' && t.ownerId === tile.ownerId
    ).length;
    if (resortCount === 1) return 100;
    if (resortCount === 2) return 200;
    if (resortCount >= 3) return 400;
    return 0;
  }

  if (tile.type === 'PROPERTY' && tile.price) {
    const baseRent =
      tile.level === 1
        ? roundToTen(0.5 * tile.price)
        : roundToTen(1.5 * tile.price);

    const sameColorTiles = tiles.filter(
      (t) => t.colorGroup && t.colorGroup === tile.colorGroup
    );
    const ownsFullSet =
      sameColorTiles.length === 2 &&
      sameColorTiles.every((t) => t.ownerId === tile.ownerId);

    return ownsFullSet ? baseRent * 2 : baseRent;
  }

  return 0;
}

/** Tính chi phí mua đất hoặc nâng cấp (có áp dụng Buff giảm giá). */
export function calculateBuildCost(basePrice: number, characterId: string): number {
  const char = CHARACTERS.find((c) => c.id === characterId);
  const discount = char?.buildDiscountPercent ?? 0;
  if (discount <= 0) return basePrice;
  return roundToTen(basePrice * (1 - discount / 100));
}

/** Tính chi phí Mua lại ô Cấp 1 của đối thủ (1.5x giá gốc, có áp dụng Buff). */
export function calculateTakeoverCost(basePrice: number, characterId: string): number {
  const rawTakeover = roundToTen(1.5 * basePrice);
  const char = CHARACTERS.find((c) => c.id === characterId);
  const discount = char?.buildDiscountPercent ?? 0;
  if (discount <= 0) return rawTakeover;
  return roundToTen(rawTakeover * (1 - discount / 100));
}

/** Tính giá trị thu hồi (50% giá gốc đã đầu tư) khi tự động bán tài sản trả nợ. */
export function calculateSellValue(tile: Tile): number {
  if (!tile.price || tile.level === 0) return 0;
  if (tile.type === 'RESORT' || tile.level === 1) {
    return roundToTen(0.5 * tile.price);
  }
  // Cấp 2 đã đầu tư 2 * price -> thu hồi 50% = price
  return tile.price;
}

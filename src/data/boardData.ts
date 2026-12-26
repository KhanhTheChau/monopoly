import type { Tile } from '../types/game';

export const BOARD_TILES: Tile[] = [
  // BOTTOM (row = 9, col: 9 -> 1)
  { id: 0, name: 'Trạm Khởi Hành', type: 'GO', side: 'BOTTOM', row: 9, col: 9, ownerId: null, level: 0 },
  { id: 1, name: 'Cà Mau', type: 'PROPERTY', side: 'BOTTOM', row: 9, col: 8, colorGroup: 'brown', price: 80, ownerId: null, level: 0 },
  { id: 2, name: 'Bến Tre', type: 'PROPERTY', side: 'BOTTOM', row: 9, col: 7, colorGroup: 'brown', price: 100, ownerId: null, level: 0 },
  { id: 3, name: 'Khí Vận', type: 'CHEST', side: 'BOTTOM', row: 9, col: 6, ownerId: null, level: 0 },
  { id: 4, name: 'Đảo Phú Quốc', type: 'RESORT', side: 'BOTTOM', row: 9, col: 5, price: 200, ownerId: null, level: 0 },
  { id: 5, name: 'Cần Thơ', type: 'PROPERTY', side: 'BOTTOM', row: 9, col: 4, colorGroup: 'lightblue', price: 120, ownerId: null, level: 0 },
  { id: 6, name: 'Thuế Lợi Tức', type: 'TAX', side: 'BOTTOM', row: 9, col: 3, taxAmount: 150, ownerId: null, level: 0 },
  { id: 7, name: 'Vũng Tàu', type: 'PROPERTY', side: 'BOTTOM', row: 9, col: 2, colorGroup: 'lightblue', price: 140, ownerId: null, level: 0 },
  { id: 8, name: 'Thăm Tù', type: 'JAIL', side: 'BOTTOM', row: 9, col: 1, ownerId: null, level: 0 },

  // LEFT (col = 1, row: 8 -> 1)
  { id: 9, name: 'Phan Thiết', type: 'PROPERTY', side: 'LEFT', row: 8, col: 1, colorGroup: 'pink', price: 160, ownerId: null, level: 0 },
  { id: 10, name: 'Cơ Hội', type: 'CHANCE', side: 'LEFT', row: 7, col: 1, ownerId: null, level: 0 },
  { id: 11, name: 'Nha Trang', type: 'PROPERTY', side: 'LEFT', row: 6, col: 1, colorGroup: 'pink', price: 180, ownerId: null, level: 0 },
  { id: 12, name: 'Vịnh Hạ Long', type: 'RESORT', side: 'LEFT', row: 5, col: 1, price: 200, ownerId: null, level: 0 },
  { id: 13, name: 'Quy Nhơn', type: 'PROPERTY', side: 'LEFT', row: 4, col: 1, colorGroup: 'orange', price: 200, ownerId: null, level: 0 },
  { id: 14, name: 'Hội An', type: 'PROPERTY', side: 'LEFT', row: 3, col: 1, colorGroup: 'orange', price: 220, ownerId: null, level: 0 },
  { id: 15, name: 'Khí Vận', type: 'CHEST', side: 'LEFT', row: 2, col: 1, ownerId: null, level: 0 },
  { id: 16, name: 'Sân Bay', type: 'AIRPORT', side: 'LEFT', row: 1, col: 1, ownerId: null, level: 0 },

  // TOP (row = 1, col: 2 -> 9)
  { id: 17, name: 'Huế', type: 'PROPERTY', side: 'TOP', row: 1, col: 2, colorGroup: 'red', price: 240, ownerId: null, level: 0 },
  { id: 18, name: 'Đà Nẵng', type: 'PROPERTY', side: 'TOP', row: 1, col: 3, colorGroup: 'red', price: 260, ownerId: null, level: 0 },
  { id: 19, name: 'Cơ Hội', type: 'CHANCE', side: 'TOP', row: 1, col: 4, ownerId: null, level: 0 },
  { id: 20, name: 'Đồi Chè Đà Lạt', type: 'RESORT', side: 'TOP', row: 1, col: 5, price: 200, ownerId: null, level: 0 },
  { id: 21, name: 'Hải Phòng', type: 'PROPERTY', side: 'TOP', row: 1, col: 6, colorGroup: 'yellow', price: 280, ownerId: null, level: 0 },
  { id: 22, name: 'Vinh', type: 'PROPERTY', side: 'TOP', row: 1, col: 7, colorGroup: 'yellow', price: 300, ownerId: null, level: 0 },
  { id: 23, name: 'Thuế Đặc Biệt', type: 'TAX', side: 'TOP', row: 1, col: 8, taxAmount: 200, ownerId: null, level: 0 },
  { id: 24, name: 'Vào Tù', type: 'GO_TO_JAIL', side: 'TOP', row: 1, col: 9, ownerId: null, level: 0 },

  // RIGHT (col = 9, row: 2 -> 8)
  { id: 25, name: 'Biên Hòa', type: 'PROPERTY', side: 'RIGHT', row: 2, col: 9, colorGroup: 'green', price: 320, ownerId: null, level: 0 },
  { id: 26, name: 'Bình Dương', type: 'PROPERTY', side: 'RIGHT', row: 3, col: 9, colorGroup: 'green', price: 340, ownerId: null, level: 0 },
  { id: 27, name: 'Khí Vận', type: 'CHEST', side: 'RIGHT', row: 4, col: 9, ownerId: null, level: 0 },
  { id: 28, name: 'Đỉnh Fansipan', type: 'RESORT', side: 'RIGHT', row: 5, col: 9, price: 200, ownerId: null, level: 0 },
  { id: 29, name: 'Cơ Hội', type: 'CHANCE', side: 'RIGHT', row: 6, col: 9, ownerId: null, level: 0 },
  { id: 30, name: 'Hà Nội', type: 'PROPERTY', side: 'RIGHT', row: 7, col: 9, colorGroup: 'darkblue', price: 380, ownerId: null, level: 0 },
  { id: 31, name: 'TP.HCM', type: 'PROPERTY', side: 'RIGHT', row: 8, col: 9, colorGroup: 'darkblue', price: 420, ownerId: null, level: 0 },
];

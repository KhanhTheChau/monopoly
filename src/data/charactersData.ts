import type { CharacterBuff } from '../types/game';

export const CHARACTERS: CharacterBuff[] = [
  {
    id: 'default',
    name: 'Mặc định',
    description: 'Người chơi chuẩn, không có kỹ năng đặc biệt.',
  },
  {
    id: 'engineer',
    name: 'Kỹ sư',
    description: '30% quay về ô Xuất phát (Ô 0) khi xây nhà.',
    returnToGoOnBuildChance: 0.3,
  },
  {
    id: 'gambler',
    name: 'Thần bài',
    description: '30% tỉ lệ điều khiển xúc xắc tiến hoặc lùi 1 ô.',
    diceAdjustChance: 0.3,
  },
  {
    id: 'trapper',
    name: 'Bẫy thủ',
    description: '30% tạo keo dính giữ chân đối thủ đầu tiên đi qua.',
    stickyTrapChance: 0.3,
  },
  {
    id: 'architect',
    name: 'Kiến trúc sư',
    description: '20% tỉ lệ tự nâng cấp Biểu tượng khi xây nhà thường.',
    autoLandmarkChance: 0.2,
  },
  {
    id: 'thief',
    name: 'Đạo chích',
    description: 'Trộm 10% tiền mặt khi vượt mặt đối thủ trên bàn cờ.',
    stealOnPassPercent: 10,
  },
];

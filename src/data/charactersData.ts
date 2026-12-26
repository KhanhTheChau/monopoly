import type { CharacterBuff } from '../types/game';

export const CHARACTERS: CharacterBuff[] = [
  {
    id: 'default',
    name: 'Mặc định',
    description: 'Người chơi chuẩn, không có buff đặc biệt.',
  },
  {
    id: 'merchant',
    name: 'Thương gia',
    description: 'Giảm 15% chi phí Mua đất, Nâng cấp & Mua lại (làm tròn chục).',
    buildDiscountPercent: 15,
  },
  {
    id: 'traveler',
    name: 'Lữ khách',
    description: 'Nhận thêm +$100 mỗi lần qua Trạm khởi hành (Ô 0).',
    onPassGoBonus: 100,
  },
];

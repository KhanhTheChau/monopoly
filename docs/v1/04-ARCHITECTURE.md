# 04 - Kiến trúc & Kiểu dữ liệu

## 1. Tech Stack
- **Core:** React 18+, Vite, TypeScript, Tailwind CSS.
- **State:** Zustand (`zustand`).
- **Animation & Icons:** Framer Motion (`framer-motion`), Lucide Icons (`lucide-react`), Canvas Confetti (`canvas-confetti`, `@types/canvas-confetti`).

## 2. Cấu trúc `src/`
```text
src/
├── data/
│   ├── boardData.ts        # 32 ô bàn cờ theo docs/rules/01
│   ├── cardsData.ts        # 16 thẻ bài theo docs/rules/04
│   └── charactersData.ts   # Danh sách nhân vật & Buff theo docs/rules/06
├── types/
│   └── game.ts             # Toàn bộ TypeScript Interfaces
├── store/
│   └── gameStore.ts        # Zustand store + State Machine + Buff Hooks
├── utils/
│   ├── rentCalculator.ts   # Tính phí thuê (Cấp 1/2, Cặp màu, Khu du lịch) & Giá mua lại
│   ├── winChecker.ts       # Kiểm tra 4 điều kiện thắng (4 cặp, 1 hàng, 4 khu du lịch, phá sản)
│   ├── botLogic.ts         # Hàm ra quyết định cho Bot AI
│   └── sound.ts            # Web Audio API synthesizer
└── components/
    ├── Board.tsx           # Bàn cờ 9x9 (32 ô) vừa khít 100vh
    ├── Tile.tsx            # Ô đất (hiển thị Nhà / Biểu tượng khóa / Khu du lịch)
    ├── PlayerToken.tsx     # Quân cờ nhảy từng ô
    ├── Dice3D.tsx          # 2 viên xúc xắc 3D
    ├── CenterPanel.tsx     # Info người chơi, Xúc xắc, Action Log
    ├── Modals/             # SetupModal, ActionModal (Mua/Nâng cấp/Mua lại), AirportModal, CardModal, VictoryModal
    └── DebugPanel.tsx      # Bảng nhập tay xúc xắc để test nhanh
```

## 3. State Machine (`GamePhase`) & Bảng chuyển đổi trạng thái

```typescript
export type GamePhase =
  | 'SETUP'            // Màn hình chọn người chơi & nhân vật
  | 'ROLL_DICE'        // Chờ tung xúc xắc (hoặc chọn phương án ra tù)
  | 'MOVING'           // Đang chạy animation quân cờ nhảy từng ô
  | 'TILE_ACTION'      // Đang xử lý sự kiện ô dừng chân (tính tiền thuê/thuế/vào tù)
  | 'BUY_OR_UPGRADE'   // Hiện modal hỏi Mua đất / Nâng cấp Biểu tượng
  | 'TAKEOVER_PROMPT'  // Hiện modal hỏi Mua lại ô Cấp 1 của đối thủ
  | 'AIRPORT_SELECT'   // Đang chọn ô đích để bay từ Sân bay (Ô 16)
  | 'CARD_MODAL'       // Đang lật & hiển thị thẻ Cơ hội / Khí vận
  | 'CHECK_WIN'        // Kiểm tra 4 điều kiện thắng
  | 'END_TURN'         // Chuyển lượt (hoặc tung tiếp nếu ra Đôi)
  | 'GAME_OVER';       // Kết thúc trận, hiện VictoryModal
```

| Từ Phase | Sự kiện / Hành động | Sang Phase | Ghi chú |
| :--- | :--- | :--- | :--- |
| `SETUP` | `startGame()` | `ROLL_DICE` | Khởi tạo 2–4 người chơi, `$2,000` |
| `ROLL_DICE` | `rollDice()` / `payJailFine()` | `MOVING` hoặc `END_TURN` | Ra đôi 3 lần -> Vào tù -> `END_TURN`; ở tù không ra đôi -> `END_TURN` |
| `MOVING` | Kết thúc animation bước cuối | `TILE_ACTION` | Cộng `+$300` (+Buff) nếu đi qua ô `0` |
| `TILE_ACTION` | Ô trống / Ô của mình (Cấp 1) | `BUY_OR_UPGRADE` | Nếu đủ tiền; ngược lại -> `CHECK_WIN` |
| `TILE_ACTION` | Ô đối thủ (Cấp 1) | `TAKEOVER_PROMPT` | Sau khi trả tiền thuê (nếu còn sống & đủ tiền mua lại) |
| `TILE_ACTION` | Ô Sân bay (`16`) | `AIRPORT_SELECT` | Nếu `< $50` thì khóa nút bay, chỉ cho Bỏ qua |
| `TILE_ACTION` | Ô Cơ hội / Khí vận | `CARD_MODAL` | Rút 1 thẻ ngẫu nhiên |
| `TILE_ACTION` | Ô Thuế / Vào tù / GO / Thăm tù | `CHECK_WIN` | Thu tiền hoặc đưa vào ô `8` |
| `BUY_OR_UPGRADE` | `buyProperty()` / `upgradeProperty()` / `skipAction()` | `CHECK_WIN` | — |
| `TAKEOVER_PROMPT` | `takeoverProperty()` / `skipAction()` | `CHECK_WIN` | — |
| `AIRPORT_SELECT` | `flyToTile(id)` / `skipAction()` | `MOVING` hoặc `CHECK_WIN` | Bay tới ô đích -> chạy `MOVING` (bay) -> `TILE_ACTION` |
| `CARD_MODAL` | `resolveCard()` | `MOVING` / `AIRPORT_SELECT` / `CHECK_WIN` | Thẻ di chuyển -> `MOVING`; thẻ khác -> `CHECK_WIN` |
| `CHECK_WIN` | Có người thắng | `GAME_OVER` | Thứ tự: `ALL_RESORTS` -> `FULL_LINE` -> `FOUR_COLOR_SETS` -> `LAST_STANDING` |
| `CHECK_WIN` | Chưa có người thắng | `END_TURN` | — |
| `END_TURN` | `nextTurn()` | `ROLL_DICE` | Nếu `doubleCount > 0 && !inJail` giữ nguyên người chơi |

## 4. TypeScript Interfaces (`src/types/game.ts`)

```typescript
export type BoardSide = 'BOTTOM' | 'LEFT' | 'TOP' | 'RIGHT';
export type TileType = 'GO' | 'PROPERTY' | 'RESORT' | 'CHANCE' | 'CHEST' | 'TAX' | 'JAIL' | 'AIRPORT' | 'GO_TO_JAIL';
export type ColorGroup = 'brown' | 'lightblue' | 'pink' | 'orange' | 'red' | 'yellow' | 'green' | 'darkblue';
export type WinCondition = 'ALL_RESORTS' | 'FULL_LINE' | 'FOUR_COLOR_SETS' | 'LAST_STANDING';

export interface Tile {
  id: number;               // 0 -> 31
  name: string;
  type: TileType;
  side: BoardSide;
  row: number;              // 1 -> 9
  col: number;              // 1 -> 9
  colorGroup?: ColorGroup;
  price?: number;
  taxAmount?: number;
  ownerId: string | null;
  level: 0 | 1 | 2;         // 0: Trống, 1: Nhà/Resort, 2: Biểu tượng (Landmark)
}

export interface CharacterBuff {
  id: string;
  name: string;
  description: string;
  onPassGoBonus?: number;
  buildDiscountPercent?: number;
  doubleChanceBonus?: number;
}

export interface Player {
  id: string;
  name: string;
  color: string;
  avatar: string;
  isBot: boolean;
  characterId: string;
  money: number;
  position: number;         // 0 -> 31
  inJail: boolean;
  jailTurns: number;        // 0, 1, 2
  doubleCount: number;      // 0, 1, 2, 3
  isBankrupt: boolean;
}

export type CardEffectType = 'MONEY' | 'MOVE_TO' | 'MOVE_RELATIVE' | 'GO_TO_JAIL' | 'REPAIR' | 'COLLECT_FROM_PLAYERS';

export interface Card {
  id: string;
  deck: 'CHANCE' | 'CHEST';
  title: string;
  description: string;
  effectType: CardEffectType;
  payload: {
    amount?: number;
    tileId?: number;
    collectGo?: boolean;
    steps?: number;
    perProperty?: number;
  };
}

export interface GameEvent {
  id: string;
  timestamp: number;
  message: string;
  type: 'INFO' | 'MONEY' | 'BUILD' | 'JAIL' | 'BUFF' | 'WIN';
}

export interface AnimationItem {
  id: string;
  type: 'DICE' | 'STEP' | 'FLY' | 'FLOATING_TEXT' | 'CARD_FLIP' | 'SHAKE' | 'BUFF_TOAST';
  durationMs: number;
  payload?: Record<string, unknown>;
}
```

## 5. Actions trong `src/store/gameStore.ts`
- `startGame(playersConfig)`: Khởi tạo ván mới, reset bàn cờ, đặt `phase = 'ROLL_DICE'`.
- `rollDice(debugDice?: [number, number])`: Tung xúc xắc (bỏ qua `onRollDice` nếu có `debugDice`), xử lý tung đôi 3 lần / ra tù.
- `payJailFine()`: Trả `$100` để ra tù (kiểm tra bán tài sản nếu thiếu ở lượt 3).
- `completeMove()`: Kết thúc `MOVING`, chuyển sang `TILE_ACTION`.
- `buyProperty()` / `upgradeProperty()` / `takeoverProperty()`: Thực hiện giao dịch bất động sản (có áp dụng Buff & làm tròn chục).
- `flyToTile(targetTileId: number)`: Trừ `$50`, bay tới ô đích (cộng `+$300` nếu qua ô `0`).
- `resolveCard()`: Thực thi hiệu ứng thẻ đang mở trong `CARD_MODAL`.
- `skipAction()`: Bỏ qua mua/nâng cấp/mua lại/bay sân bay, chuyển sang `CHECK_WIN`.
- `nextTurn()`: Chuyển lượt sang người chơi tiếp theo chưa phá sản.
- `resetGame()`: Quay về `SETUP`.

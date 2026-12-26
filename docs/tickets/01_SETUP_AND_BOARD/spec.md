# Spec & Kiến trúc — `01_SETUP_AND_BOARD`

## 1. Mục tiêu
Khởi tạo dự án **Cờ Tỷ Phú Việt Nam (Web Edition)** với Vite + React 18+ + TypeScript (Strict) + Tailwind CSS v4 + Zustand + Framer Motion + Lucide React. Xây dựng nền tảng dữ liệu chuẩn (`types/game.ts`, `boardData.ts`, `charactersData.ts`) và giao diện bàn cờ 32 ô (`9x9`) vừa khít `100vh` cùng màn hình thiết lập người chơi (`SetupModal`).

---

## 2. Kiến trúc & Luồng dữ liệu (Ticket 01)

```text
[SetupModal.tsx] --(onStartGame(players: Player[]))--> [App.tsx]
                                                           |
                                          (tiles: BOARD_TILES, players)
                                                           v
                                                      [Board.tsx] (Grid 9x9, 100vh)
                                                           |
                                          (map 32 tiles + playersHere)
                                                           v
                                                      [Tile.tsx] (row, col, colorGroup, icons, tokens)
```

- **Tách biệt dữ liệu & hiển thị:** Toàn bộ cấu hình bàn cờ (`BOARD_TILES`) và nhân vật (`CHARACTERS`) nằm ở `src/data/`, không hardcode trong UI components.
- **Strict TypeScript (`verbatimModuleSyntax`):** Mọi import kiểu dữ liệu đều dùng `import type { ... }`.

---

## 3. Chi tiết các Module đã triển khai

### A. Types (`src/types/game.ts`)
- `GamePhase`: 11 trạng thái State Machine (`SETUP`, `ROLL_DICE`, `MOVING`, `TILE_ACTION`, `BUY_OR_UPGRADE`, `TAKEOVER_PROMPT`, `AIRPORT_SELECT`, `CARD_MODAL`, `CHECK_WIN`, `END_TURN`, `GAME_OVER`).
- `BoardSide`: `'BOTTOM' | 'LEFT' | 'TOP' | 'RIGHT'`.
- `Tile`: `id (0..31)`, `name`, `type`, `side`, `row (1..9)`, `col (1..9)`, `colorGroup`, `price`, `taxAmount`, `ownerId`, `level (0|1|2)`.
- `CharacterBuff`: `id`, `name`, `description`, `onPassGoBonus`, `buildDiscountPercent`, `doubleChanceBonus`.
- `Player`: `id`, `name`, `color`, `avatar`, `isBot`, `characterId`, `money ($2,000)`, `position (0)`, `inJail`, `jailTurns`, `doubleCount`, `isBankrupt`.
- `Card`, `GameEvent`, `AnimationItem`: Chuẩn bị sẵn cho Ticket `02` và `04`.

### B. Dữ liệu (`src/data/`)
- **`boardData.ts`:** Mảng `BOARD_TILES` gồm **32 ô** (`0 -> 31`) đi theo chiều kim đồng hồ trên Grid `9x9`:
  - `BOTTOM` (`row=9, col=9->1`): Ô `0` (Trạm Khởi Hành) -> Ô `8` (Thăm Tù).
  - `LEFT` (`col=1, row=8->1`): Ô `9` (Phan Thiết) -> Ô `16` (Sân Bay).
  - `TOP` (`row=1, col=2->9`): Ô `17` (Huế) -> Ô `24` (Vào Tù).
  - `RIGHT` (`col=9, row=2->8`): Ô `25` (Biên Hòa) -> Ô `31` (TP.HCM).
- **`charactersData.ts`:** 3 nhân vật mẫu (`default`, `merchant` giảm 15% mua/nâng cấp/mua lại, `traveler` +$100 khi qua ô 0).

### C. UI Components (`src/components/`)
- **`Tile.tsx`:** Đặt vị trí bằng `gridRowStart: tile.row, gridColumnStart: tile.col`. Hiển thị thanh màu `colorGroup`, icon đặc biệt (`Flag`, `Lock`, `Plane`, `ShieldAlert`, `Palmtree`, `Sparkles`, `Gift`, `Coins`), giá tiền/thuế và danh sách quân cờ (`playersHere`).
- **`Board.tsx`:** Khung `h-[96vh] aspect-square grid grid-cols-9 grid-rows-9` căn giữa trong `h-screen w-screen overflow-hidden`. Vùng trung tâm (`col-start-2 col-end-9 row-start-2 row-end-9`) hiển thị thẻ thông tin 2–4 người chơi (tên, tiền, badge BOT, Buff), khu vực chờ xúc xắc (Ticket 02) và Action Log.
- **`Modals/SetupModal.tsx`:** Chọn 2–4 người chơi, đổi tên, bật/tắt Bot AI, chọn Buff nhân vật, nút "Bắt đầu chơi".
- **`App.tsx`:** Điều phối hiển thị `SetupModal` khi `players === null` và `Board` khi đã khởi tạo người chơi.

---

## 4. Kịch bản Test tay & Kết quả Kiểm thử
1. **TypeScript Check:** `npx tsc --noEmit` -> **0 lỗi**.
2. **Production Build:** `npm run build` (`tsc -b && vite build`) -> **Thành công** (`dist/`).
3. **Manual Test (`npm run dev`):**
   - Chọn 2–4 người chơi, đổi tên, bật/tắt Bot, chọn Buff -> Bấm "Bắt đầu chơi".
   - Bàn cờ `9x9` hiển thị đủ 32 ô từ `0` đến `31` theo chiều kim đồng hồ, vừa khít `100vh`, không có thanh cuộn dọc/ngang.

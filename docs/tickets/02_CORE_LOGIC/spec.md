# Spec & Kiến trúc — `02_CORE_LOGIC`

## 1. Input / Output của Ticket
- **Input:**
  - Nền tảng từ Ticket `01_SETUP_AND_BOARD` (`src/types/game.ts`, `src/data/boardData.ts`, `src/data/charactersData.ts`).
  - Toàn bộ luật chơi trong `docs/rules/01` đến `06` và State Machine trong `docs/v1/04-ARCHITECTURE.md`.
- **Output:**
  - Hệ thống State Machine hoàn chỉnh trong `src/store/gameStore.ts` (Zustand), tách biệt hoàn toàn logic khỏi UI.
  - Các module tính toán thuần (`rentCalculator.ts`, `winChecker.ts`) và dữ liệu 16 thẻ bài (`cardsData.ts`).
  - Các Modal tương tác (`ActionModal`, `AirportModal`, `CardModal`, `VictoryModal`), bảng `DebugPanel` nhập tay xúc xắc, và `CenterPanel` tích hợp vào `Board.tsx`.

---

## 2. Danh sách file sẽ tạo / sửa
1. **`src/data/cardsData.ts`:** 16 thẻ Cơ hội (`CHANCE_CARDS` - 8 thẻ) & Khí vận (`CHEST_CARDS` - 8 thẻ) theo `docs/rules/04-cards.md`.
2. **`src/utils/rentCalculator.ts`:**
   - `roundToTen(amount)`: `Math.round(amount / 10) * 10`.
   - `calculateRent(tile, tiles)`: Tính phí thuê đất thường Cấp 1/2 (x2 nếu đủ cặp màu) và Khu du lịch lũy tiến (`$100/$200/$400`).
   - `calculateBuildCost(basePrice, characterId)` & `calculateTakeoverCost(basePrice, characterId)`: Áp dụng Buff giảm giá (`Thương gia -15%`).
   - `calculateSellValue(tile)`: Thu hồi `50%` giá gốc đã đầu tư.
3. **`src/utils/winChecker.ts`:**
   - `checkWinCondition(players, tiles)`: Kiểm tra theo đúng thứ tự ưu tiên `ALL_RESORTS` -> `FULL_LINE` -> `FOUR_COLOR_SETS` -> `LAST_STANDING`.
4. **`src/store/gameStore.ts`:**
   - State: `phase`, `players`, `tiles`, `currentPlayerIndex`, `dice`, `winner`, `winCondition`, `activeCard`, `logs`.
   - Actions: `startGame`, `rollDice(debugDice?)`, `payJailFine`, `completeMove`, `buyProperty`, `upgradeProperty`, `takeoverProperty`, `flyToTile`, `resolveCard`, `skipAction`, `nextTurn`, `resetGame`.
   - Xử lý tự động bán tài sản (từ rẻ nhất đến đắt nhất) khi thiếu tiền và phá sản (chuyển tiền cho chủ nợ).
5. **`src/components/Modals/`:** `ActionModal.tsx` (Mua/Nâng cấp/Mua lại), `AirportModal.tsx` (chọn ô bay hoặc Bỏ qua khi `< $50`), `CardModal.tsx` (hiển thị & thực thi thẻ), `VictoryModal.tsx` (vinh danh người thắng + lý do thắng).
6. **`src/components/DebugPanel.tsx`:** Nhập tay `d1, d2` (1–6) để test nhanh mọi tình huống (bỏ qua `onRollDice`).
7. **`src/components/Board.tsx` & `src/App.tsx`:** Kết nối trực tiếp với `useGameStore`.
8. **`README.md`:** Cập nhật tiến độ Ticket `02_CORE_LOGIC`.

---

## 3. Kịch bản Test tay (Manual Test — dùng `DebugPanel`)
1. **Qua ô `0` & Buff Lữ khách:** Nhập xúc xắc đi qua ô `0` -> kiểm tra `+$300` (Lữ khách `+$400`).
2. **Đất 2 cấp & Mua lại:** Người 1 mua Cà Mau (`-$80`), Người 2 vào trả thuê (`$40`) -> hiện modal Mua lại (`$120`) -> Người 2 mua lại -> ô lên Cấp 2 (có khiên khóa).
3. **Tung đôi 3 lần & Tù:** Nhập đôi 3 lần liên tiếp -> bay vào ô `8` (`inJail = true`, `doubleCount = 0`).
4. **Sân bay (Ô 16):** Đáp vào ô `16` -> chọn bay tới ô `4` (qua ô `0` nhận `+$300`, mất `-$50` phí bay).
5. **Thắng 4 Khu du lịch:** Dùng Debug mua đủ 4 Resort -> kích hoạt `GAME_OVER` (`ALL_RESORTS`).

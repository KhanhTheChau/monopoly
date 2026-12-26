# Spec & Kiến trúc — `03_BOT_AI`

## 1. Input / Output của Ticket
- **Input:**
  - `docs/rules/05-bot-ai.md` (độ trễ `700ms–900ms`, điều kiện cứng `money >= actualCost`, ưu tiên mua/nâng cấp/mua lại/sân bay/ra tù).
  - State Machine từ `src/store/gameStore.ts`.
- **Output:**
  - Module `src/utils/botLogic.ts` chứa các hàm ra quyết định thuần (pure functions).
  - Tích hợp tự động chạy lượt Bot trong `Board.tsx` (không xung đột với lượt Người thật, khóa nút bấm khi Bot đang đi).

---

## 2. Danh sách file sẽ tạo / sửa
1. **`src/utils/botLogic.ts`:**
   - `shouldBotPayJailFine(player)`: Lượt 3 bắt buộc trả `$100`; lượt 1–2 trả `$100` nếu `money > 350`.
   - `shouldBotBuyProperty(player, tile, tiles, actualCost)`: Mua ngay nếu là `RESORT` hoặc giúp hoàn thành cặp màu / 1 hàng (miễn `money >= actualCost`); ngược lại mua nếu `money - actualCost >= 200`.
   - `shouldBotUpgradeProperty(player, actualCost)`: Nâng cấp nếu `money >= actualCost + 300`.
   - `shouldBotTakeoverProperty(player, tile, tiles, actualCost)`: Mua lại nếu `money >= actualCost` VÀ (giúp hoàn thành cặp màu / chặn đối thủ thắng, HOẶC `money - actualCost >= 400`).
   - `chooseBotAirportTarget(player, tiles)`: Nếu `money < 50` trả về `null` (Bỏ qua); ngược lại ưu tiên: Khu du lịch trống -> Ô hoàn thành cặp màu -> Ô đất trống đắt nhất -> Ô Cấp 1 của mình.
2. **`src/components/Board.tsx`:**
   - Thêm `useEffect` theo dõi `phase`, `currentPlayerIndex`: nếu `currentPlayer.isBot` và `phase` nằm trong `['ROLL_DICE', 'BUY_OR_UPGRADE', 'TAKEOVER_PROMPT', 'AIRPORT_SELECT', 'CARD_MODAL', 'END_TURN']`, đặt `setTimeout` (`800ms`) gọi action tương ứng.
   - Khóa nút Tung xúc xắc / Kết thúc lượt khi `currentPlayer.isBot === true`.
3. **`README.md`:** Cập nhật tiến độ Ticket `03_BOT_AI`.

---

## 3. Kịch bản Test tay (Manual Test)
1. Bắt đầu game với **1 Người + 3 Bot**.
2. Người chơi bấm Tung xúc xắc -> Kết thúc lượt -> Quan sát **Bot 1, Bot 2, Bot 3** tự động tung xúc xắc, di chuyển, mua đất, xử lý thẻ bài và chuyển lượt mượt mà với độ trễ `~800ms` mỗi bước.
3. Kiểm tra không bị treo lượt ở Sân bay, Tù, hay khi Bot hết tiền.

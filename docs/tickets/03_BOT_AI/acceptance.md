# Tài liệu Nghiệm thu (Acceptance) — `03_BOT_AI`

## 1. Input / Output của Ticket
- **Input:** `docs/rules/05-bot-ai.md` và State Machine trong `src/store/gameStore.ts`.
- **Output:**
  - `src/utils/botLogic.ts`: 5 hàm ra quyết định thuần cho Bot AI, có kiểm tra điều kiện cứng `money >= actualCost`.
  - `src/components/Board.tsx`: Tự động chạy lượt Bot với độ trễ `800ms`, khóa nút thao tác của người chơi khi tới lượt Bot.

## 2. Tiêu chí Nghiệm thu (Acceptance Criteria)
| STT | Hạng mục kiểm tra | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | **Tự động tung & di chuyển** | Tới lượt Bot, sau `800ms` Bot tự tung xúc xắc và di chuyển. | ✅ Đạt |
| 2 | **Mua / Nâng cấp / Mua lại** | Bot tự mua đất/Resort, nâng Biểu tượng hoặc Mua lại theo đúng ngưỡng tiền an toàn. | ✅ Đạt |
| 3 | **Sân bay & Thẻ bài & Tù** | Bot tự chọn ô bay (hoặc Bỏ qua nếu `< $50`), tự đóng thẻ bài, tự xử lý ra tù. | ✅ Đạt |
| 4 | **Khóa nút khi Bot đi** | Nút Tung xúc xắc & Kết thúc lượt bị ẩn/khóa, hiện trạng thái `🤖 Bot đang suy nghĩ...`. | ✅ Đạt |
| 5 | **TypeScript & Build** | `npx tsc --noEmit` (0 lỗi) và `npm run build` thành công. | ✅ Đạt |

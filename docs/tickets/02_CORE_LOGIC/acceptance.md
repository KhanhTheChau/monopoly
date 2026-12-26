# Tài liệu Nghiệm thu (Acceptance) — `02_CORE_LOGIC`

## 1. Input / Output của Ticket
- **Input:**
  - Nền tảng từ `01_SETUP_AND_BOARD` (`types/game.ts`, `boardData.ts`, `charactersData.ts`).
  - Toàn bộ luật chơi trong `docs/rules/01` đến `06` và State Machine trong `docs/v1/04-ARCHITECTURE.md`.
- **Output:**
  - State Machine `src/store/gameStore.ts` (Zustand) tách biệt hoàn toàn logic khỏi UI.
  - Dữ liệu 16 thẻ bài (`src/data/cardsData.ts`), hàm tính toán (`src/utils/rentCalculator.ts`, `src/utils/winChecker.ts`).
  - Các Modal (`ActionModal`, `AirportModal`, `CardModal`, `VictoryModal`), `DebugPanel` và `Board` kết nối trực tiếp với Store.

---

## 2. Tiêu chí Nghiệm thu (Acceptance Criteria)

| STT | Hạng mục kiểm tra | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | **Qua ô `0` & Buff Lữ khách** | Qua ô `0` nhận `+$300`; nhân vật `Lữ khách` nhận `+$400`. | ✅ Đạt |
| 2 | **Đất 2 cấp & Mua lại** | Mua ô trống -> Cấp 1 (`🏠`); đối thủ vào trả thuê -> hiện `ActionModal` Mua lại (`1.5x`) -> lên Cấp 2 (`🏛️🛡️`). | ✅ Đạt |
| 3 | **Tung đôi 3 lần & Tù** | Dùng `DebugPanel` nhập đôi 3 lần liên tiếp -> vào ô `8` (`inJail = true`, `doubleCount = 0`). | ✅ Đạt |
| 4 | **Sân bay (Ô 16)** | Đáp vào ô `16` -> mở `AirportModal` chọn ô bay (`-$50`), khóa nút bay nếu `< $50`. | ✅ Đạt |
| 5 | **Thẻ bài & Phá sản** | Rút 16 thẻ Cơ hội/Khí vận; thiếu tiền tự động bán tài sản từ rẻ nhất -> đắt nhất; hết tài sản -> Phá sản. | ✅ Đạt |
| 6 | **4 Điều kiện thắng** | Đạt `ALL_RESORTS` / `FULL_LINE` / `FOUR_COLOR_SETS` / `LAST_STANDING` -> mở `VictoryModal`. | ✅ Đạt |
| 7 | **TypeScript & Build** | `npx tsc --noEmit` (0 lỗi) và `npm run build` thành công. | ✅ Đạt |

---

## 3. Hướng dẫn QA / User nghiệm thu nhanh
```bash
npm run dev
```
Mở `http://localhost:5173`, bấm nút **Debug** ở góc dưới-phải để nhập tay xúc xắc test các kịch bản trên.

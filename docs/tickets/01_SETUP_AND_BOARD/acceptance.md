# Tài liệu Nghiệm thu (Acceptance) — `01_SETUP_AND_BOARD`

## 1. Input / Output của Ticket
- **Input:**
  - Bộ luật bàn cờ 32 ô (`docs/rules/01-board-and-money.md`) & Buff nhân vật (`docs/rules/06-character-buffs.md`).
  - Kiến trúc & TypeScript Interfaces (`docs/v1/04-ARCHITECTURE.md`).
- **Output:**
  - Dự án Vite + React + TypeScript + Tailwind CSS v4 chạy được trên trình duyệt (`npm run dev`).
  - Bộ Types (`src/types/game.ts`), Dữ liệu 32 ô (`src/data/boardData.ts`), 3 nhân vật Buff (`src/data/charactersData.ts`).
  - Giao diện `SetupModal` và `Board` 32 ô vừa khít `100vh`.

---

## 2. Tiêu chí Nghiệm thu (Acceptance Criteria)

| STT | Hạng mục kiểm tra | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | **Setup 2–4 người chơi** | Chọn được 2, 3, hoặc 4 người; đổi được tên; bật/tắt Bot AI; chọn được 3 Buff (`Mặc định`, `Thương gia`, `Lữ khách`). | ✅ Đạt |
| 2 | **Chuyển màn hình** | Bấm "Bắt đầu chơi" -> ẩn `SetupModal`, hiện `Board` với đúng số người chơi và `$2,000` khởi điểm. | ✅ Đạt |
| 3 | **Bàn cờ 32 ô (Grid 9x9)** | Đủ 32 ô (`0 -> 31`) theo chiều kim đồng hồ, ô `0` ở góc dưới-phải, các ô màu/Resort/Thuế/Cơ hội/Khí vận đúng vị trí. | ✅ Đạt |
| 4 | **Hiển thị 100vh Desktop** | Bàn cờ nằm gọn trong 1 màn hình, **không xuất hiện thanh cuộn dọc/ngang**. | ✅ Đạt |
| 5 | **Kiểm tra TypeScript** | Chạy `npx tsc --noEmit` -> 0 lỗi. | ✅ Đạt |
| 6 | **Build Production** | Chạy `npm run build` -> tạo thư mục `dist/` thành công. | ✅ Đạt |

---

## 3. Bằng chứng Kiểm thử (Evidence)
- `npx tsc --noEmit`: Exit code `0` (0 lỗi).
- `npm run build`: `vite v8.4.6 building client environment for production... ✓ built in 1.08s` (`dist/index.html`, `dist/assets/index-C-LyA-S5.css`, `dist/assets/index-BgLmtiyg.js`).

## 4. Hướng dẫn QA / User nghiệm thu nhanh
```bash
npm run dev
```
Mở `http://localhost:5173`, kiểm tra lần lượt 4 hạng mục giao diện trong bảng trên.

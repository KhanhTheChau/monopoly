# Tài liệu Nghiệm thu (Acceptance) — `v2 (Full 3D Edition)`

## 1. Input / Output
- **Input:** Bộ tài liệu `docs/v2/*` & `useGameStore` từ v1.
- **Output:**
  - `src/v2/Board3D.tsx`, `src/v2/Tile3D.tsx`, `src/v2/Token3D.tsx`.
  - Routing `/v2` và nút chuyển đổi `Chế độ 3D (v2)` <-> `Chế độ 2D (v1)` trong `src/App.tsx`.

## 2. Tiêu chí Nghiệm thu
| STT | Hạng mục | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | Truy cập `/v2` hoặc bấm nút 3D | Mở `<Canvas>` 3D với 32 ô bàn cờ, ánh sáng, đổ bóng & `OrbitControls`. | ✅ Đạt |
| 2 | Nhà & Quân cờ 3D | Nhà Cấp 1 (hộp màu), Biểu tượng Cấp 2 (chóp vàng phát sáng), Quân cờ 3D. | ✅ Đạt |
| 3 | Tương thích 100% v1 | Dùng chung `gameStore.ts`, Modals & Bot AI hoạt động bình thường ở cả 2D và 3D. | ✅ Đạt |
| 4 | TypeScript & Build | `npx tsc --noEmit` (0 lỗi) & `npm run build` thành công. | ✅ Đạt |

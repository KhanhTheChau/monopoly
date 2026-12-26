# Tài liệu Nghiệm thu (Acceptance) — `04_EFFECTS_AND_JUICE`

## 1. Input / Output của Ticket
- **Input:** `docs/v1/03-UX-AND-EFFECTS.md`.
- **Output:** `Dice3D.tsx` (xoay nảy `500ms`), `CardModal.tsx` (lật thẻ 3D `rotateY`), `VictoryModal.tsx` (pháo giấy `canvas-confetti`).

## 2. Tiêu chí Nghiệm thu
| STT | Hạng mục | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | `Dice3D` | Xúc xắc xoay nảy khi tung, viền vàng khi đổ Đôi. | ✅ Đạt |
| 2 | `CardModal` | Lật thẻ 3D (`rotateY: 180 -> 0`) trong `500ms`. | ✅ Đạt |
| 3 | `VictoryModal` | Bắn pháo giấy `canvas-confetti` khi thắng. | ✅ Đạt |
| 4 | TypeScript & Build | `npx tsc --noEmit` (0 lỗi) & `npm run build` thành công. | ✅ Đạt |

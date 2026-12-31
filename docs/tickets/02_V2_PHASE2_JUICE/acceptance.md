# Spec & Acceptance — `v2 Phase 2 (3D Dice & Parabolic Token Jump)`

## 1. Input / Output
- **Input:** `dice` & `player.position` từ `useGameStore`.
- **Output:**
  - `src/v2/Dice3DScene.tsx`: 2 viên xúc xắc `RoundedBox` có chấm 6 mặt, nảy Parabol & dừng đúng mặt kết quả; hào quang vàng khi ra Đôi.
  - `src/v2/Token3D.tsx`: Quân cờ nhảy Parabol từng ô một kèm co giãn Squash & Stretch.

## 2. Tiêu chí Nghiệm thu
- `npx tsc --noEmit`: 0 lỗi.
- Tung xúc xắc trên `/v2` thấy xúc xắc nảy trên mặt bàn và quân cờ nhảy từng bước theo đường cong Parabol.

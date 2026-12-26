# Spec & Kiến trúc — `04_EFFECTS_AND_JUICE`

## 1. Input / Output của Ticket
- **Input:** `docs/v1/03-UX-AND-EFFECTS.md` và các components hiện có.
- **Output:**
  - `src/components/Dice3D.tsx`: 2 viên xúc xắc xoay nảy (`600ms`) bằng Framer Motion.
  - `src/components/Modals/CardModal.tsx`: Hiệu ứng lật thẻ 3D (`rotateY: 180 -> 0`, `500ms`).
  - `src/components/Modals/VictoryModal.tsx`: Bắn pháo giấy `canvas-confetti` khi mở.
  - `src/components/Tile.tsx`: Hiệu ứng nảy lò xo (`spring`) cho quân cờ và icon nhà/biểu tượng.

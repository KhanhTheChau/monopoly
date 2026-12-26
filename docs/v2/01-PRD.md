# 01 - Product Requirements Document (PRD) — v2 (Full 3D Edition)

## 1. Mục tiêu v2
- Nâng cấp trải nghiệm thị giác lên **Full 3D** bằng **Three.js + React Three Fiber (`@react-three/fiber`, `@react-three/drei`)** tại đường dẫn **`/v2`** (hoặc chuyển đổi trực tiếp `v1 (2D) <-> v2 (3D)` trên giao diện).
- **Bảo toàn 100% v1:** Không sửa đổi logic, luật chơi hay UI của v1 (`Board.tsx`, `Tile.tsx`). Toàn bộ v2 dùng chung `useGameStore` (`src/store/gameStore.ts`).

## 2. Tính năng cốt lõi v2 (3D)
1. **Bàn cờ 3D (`Board3D`):** Mặt bàn 32 ô có chiều sâu, ánh sáng môi trường + đổ bóng (`shadows`), hỗ trợ xoay/zoom camera mượt mà (`OrbitControls`).
2. **Công trình 3D (`Tile3D`):**
   - Nhà Cấp 1: Khối nhà 3D màu chủ sở hữu.
   - Biểu tượng Cấp 2: Tháp/Landmark 3D cao nổi bật + vòng sáng vàng miễn nhiễm mua lại.
   - Khu du lịch: Mô hình cây/núi 3D đặc trưng.
3. **Quân cờ 3D (`Token3D`):** Quân cờ hình trụ/chóp 3D nổi bật (Người thật có vòng sáng vàng).
4. **HUD & Modals dùng chung:** Tái sử dụng toàn bộ `ActionModal`, `AirportModal`, `CardModal`, `VictoryModal`, `DebugPanel` của v1 đè lên `<Canvas>` 3D.

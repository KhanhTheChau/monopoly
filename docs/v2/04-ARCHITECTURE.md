# 04 - Kiến trúc v2 (3D)

## 1. Tech Stack bổ sung
- `three`, `@types/three`
- `@react-three/fiber`, `@react-three/drei`

## 2. Cấu trúc `src/v2/` (Tách biệt hoàn toàn với v1)
```text
src/v2/
├── Board3D.tsx       # <Canvas> 3D + Ánh sáng + OrbitControls + HUD overlay
├── Tile3D.tsx        # Ô đất 3D (tính tọa độ X, Z từ row, col 9x9) + Nhà/Biểu tượng 3D
└── Token3D.tsx       # Quân cờ 3D của người chơi
```

- **Ánh xạ tọa độ 9x9 -> 3D `(x, z)`:**
  - `x = (tile.col - 5) * 1.1`
  - `z = (tile.row - 5) * 1.1`
- **Routing:** Hỗ trợ đường dẫn `/v2` (`window.location.pathname === '/v2'`) và nút chuyển đổi `2D (v1) <-> 3D (v2)`.

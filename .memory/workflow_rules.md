# Workflow Rules & Anti-Patterns (Frontend Game)

1. **Tách biệt Logic và UI:** Toàn bộ state và luật chơi nằm trong `src/store/gameStore.ts` (Zustand). Component React chỉ đọc state và gọi action, KHÔNG tính tiền hay xử lý luật trong component.
2. **Chống chồng chéo Animation:** Không dùng `setTimeout` rải rác trong UI. Mọi bước di chuyển/đợi Bot phải đi qua state `gamePhase` (State Machine) rõ ràng và khóa nút bấm khi đang chạy hiệu ứng.
3. **Strict TypeScript:** Cấm dùng `any`. Mọi hàm và props phải có type rõ ràng theo `docs/04-ARCHITECTURE.md`.
4. **Web Audio Policy:** Trình duyệt chặn âm thanh tự phát. Phải khởi tạo/resume `AudioContext` ở lần click đầu tiên của người dùng.
5. **Tối ưu 1 màn hình:** Bàn cờ luôn vừa khít `100vh` trên Desktop, không tạo thanh cuộn dọc/ngang.

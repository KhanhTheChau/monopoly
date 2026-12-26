# Luật 06: Hệ thống Buff Nhân vật (Skill System)

*Mỗi nhân vật có thể mang 1 hoặc nhiều kỹ năng. Hệ thống xử lý thông qua các Event Hooks trong `gameStore.ts`.*

## 1. Danh sách 4 Kỹ năng đặc biệt (Nhân vật Chính / Tài khoản VIP)

### Kỹ năng 1: Bàn Tay Vàng (Tăng tỷ lệ đổ đôi)
- **Hook:** `onRollDice`
- **Hiệu ứng:** Cộng thêm **+20%** tỷ lệ tung ra xúc xắc đôi (từ mức cơ bản `16.67%` lên `36.67%`).
- **Ràng buộc:** Vẫn tuân thủ luật tung đôi 3 lần liên tiếp sẽ vào tù.

### Kỹ năng 2: Sân Trượt Băng (Kéo đối thủ vào Biểu tượng)
- **Hook:** `onLandmarkBuilt` & `onOpponentLand`
- **Điều kiện:** Khi người chơi xây hoặc nâng cấp lên **Biểu tượng (Nhà Cấp 2)** tại ô `X`, tự động tạo vùng **Sân trượt băng** tại **3 ô ngay phía trước** ô `X` (tính theo chiều di chuyển tiến tới: `(X - 1 + 32) % 32`, `(X - 2 + 32) % 32`, `(X - 3 + 32) % 32`).
- **Hiệu ứng:** Khi **đối thủ** dừng chân tại bất kỳ ô nào trong 3 ô băng này -> Có **40% tỷ lệ kích hoạt** khiến đối thủ trượt thẳng tới ô Biểu tượng `X` (bỏ qua hiệu ứng ô vừa dừng, lập tức tính phí thuê tại ô `X`).
- **Giới hạn duy nhất:** Mỗi người chơi chỉ có tối đa **1 vùng Sân trượt băng** trên bàn cờ. Nếu sau đó người chơi tạo/nâng cấp thêm Biểu tượng mới tại ô `Y`, hệ thống cho phép chọn (hoặc tự động) **chuyển băng sang ô `Y` và xóa băng ở ô `X`**.

### Kỹ năng 3: Đạo Chích Lướt Gió (Cướp tiền khi vượt mặt)
- **Hook:** `onPassOpponent`
- **Hiệu ứng:** Trong lúc di chuyển từng ô, mỗi khi **đi ngang qua** ô đang có đối thủ đứng -> Lập tức cướp **30% tiền mặt hiện có** của đối thủ đó (làm tròn xuống hàng chục).
- **Ngoại lệ:** Không kích hoạt nếu đối thủ đang ở trạng thái **Trong tù** (`inJail = true`) hoặc đã phá sản.

### Kỹ năng 4: Bước Nhảy Khởi Đầu (Quay về Ô xuất phát)
- **Hook:** `onTurnActionComplete`
- **Hiệu ứng:** Sau khi hoàn tất xử lý ô dừng chân (và không bị vào tù), có **20% tỷ lệ** kích hoạt thông báo cho phép người chơi chọn **Bay thẳng về Ô xuất phát (Ô 0)**.
- **Tương tác:** Khi chọn quay về Ô 0 -> Nhận thưởng `+$300` và kích hoạt luôn **Luật nâng cấp nhà cấp 1 tại Ô xuất phát**.

## 2. Cấu hình Nhân vật mặc định trong v1 (`src/data/charactersData.ts`)
1. **Nhân vật Chính (Tài khoản của bạn):** Trang bị đầy đủ cả **4 kỹ năng trên**.
2. **Người chơi thường (Dùng cho Bot/Người khác):** Không có buff (cân bằng chuẩn).

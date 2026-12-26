# 01 - Product Requirements Document (PRD)

## 1. Tổng quan dự án
- **Tên game:** Cờ Tỷ Phú Việt Nam (Web Edition — Modern Rules).
- **Mục tiêu v1:** Xây dựng game Cờ Tỷ Phú nhịp chơi nhanh, kịch tính trên trình duyệt Desktop, kết hợp luật hiện đại (Đất 2 cấp, Mua lại, Khu du lịch, Sân bay, Buff nhân vật, 4 điều kiện thắng) cùng hiệu ứng hình ảnh mượt mà (xúc xắc 3D, quân cờ nhảy từng ô, lật thẻ 3D, pháo giấy) và âm thanh tổng hợp bằng Web Audio API.
- **Chủ đề:** Các tỉnh thành và khu du lịch nổi tiếng của Việt Nam.

## 2. Chế độ chơi & Người chơi
- **Số lượng:** Từ 2 đến 4 người chơi.
- **Loại người chơi:** Linh hoạt giữa **Người thật** (chơi chung 1 máy) và **Bot AI** (mặc định 1 Người vs 3 Bot AI).
- **Tùy chỉnh trước khi chơi:** Chọn tên, màu/biểu tượng quân cờ, chọn **Nhân vật (Buff)** và bật/tắt Bot AI.

## 3. Tính năng cốt lõi (Core Features v1)
- **Bàn cờ 32 ô (Grid 9x9):** Vừa khít 1 màn hình Desktop (`100vh`), gồm 4 ô góc (Trạm khởi hành, Thăm tù, Sân bay, Vào tù), 16 ô đất (8 cặp màu), 4 Khu du lịch đặc biệt, ô Cơ hội, Khí vận và Thuế.
- **Cơ chế bất động sản hiện đại:**
  - Đất thường 2 cấp: Cấp 1 (Nhà — có thể bị đối thủ mua lại) và Cấp 2 (Biểu tượng/Landmark — khóa cứng, miễn nhiễm mua lại).
  - Khu du lịch: Chỉ mua 1 lần, miễn nhiễm mua lại, phí thuê tăng lũy tiến.
- **4 Điều kiện thắng:** Thắng 4 cặp màu, Thắng 1 hàng, Thắng 4/4 Khu du lịch, hoặc Thắng Phá sản.
- **Hệ thống Buff Nhân vật (Extensible):** Thiết kế sẵn khung Event Hooks kèm 2–3 nhân vật mẫu để dễ mở rộng thêm kỹ năng về sau.
- **Hiệu ứng & Âm thanh (Game Juice):** Xúc xắc 3D, quân cờ nhảy từng ô, chữ tiền bay lên, lật thẻ 3D, rung màn hình, pháo giấy và âm thanh Web Audio API.

## 4. Các màn hình chính (Screens)
1. **Màn hình Thiết lập (Setup Modal):** Chọn số người chơi, bật/tắt Bot, chọn Nhân vật (Buff), nút "Bắt đầu chơi".
2. **Màn hình Bàn cờ (Main Board):**
   - Bàn cờ vuông 32 ô căn giữa, không cuộn trang.
   - Trung tâm bàn cờ: Thẻ thông tin người chơi (tiền, buff, trạng thái), khay tung xúc xắc 3D, nút hành động và Nhật ký sự kiện (Action Log).
   - Thanh công cụ góc: Tắt/bật âm thanh, xem Luật nhanh, bật/tắt **Bảng Debug** (nhập tay số xúc xắc để test).
3. **Màn hình Kết thúc (Victory Modal):** Vinh danh người thắng kèm lý do thắng (VD: Thắng 1 hàng / 4 cặp màu), hiệu ứng pháo giấy và nút "Chơi lại".

## 5. Phạm vi KHÔNG làm ở v1 (Out of Scope)
- Không làm Multiplayer Online (Socket.io / Firebase / tạo phòng qua mạng).
- Không làm Đăng nhập, lưu tài khoản, bảng xếp hạng (Backend/Database).
- Không làm Đấu giá đất (Auction), Giao dịch/Trao đổi đất tự do (Trading) hoặc Thế chấp ngân hàng.
- Chưa tối ưu giao diện màn hình dọc điện thoại (ưu tiên Desktop trước).

# Luật 03: Đất 2 Cấp, Mua lại, Khu du lịch & Điều kiện Thắng

## 1. Ô Đất thường (2 Cấp) & Công thức làm tròn
- **Quy tắc làm tròn chuẩn:** Mọi phép tính phần trăm (phí thuê, giá mua lại, giảm giá Buff) đều dùng công thức làm tròn đến hàng chục: `Math.round(amount / 10) * 10`.
- **Cấp 1 — Nhà (`level = 1`):**
  - Vào ô đất trống: Được mua và xây Nhà ngay với giá = `price` (áp dụng giảm giá Buff nếu có).
  - Phí thuê khi người khác vào: `50%` giá gốc (`round10(0.5 * price)`).
  - **Quyền Mua lại (Takeover):** Sau khi trả phí thuê ở ô Cấp 1, đối thủ được quyền **Mua lại** ô đất đó với giá = `round10(1.5 * price)` (áp dụng giảm giá Buff nếu có).
- **Cấp 2 — Biểu tượng / Landmark (`level = 2`):**
  - Đạt được theo 2 cách:
    1. Chính chủ đi lại vào ô Cấp 1 của mình và trả thêm `1.0 * price` (áp dụng giảm giá Buff nếu có) để nâng cấp lên Biểu tượng.
    2. Đối thủ **Mua lại** ô Cấp 1 -> ô đất đó tự động nâng thẳng lên **Cấp 2 (Biểu tượng)** cho chủ mới.
  - **Bảo vệ tuyệt đối:** Ô Cấp 2 **KHÔNG THỂ bị mua lại**.
  - Phí thuê Cấp 2: `150%` giá gốc (`round10(1.5 * price)`).
- **Thưởng đủ cặp màu:** Nếu sở hữu đủ cả 2 ô cùng màu, phí thuê của cả 2 ô đó được **nhân đôi (x2)**.

### Bảng giá thuê chi tiết (Đất thường)
| Ô | Tên | Giá gốc | Thuê Cấp 1 | Thuê Cấp 1 (x2) | Thuê Cấp 2 | Thuê Cấp 2 (x2) | Giá Mua lại |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Cà Mau | $80 | $40 | $80 | $120 | $240 | $120 |
| 2 | Bến Tre | $100 | $50 | $100 | $150 | $300 | $150 |
| 5 | Cần Thơ | $120 | $60 | $120 | $180 | $360 | $180 |
| 7 | Vũng Tàu | $140 | $70 | $140 | $210 | $420 | $210 |
| 9 | Phan Thiết | $160 | $80 | $160 | $240 | $480 | $240 |
| 11 | Nha Trang | $180 | $90 | $180 | $270 | $540 | $270 |
| 13 | Quy Nhơn | $200 | $100 | $200 | $300 | $600 | $300 |
| 14 | Hội An | $220 | $110 | $220 | $330 | $660 | $330 |
| 17 | Huế | $240 | $120 | $240 | $360 | $720 | $360 |
| 18 | Đà Nẵng | $260 | $130 | $260 | $390 | $780 | $390 |
| 21 | Hải Phòng | $280 | $140 | $280 | $420 | $840 | $420 |
| 22 | Vinh | $300 | $150 | $300 | $450 | $900 | $450 |
| 25 | Biên Hòa | $320 | $160 | $320 | $480 | $960 | $480 |
| 26 | Bình Dương | $340 | $170 | $340 | $510 | $1,020 | $510 |
| 30 | Hà Nội | $380 | $190 | $380 | $570 | $1,140 | $570 |
| 31 | TP.HCM | $420 | $210 | $420 | $630 | $1,260 | $630 |

## 2. Ô Khu du lịch (Resort)
- Chỉ mua/xây **1 lần duy nhất** (`level = 1`), giá `$200`.
- **Miễn nhiễm mua lại** ngay từ khi sở hữu.
- Phí thuê lũy tiến theo số Khu du lịch chủ sở hữu đang nắm giữ:
  - 1 khu: `$100` | 2 khu: `$200` | 3 khu: `$400` | 4 khu: Thắng ngay lập tức.

## 3. Bốn Điều kiện Thắng (Win Conditions)
Trận đấu kết thúc ngay lập tức khi có 1 người chơi đạt bất kỳ điều kiện nào. Nếu 1 hành động thỏa mãn nhiều điều kiện cùng lúc, kiểm tra theo thứ tự ưu tiên sau:
1. **Thắng Khu du lịch (`ALL_RESORTS`):** Sở hữu đủ **4/4 Khu du lịch**.
2. **Thắng 1 hàng (`FULL_LINE`):** Sở hữu toàn bộ 5 ô có thể mua (4 ô đất + 1 khu du lịch) nằm trên cùng 1 cạnh bàn cờ.
3. **Thắng 4 cặp màu (`FOUR_COLOR_SETS`):** Sở hữu trọn bộ 4 nhóm màu bất kỳ cùng lúc.
4. **Thắng Phá sản (`LAST_STANDING`):** Tất cả đối thủ còn lại đều phá sản.

## 4. Phá sản (Bankruptcy)
- Khi phải trả tiền mà `money < số tiền nợ`:
  1. **Thứ tự tự động bán tài sản:** Bán từ ô có giá trị thu hồi **thấp nhất đến cao nhất** (ưu tiên Đất thường Cấp 1 -> Đất thường Cấp 2 -> Khu du lịch) cho đến khi `money >= số tiền nợ` hoặc hết tài sản.
  2. **Giá trị thu hồi:** Cố định bằng `50%` **giá gốc đã đầu tư** (Cấp 1 / Resort: `round10(0.5 * price)`; Cấp 2: `round10(0.5 * 2 * price) = price`), không phụ thuộc Buff giảm giá lúc mua.
- Nếu bán sạch tài sản vẫn không đủ (`money < số tiền nợ`):
  - Người chơi **Phá sản** (`isBankrupt = true`), toàn bộ đất còn lại trả về vô chủ (`ownerId = null, level = 0`).
  - **Chuyển tiền cho chủ nợ:** Nếu phá sản do nợ tiền thuê của đối thủ, đối thủ nhận **toàn bộ số tiền mặt còn lại** (bao gồm tiền bán tài sản) của người phá sản; `money` của người phá sản về `0`. Nếu nợ Ngân hàng/Thuế/Thẻ, tiền thu hồi về Ngân hàng.

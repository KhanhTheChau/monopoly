# Luật 01: Bàn cờ 32 Ô & Tiền tệ

## 1. Tiền tệ
- **Đơn vị:** `$`
- **Tiền khởi điểm:** `$2,000` / người chơi.
- **Qua hoặc dừng tại Trạm khởi hành (Ô 0):** Nhận `+$300`.

## 2. Cấu trúc bàn cờ (32 ô, đánh số 0 -> 31 theo chiều kim đồng hồ, Grid 9x9)
- **4 Ô góc:**
  - `0`: **Trạm khởi hành (GO)**
    - **Đi qua ô 0:** Nhận `+$300`.
    - **Dừng chính xác tại ô 0** (hoặc bay về ô 0 nhờ kỹ năng/thẻ bài): Nhận `+$300` **VÀ** được quyền chọn **1 ô đất Cấp 1 bất kỳ** mà mình đang sở hữu trên toàn bàn cờ để **nâng cấp thẳng lên Biểu tượng (Cấp 2)** (trả chi phí nâng cấp `1.0 * price`; nếu chưa có ô Cấp 1 nào hoặc không đủ tiền thì bỏ qua).

  - `8`: **Thăm tù (JAIL)** — Đứng an toàn nếu chỉ đi ngang.
  - `16`: **Sân bay (AIRPORT)** — Chọn bay thẳng tới **bất kỳ ô nào** trên bàn cờ ở lượt kế tiếp (hoặc bay ngay lập tức, trả phí `$50`).
  - `24`: **Vào tù (GO_TO_JAIL)** — Bay thẳng tới ô `8` (`inJail = true`), không nhận tiền qua ô `0`.

- **4 Khu du lịch đặc biệt (RESORT — mỗi cạnh 1 ô, giá `$200`):**
  - `4`: Đảo Phú Quốc | `12`: Vịnh Hạ Long | `20`: Đồi chè Đà Lạt | `28`: Đỉnh Fansipan Sa Pa.

- **8 Ô chức năng:**
  - **Cơ hội (CHANCE):** `10`, `19`, `29`.
  - **Khí vận (CHEST):** `3`, `15`, `27`.
  - **Thuế (TAX):** `6` (Thuế lợi tức `-$150`), `23` (Thuế đặc biệt `-$200`).

- **16 Ô Đất thường (8 cặp màu, mỗi cặp 2 ô):**
  - **Cạnh 1 (Ô 1–7):**
    - Nâu (`brown`): `1` Cà Mau (`$80`), `2` Bến Tre (`$100`).
    - Xanh nhạt (`lightblue`): `5` Cần Thơ (`$120`), `7` Vũng Tàu (`$140`).
  - **Cạnh 2 (Ô 9–15):**
    - Hồng (`pink`): `9` Phan Thiết (`$160`), `11` Nha Trang (`$180`).
    - Cam (`orange`): `13` Quy Nhơn (`$200`), `14` Hội An (`$220`).
  - **Cạnh 3 (Ô 17–23):**
    - Đỏ (`red`): `17` Huế (`$240`), `18` Đà Nẵng (`$260`).
    - Vàng (`yellow`): `21` Hải Phòng (`$280`), `22` Vinh (`$300`).
  - **Cạnh 4 (Ô 25–31):**
    - Xanh lá (`green`): `25` Biên Hòa (`$320`), `26` Bình Dương (`$340`).
    - Xanh dương đậm (`darkblue`): `30` Hà Nội (`$380`), `31` TP.HCM (`$420`).

## 3. Bảng tọa độ Grid 9x9 & Cạnh bàn cờ (`BoardSide`)
> Hệ tọa độ `(row, col)` đánh số từ `1` đến `9` (theo CSS Grid `grid-cols-9 grid-rows-9`). Đi theo chiều kim đồng hồ bắt đầu từ góc dưới-phải `(9, 9)`:

- **Góc & Cạnh Dưới (`BOTTOM`, `row = 9`, `col: 9 -> 1`):**
  - `0` (9,9) GO | `1` (9,8) Cà Mau | `2` (9,7) Bến Tre | `3` (9,6) Khí vận | `4` (9,5) Phú Quốc (Resort) | `5` (9,4) Cần Thơ | `6` (9,3) Thuế lợi tức | `7` (9,2) Vũng Tàu | `8` (9,1) Thăm tù
- **Cạnh Trái (`LEFT`, `col = 1`, `row: 8 -> 1`):**
  - `9` (8,1) Phan Thiết | `10` (7,1) Cơ hội | `11` (6,1) Nha Trang | `12` (5,1) Hạ Long (Resort) | `13` (4,1) Quy Nhơn | `14` (3,1) Hội An | `15` (2,1) Khí vận | `16` (1,1) Sân bay
- **Cạnh Trên (`TOP`, `row = 1`, `col: 2 -> 9`):**
  - `17` (1,2) Huế | `18` (1,3) Đà Nẵng | `19` (1,4) Cơ hội | `20` (1,5) Đà Lạt (Resort) | `21` (1,6) Hải Phòng | `22` (1,7) Vinh | `23` (1,8) Thuế đặc biệt | `24` (1,9) Vào tù
- **Cạnh Phải (`RIGHT`, `col = 9`, `row: 2 -> 8`):**
  - `25` (2,9) Biên Hòa | `26` (3,9) Bình Dương | `27` (4,9) Khí vận | `28` (5,9) Sa Pa (Resort) | `29` (6,9) Cơ hội | `30` (7,9) Hà Nội | `31` (8,9) TP.HCM

**5 ô có thể mua trên mỗi cạnh (dùng cho điều kiện thắng `FULL_LINE`):**
- `BOTTOM`: `[1, 2, 4, 5, 7]`
- `LEFT`: `[9, 11, 12, 13, 14]`
- `TOP`: `[17, 18, 20, 21, 22]`
- `RIGHT`: `[25, 26, 28, 30, 31]`

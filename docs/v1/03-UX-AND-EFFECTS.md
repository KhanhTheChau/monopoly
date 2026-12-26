# 03 - UX, Giao diện & Hiệu ứng Hình ảnh (Game Juice)

## 1. Bố cục màn hình Desktop (100vh)
- **Bàn cờ:** Grid `9x9` (32 ô: 4 góc + 7 ô mỗi cạnh), kích thước vuông căn giữa (`h-[96vh] aspect-square`), không tạo thanh cuộn.
- **Trung tâm bàn cờ (`col-span-7 row-span-7`):**
  - **Trên cùng:** 2–4 thẻ Người chơi (Avatar, Tên, Tiền, Badge Nhân vật/Buff, viền sáng phát quang ở người đang tới lượt).
  - **Chính giữa:** Khay tung 2 viên xúc xắc 3D + Nút hành động chính (Tung xúc xắc / Kết thúc lượt).
  - **Dưới cùng:** Hộp Nhật ký sự kiện (Action Log) tự cuộn 5 dòng gần nhất.
- **Góc màn hình:** Nút Tắt/Bật âm thanh, nút Luật nhanh, nút bật bảng **Debug** (nhập tay `d1, d2`).

## 2. Hiệu ứng theo cơ chế Luật mới (Framer Motion + CSS)

### A. Xúc xắc & Di chuyển
- **Xúc xắc 3D:** 2 khối lập phương CSS 3D xoay nhiều trục + nảy nhẹ trong `600ms`, dừng đúng mặt số. Nếu ra **Đôi (Double)** -> chớp viền vàng + chữ `"ĐỔ ĐÔI! +1 LƯỢT"` bay lên giữa bàn cờ.
- **Quân cờ nhảy từng ô:** Dùng Framer Motion dịch chuyển theo từng ô (`180ms/ô`) có độ nảy lên xuống (scale + translateY) và để lại vệt sáng mờ ngắn.
- **Hiệu ứng Sân bay (Ô 16):** Khi chọn ô đích, các ô hợp lệ sáng viền xanh dương nhấp nháy; khi xác nhận bay, quân cờ thu nhỏ rồi hiện icon máy bay ✈️ bay theo đường cong thẳng tới ô đích trong `700ms`.

### B. Đất 2 Cấp, Mua lại & Khu du lịch
- **Xây Nhà (Cấp 1):** Icon ngôi nhà 🏠 rơi từ trên xuống (`y: -20 -> 0`) kèm hiệu ứng nảy lò xo (`spring`).
- **Nâng cấp Biểu tượng / Mua lại (Cấp 2):**
  - Biểu tượng Landmark 🏛️/👑 đập xuống ô đất (`scale: 1.8 -> 1`) kèm **rung nhẹ ô đất** và vòng sóng lan tỏa màu chủ sở hữu.
  - Hiện icon **Khiên khóa vàng 🛡️** ở góc ô để báo hiệu miễn nhiễm mua lại.
  - Nếu là **Mua lại (Takeover)**: Viền màu ô đất quét chuyển từ màu chủ cũ sang màu chủ mới trong `400ms`.
- **Khu du lịch (Resort):** Nền ô có ánh sáng lấp lánh nhẹ (shimmer CSS) và icon riêng (🌴/🏔️) + khiên khóa ngay khi mua.
- **Đủ cặp màu (x2 phí thuê):** Cả 2 ô cùng màu phát sáng nhẹ nhịp nhàng (pulse border) và hiện huy hiệu `x2`.

### C. Phản hồi Tiền, Thẻ bài, Buff & Chiến thắng
- **Tiền bay lên (Floating Text):** Hiện `+$300` (xanh lá) hoặc `-$200` (đỏ) bay lên `40px` và mờ dần trong `1000ms` ngay tại thẻ người chơi bị đổi tiền.
- **Kích hoạt Buff Nhân vật:** Khi một Hook buff được kích hoạt (VD: giảm 15% mua đất, +$100 qua ô 0), hiện một Toast/Badge nhỏ lóe sáng vàng ngay cạnh tên người chơi trong `1200ms` (VD: `⚡ Thương gia: -15%`).
- **Lật thẻ 3D (Cơ hội / Khí vận):** Modal hiện mặt úp rồi xoay 180 độ theo trục Y (`rotateY`) trong `500ms` để lộ nội dung.
- **Rung màn hình (Screen Shake):** Rung nhẹ toàn bộ khung bàn cờ `300ms` khi mất từ `$200` trở lên, bị mua lại đất hoặc Vào tù (kèm hiệu ứng thanh chấn song sắt rơi xuống ở ô Thăm tù).
- **Chiến thắng (4 Điều kiện):**
  - Nếu thắng **4 cặp màu / 1 hàng / 4 Khu du lịch**: Highlight phát sáng toàn bộ các ô tạo nên chiến thắng trong `1000ms` trước khi bật Victory Modal.
  - Bắn pháo giấy `canvas-confetti` nhiều đợt + Banner lớn ghi rõ kiểu thắng (VD: **THẮNG 1 HÀNG!**).

## 3. Âm thanh tổng hợp (Web Audio API — `src/utils/sound.ts`)
- `playDiceRoll()`: Tiếng lắc xúc xắc lách cách.
- `playStep()`: Tiếng "bộp" nhẹ mỗi bước nhảy.
- `playCashIn()` / `playCashOut()`: Tiếng tiền leng keng / tiếng trầm mất tiền.
- `playBuild()` / `playLandmark()`: Tiếng đặt nhà nhẹ / tiếng "bùm" hoành tráng khi lên Biểu tượng hoặc Mua lại.
- `playAirplane()`: Tiếng gió rít nhẹ khi bay từ Sân bay.
- `playJail()`: Tiếng còi/chuông báo vào tù.
- `playVictory()`: Chuỗi nốt nhạc chiến thắng.

## 4. Hàng đợi Animation Tuần tự (Animation Queue) & Khóa Nút bấm
> **Nguyên tắc:** Không chạy đè animation. Mọi hiệu ứng chính chạy tuần tự theo `GamePhase`, khóa toàn bộ nút thao tác của người chơi khi `phase` đang xử lý animation.

### Thứ tự chạy chuẩn trong 1 lượt
1. **Tung xúc xắc (`ROLL_DICE` -> `MOVING`):** Chạy `Dice3D` (`600ms`). Nếu ra Đôi -> hiện chữ `"ĐỔ ĐÔI! +1 LƯỢT"` (`600ms`).
2. **Di chuyển (`MOVING`):** Quân cờ nhảy từng ô (`180ms/ô`), hoặc bay Sân bay (`700ms`). Nếu qua ô `0` -> chạy `FloatingText` (`+$300`) + `BuffToast` (`1000ms`).
3. **Sự kiện ô (`TILE_ACTION`):**
   - Nếu mất `>= $200` hoặc bị Mua lại hoặc Vào tù -> chạy `ScreenShake` (`300ms`).
   - Nếu rút thẻ -> mở `CardModal` và chạy `rotateY` (`500ms`).
4. **Hành động (`BUY_OR_UPGRADE` / `TAKEOVER_PROMPT`):** Khi xác nhận -> chạy hiệu ứng Xây nhà / Đập Biểu tượng / Quét viền Mua lại (`400ms`) -> chuyển `CHECK_WIN`.
5. **Chiến thắng (`GAME_OVER`):** Highlight các ô thắng (`1000ms`) -> bật `VictoryModal` + `canvas-confetti`.

### Bảng khóa/mở nút bấm theo `GamePhase`
| `GamePhase` | Nút Tung xúc xắc | Nút Bảng Debug | Modal Hành động / Sân bay / Thẻ | Ghi chú |
| :--- | :--- | :--- | :--- | :--- |
| `SETUP` | Ẩn | Ẩn | Hiện `SetupModal` | — |
| `ROLL_DICE` | **Mở** (nếu là Người thật) | **Mở** | Ẩn (trừ nút Ra tù nếu `inJail`) | Khóa hoàn toàn nếu là lượt Bot |
| `MOVING` | **Khóa** | **Khóa** | Ẩn | Đang chạy animation nhảy ô |
| `TILE_ACTION` | **Khóa** | **Khóa** | Ẩn | Đang tính toán & chạy hiệu ứng tiền |
| `BUY_OR_UPGRADE` | **Khóa** | **Khóa** | **Mở** `ActionModal` | Khóa nếu là lượt Bot |
| `TAKEOVER_PROMPT` | **Khóa** | **Khóa** | **Mở** `ActionModal` (Mua lại) | Khóa nếu là lượt Bot |
| `AIRPORT_SELECT` | **Khóa** | **Khóa** | **Mở** chọn ô trên bàn cờ | Khóa nút bay nếu `money < $50` |
| `CARD_MODAL` | **Khóa** | **Khóa** | **Mở** `CardModal` | — |
| `GAME_OVER` | **Khóa** | **Khóa** | **Mở** `VictoryModal` | — |

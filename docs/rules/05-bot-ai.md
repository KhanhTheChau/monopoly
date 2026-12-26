# Luật 05: Hành vi Bot AI

- **Độ trễ:** `700ms–900ms` giữa mỗi bước để người chơi kịp quan sát.
- **Điều kiện cứng:** Mọi hành động tiêu tiền (Mua, Nâng cấp, Mua lại, Bay Sân bay) đều phải kiểm tra `player.money >= actualCost` trước khi thực hiện.
- **Ưu tiên mua đất / Khu du lịch:** Bot luôn mua nếu sau khi mua còn lại tối thiểu `$200` (riêng Khu du lịch hoặc ô giúp hoàn thành Cặp màu/1 Hàng, Bot mua ngay miễn `money >= actualCost`).
- **Nâng cấp Biểu tượng (Cấp 2):** Tự động nâng cấp khi quay lại ô của mình nếu `money >= actualCost` và còn lại trên `$300` (hoặc `money >= actualCost + 300`).
- **Mua lại (Takeover):** Bot quyết định mua lại ô Cấp 1 của đối thủ nếu `money >= actualCost` VÀ:
  - Ô đó giúp Bot hoàn thành cặp màu hoặc chặn đối thủ thắng, HOẶC
  - Sau khi mua lại Bot vẫn còn trên `$400`.
- **Sân bay (Ô 16):** Nếu `money < $50`, Bot chọn **Bỏ qua**. Ngược lại, Bot ưu tiên bay tới: Khu du lịch trống -> Ô giúp hoàn thành cặp màu -> Ô đất trống đắt nhất -> Ô Cấp 1 của mình để nâng Biểu tượng.
- **Ra tù:** Ở lượt 1 & 2, nếu `money > $350` trả `$100` ra ngay; ngược lại tung xúc xắc cầu may. Ở lượt 3, bắt buộc trả `$100` (hoặc bán tài sản/phá sản).

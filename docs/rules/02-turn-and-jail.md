# Luật 02: Lượt chơi, Tung đôi, Sân bay & Vào tù

## 1. Quy trình 1 lượt
1. Tung **2 viên xúc xắc** (`1–6`).
2. Quân cờ nhảy từng ô theo tổng điểm.
3. Xử lý sự kiện ô dừng chân (Mua / Nâng cấp / Trả phí & Mua lại / Rút thẻ / Đóng thuế / Vào tù / Sân bay).
4. Kiểm tra **Điều kiện thắng** ngay sau khi đổi chủ sở hữu đất.
5. Nếu tung đôi (và chưa vào tù) -> được tung tiếp; ngược lại -> chuyển lượt.

## 2. Luật tung đôi (Doubles)
- 2 viên xúc xắc bằng nhau (`d1 === d2`): Được tung thêm 1 lượt (`doubleCount += 1`).
- Tung đôi **3 lần liên tiếp** trong cùng một lượt (`doubleCount === 3`): **Vào tù ngay lập tức** (tới ô `8`, `inJail = true`, `doubleCount = 0`, không nhận `$300`, kết thúc lượt ngay).
- **Bảng Debug:** Khi nhập tay `d1, d2` từ `DebugPanel`, hệ thống **bỏ qua** hook `onRollDice` của Buff nhân vật để đảm bảo kết quả test chính xác.

## 3. Luật Vào tù (Jail)
- Khi `inJail = true`, đầu lượt xử lý như sau:
  - **Lượt 1 & Lượt 2 trong tù (`jailTurns < 2`):** Chọn 1 trong 2:
    1. **Trả `$100`** (nếu `money >= 100`) để ra tù ngay (`inJail = false, jailTurns = 0`) và tung xúc xắc bình thường.
    2. **Tung xúc xắc cầu may:** Nếu ra **đôi** -> ra tù (`inJail = false, jailTurns = 0`) và đi theo tổng điểm vừa tung, **KHÔNG** được tung thêm lượt nữa (`doubleCount = 0`). Nếu không ra đôi -> `jailTurns += 1` và mất lượt.
  - **Lượt 3 trong tù (`jailTurns === 2`):** **Khóa** lựa chọn tung cầu may, bắt buộc trả `$100` để ra tù rồi mới tung xúc xắc. Nếu `money < $100`, hệ thống tự động bán tài sản; nếu bán hết vẫn `< $100` -> **Phá sản** ngay tại tù.

## 4. Luật Sân bay (Ô 16)
- Khi dừng tại ô `16`, người chơi được quyền chọn **1 ô bất kỳ** trên bàn cờ để bay thẳng tới (phí bay `$50`, nếu bỏ qua thì đứng yên). Nếu bay vượt qua ô `0` vẫn nhận `+$300`.
- **Nếu `money < $50`:** Khóa nút chọn ô bay trên UI, chỉ cho phép bấm **"Bỏ qua / Đứng yên"** (không ép phá sản).

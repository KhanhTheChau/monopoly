# Luật 04: Thẻ Cơ Hội & Khí Vận (16 Thẻ)

> **Quy tắc chung:**
> - Thẻ **Lùi lại 3 bước**: **Không** nhận `$300` nếu lùi qua ô `0`, nhưng **có** kích hoạt sự kiện ô đích (kể cả Sân bay).
> - Thẻ **Vào tù**: Reset `doubleCount = 0`, tới ô `8` (`inJail = true`), không nhận `$300`, kết thúc lượt ngay.
> - Thẻ **Mừng sinh nhật**: Chỉ thu từ người chơi `!isBankrupt`; nếu người đó có `< $50`, thu tối đa số tiền họ đang có (không ép phá sản).

## Thẻ Cơ Hội (`CHANCE` — 8 thẻ)
| ID | Tên thẻ | Effect Type | Payload | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `chance_1` | Trúng thưởng du lịch | `MONEY` | `{ amount: 200 }` | Nhận `+$200`. |
| `chance_2` | Về Trạm khởi hành | `MOVE_TO` | `{ tileId: 0, collectGo: true }` | Tiến thẳng tới ô `0` và nhận `+$300`. |
| `chance_3` | Vượt đèn đỏ | `MONEY` | `{ amount: -150 }` | Đóng phạt `-$150`. |
| `chance_4` | Bay tới Sân bay | `MOVE_TO` | `{ tileId: 16, collectGo: true }` | Di chuyển tới ô `16` (kích hoạt chọn ô bay). |
| `chance_5` | Vào tù ngay lập tức | `GO_TO_JAIL` | `{}` | Tới ô `8` (`inJail = true`), không nhận `$300`. |
| `chance_6` | Lùi lại 3 bước | `MOVE_RELATIVE` | `{ steps: -3 }` | Lùi 3 ô và xử lý sự kiện ô dừng chân. |
| `chance_7` | Sửa chữa nhà cửa | `REPAIR` | `{ perProperty: 50 }` | Trả `$50` cho mỗi ô đất/biểu tượng đang sở hữu. |
| `chance_8` | Chuyến du lịch Phú Quốc | `MOVE_TO` | `{ tileId: 4, collectGo: true }` | Di chuyển thẳng tới ô `4` (qua ô `0` nhận `+$300`). |

## Thẻ Khí Vận (`CHEST` — 8 thẻ)
| ID | Tên thẻ | Effect Type | Payload | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| `chest_1` | Hoàn thuế ngân hàng | `MONEY` | `{ amount: 150 }` | Nhận `+$150`. |
| `chest_2` | Thưởng dự án | `MONEY` | `{ amount: 250 }` | Nhận `+$250`. |
| `chest_3` | Khám sức khỏe | `MONEY` | `{ amount: -100 }` | Trả `-$100`. |
| `chest_4` | Đóng học phí | `MONEY` | `{ amount: -120 }` | Trả `-$120`. |
| `chest_5` | Mừng sinh nhật | `COLLECT_FROM_PLAYERS` | `{ amount: 50 }` | Nhận `+$50` từ mỗi người chơi khác còn sống. |
| `chest_6` | Nhặt được ví tiền | `MONEY` | `{ amount: 100 }` | Nhận `+$100`. |
| `chest_7` | Đầu tư sinh lời | `MONEY` | `{ amount: 200 }` | Nhận `+$200`. |
| `chest_8` | Quỹ từ thiện | `MONEY` | `{ amount: -100 }` | Đóng góp `-$100`. |

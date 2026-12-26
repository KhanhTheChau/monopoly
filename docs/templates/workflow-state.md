# Workflow State — [TICKET-ID]

> **Anti-Drift:** Đọc file này trước khi tiếp tục nếu phiên chat bị ngắt quãng.

**Ticket:** [TICKET-ID] — [Tên tính năng]
**Cập nhật lần cuối:** [YYYY-MM-DD HH:mm]

## Tiến độ (Micro-Checklist)

| Bước | Mô tả chi tiết | Trạng thái | File output |
| :--- | :--- | :--- | :--- |
| **1.1** | Đọc `.memory/` & `docs/rules/` liên quan | ⬜ pending | — |
| **1.2** | Viết thiết kế & kịch bản test tay | ⬜ pending | `docs/tickets/[ID]/spec.md` |
| **2.1** | Triển khai code (Store / Utils / Components) | ⬜ pending | `src/...` |
| **3.1** | Kiểm tra TypeScript (`npx tsc --noEmit`) | ⬜ pending | Terminal |
| **3.2** | Viết tài liệu nghiệm thu & User test tay | ⬜ pending | `docs/tickets/[ID]/acceptance.md` |
| **4.1** | Build thử (`npm run build`) & Git Commit | ⬜ pending | Local Git |

**Quy ước:** `⬜ pending` -> `⏳ in_progress` -> `✅ done` (Chỉ đánh `✅ done` sau khi User gõ **Confirm**).

## Ghi chú gián đoạn
- Lần cuối làm tới: [...]
- Việc cần làm tiếp theo: [...]
- Lưu ý/Blocker: [...]

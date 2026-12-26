# Workflow State — 02_CORE_LOGIC

> **Anti-Drift:** Đọc file này trước khi tiếp tục nếu phiên chat bị ngắt quãng.

**Ticket:** 02_CORE_LOGIC — State Machine, Luật chơi cốt lõi & DebugPanel
**Cập nhật lần cuối:** 2026-12-26 11:44

## Tiến độ (Micro-Checklist)

| Bước | Mô tả chi tiết | Trạng thái | File output |
| :--- | :--- | :--- | :--- |
| **1.1** | Đọc `.memory/` & `docs/rules/` liên quan | ✅ done | — |
| **1.2** | Viết thiết kế (Input/Output & Kiến trúc) | ✅ done | `docs/tickets/02_CORE_LOGIC/spec.md` |
| **2.1** | Triển khai code (Store / Utils / Modals / Debug) | ✅ done | `src/...`, `README.md` |
| **3.1** | Kiểm tra TypeScript (`npx tsc --noEmit`) | ✅ done | Terminal |
| **3.2** | Viết tài liệu nghiệm thu & User test tay | ✅ done | `docs/tickets/02_CORE_LOGIC/acceptance.md` |
| **4.1** | Build thử (`npm run build`) & Git Commit | ✅ done | Local Git |

**Quy ước:** `⬜ pending` -> `⏳ in_progress` -> `✅ done` (Chỉ đánh `✅ done` sau khi User gõ **Confirm**).

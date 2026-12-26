# AGENTS.md — Luật làm việc cho AI Agent

## 1. Quy tắc tuyệt đối (Hard Rules)
- **KHÔNG CODE** cho đến khi người dùng gõ **"DUYỆT TÀI LIỆU - BẮT ĐẦU CODE"** hoặc giao một Ticket cụ thể trong `docs/05-TICKETS.md`.
- **ĐỌC BỐI CẢNH TRƯỚC:** Trước khi làm bất kỳ Ticket nào, BẮT BUỘC đọc:
  1. `docs/usage.md` (quy trình 4 bước & quy tắc dừng).
  2. `.memory/workflow_rules.md` và `.memory/rca_log.md` (tránh lặp lại lỗi cũ).
  3. File `workflow-state.md` của Ticket đang làm (chống mất bối cảnh).
  4. Các file luật liên quan trong `docs/rules/`.
- **STRICT STOP:** Kết thúc mỗi Bước lớn (Bước 1, 2, 3, 4), PHẢI dừng lại báo cáo và chờ người dùng gõ **"Confirm"** mới được làm tiếp.
- **LÀM ĐÚNG PHẠM VI:** Chỉ làm đúng Ticket đang mở, không tự ý sửa file luật trong `docs/rules/` khi chưa hỏi ý kiến.

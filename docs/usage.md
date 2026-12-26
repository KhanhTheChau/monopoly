# Hướng dẫn sử dụng Workflow (Monopoly Web — LITE VERSION)

## 1. Cơ chế Anti-Drift (Bắt buộc)
1. **Khởi tạo Ticket:** Copy `docs/templates/workflow-state.md` thành `docs/tickets/[ID]/workflow-state.md`.
2. **Cập nhật liên tục:** Đánh dấu `✅ done` ngay sau khi hoàn thành và được duyệt từng mục.
3. **STRICT STOP:** Cuối mỗi bước lớn (Bước 1, 2, 3, 4), **TUYỆT ĐỐI DỪNG LẠI**, tóm tắt kết quả và chỉ đi tiếp khi User gõ **"Confirm"**.
4. **Cập nhật Memory:** Nếu gặp lỗi cấu hình hoặc bug logic lặp lại, ghi ngay vào `.memory/rca_log.md`.

## 2. Quy trình 4 Bước Cốt Lõi (Cho mỗi Ticket)

### Bước 1: Thiết kế (Architect)
1. Đọc `.memory/workflow_rules.md`, `docs/04-ARCHITECTURE.md` và các file liên quan trong `docs/rules/`.
2. Viết ngắn gọn thiết kế vào `docs/tickets/[ID]/spec.md`: **Input/Output**, danh sách file sẽ tạo/sửa, các hàm/interface mới, và kịch bản test tay (Manual Test).
3. **Dừng lại:** Chờ User gõ **"Confirm"**.

### Bước 2: Triển khai Code (Dev)
1. Code đúng phạm vi `spec.md`, tuân thủ tách biệt Store/UI.
2. Cập nhật danh sách file đã sửa vào `workflow-state.md`.
3. **Dừng lại:** Chờ User gõ **"Confirm"**.

### Bước 3: Kiểm thử & QA (QA)
1. Chạy `npx tsc --noEmit` đảm bảo 0 lỗi TypeScript.
2. Tạo tài liệu nghiệm thu riêng tại `docs/tickets/[ID]/acceptance.md` (Input/Output, bảng Acceptance Criteria, bằng chứng kiểm thử và hướng dẫn test tay).
3. Sửa lỗi phát sinh (nếu có) và ghi RCA vào `.memory/rca_log.md`.
4. **Dừng lại:** Chờ User gõ **"Confirm"**.

### Bước 4: Đóng gói & Lưu mốc (Release)
1. Chạy `npm run build` xác nhận build thành công.
2. Cập nhật `workflow-state.md` thành `✅ done` toàn bộ.
3. Đề xuất lệnh `git add . && git commit -m "feat([ID]): ..."` để User lưu mốc an toàn.
4. **Dừng lại:** Chờ User gõ **"Confirm"** để chuyển Ticket tiếp theo.

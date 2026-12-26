# Tài liệu Nghiệm thu (Acceptance) — `05_AUDIO_AND_POLISH`

## 1. Input / Output của Ticket
- **Input:** `docs/v1/03-UX-AND-EFFECTS.md` & `.memory/workflow_rules.md`.
- **Output:** `src/utils/sound.ts` (Web Audio API), `src/components/Modals/QuickRulesModal.tsx`, nút Mute & Luật nhanh góc trên-phải.

## 2. Tiêu chí Nghiệm thu
| STT | Hạng mục | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- |
| 1 | Web Audio API | Phát tiếng tung xúc xắc & chiến thắng, tự resume `AudioContext`. | ✅ Đạt |
| 2 | Nút Tắt/Bật âm | Bấm Mute tắt toàn bộ âm thanh tức thì. | ✅ Đạt |
| 3 | Modal Luật nhanh | Hiển thị tóm tắt 5 luật cốt lõi rõ ràng. | ✅ Đạt |
| 4 | TypeScript & Build | `npx tsc --noEmit` (0 lỗi) & `npm run build` thành công. | ✅ Đạt |

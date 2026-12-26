# Spec & Kiến trúc — `05_AUDIO_AND_POLISH`

## 1. Input / Output của Ticket
- **Input:** `docs/v1/03-UX-AND-EFFECTS.md` (mục 3: Web Audio API) & `.memory/workflow_rules.md` (Web Audio Policy: resume `AudioContext` ở lần click đầu tiên).
- **Output:**
  - `src/utils/sound.ts`: Bộ tổng hợp âm thanh Web Audio API (không cần file `.mp3` ngoài): `playDiceRoll`, `playCashIn`, `playCashOut`, `playBuild`, `playVictory`, `setMuted`.
  - Nút **Tắt/Bật âm thanh** và nút **Luật nhanh (Quick Rules Modal)** ở góc trên-phải màn hình.
  - Hoàn thiện `README.md` bản v1.

## 2. Kịch bản Test tay
1. Bấm nút **Tung xúc xắc** -> Nghe tiếng lắc xúc xắc; mua đất -> Nghe tiếng xây nhà; thắng -> Nghe nhạc chiến thắng.
2. Bấm nút **Tắt âm thanh** -> Toàn bộ âm thanh im lặng.
3. Bấm nút **Luật nhanh** -> Mở Modal tóm tắt luật 32 ô, Đất 2 cấp, Sân bay, 4 Điều kiện thắng.

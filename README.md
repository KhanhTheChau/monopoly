<div align="center">

# 🎲 CỜ TỶ PHÚ VIỆT NAM — Modern Web Edition

**A Fast-Paced, Tactical Monopoly Experience Built for the Modern Web**

[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Zustand](https://img.shields.io/badge/State-Zustand-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)
[![Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

*Zero-install • Instant Play • 15–20 Minute Matches • Extensible Character Buff Engine*

</div>

---

## 🎯 Executive Summary (Tầm nhìn Sản phẩm)

Game Cờ Tỷ Phú truyền thống thường kéo dài 2–3 giờ và dễ rơi vào trạng thái nhàm chán ở giai đoạn cuối. **Cờ Tỷ Phú Việt Nam (Modern Web Edition)** tái thiết kế hoàn toàn trải nghiệm board game kinh điển thành một tựa game **chiến thuật nhịp độ nhanh (15–20 phút/ván)**, chạy mượt mà trực tiếp trên trình duyệt với **0 giây cài đặt**.

Sản phẩm kết hợp bản sắc địa danh Việt Nam (Hà Nội, TP.HCM, Đà Nẵng, Phú Quốc, Hạ Long, Đà Lạt, Sa Pa...) cùng các cơ chế hiện đại đã được chứng minh giúp tăng tỷ lệ giữ chân người chơi (retention): **Đất 2 cấp, Mua lại (Takeover), Sân bay chiến thuật, Buff Nhân vật và 4 Điều kiện thắng**.

---

## 💎 Key Differentiators (Điểm Khác Biệt Cốt Lõi)

| Cơ chế | Giá trị mang lại cho Người chơi |
| :--- | :--- |
| **🏠 Đất 2 Cấp & Takeover** | Loại bỏ thế trận "khóa bàn": Đối thủ có thể **Mua lại** ô Cấp 1 (`1.5x`) và nâng thẳng lên **Biểu tượng (Cấp 2)** để khóa bảo vệ tuyệt đối. |
| **🏝️ 4 Khu Du Lịch Chiến Thuật** | Miễn nhiễm mua lại, phí thuê tăng lũy tiến (`$100 → $200 → $400`). Sở hữu đủ 4/4 Khu du lịch giúp **thắng ngay lập tức**. |
| **✈️ Sân Bay Quốc Tế (Ô 16)** | Mở ra đột biến chiến thuật: Bay tới bất kỳ ô nào trên bàn cờ với `$50` để hoàn thành chuỗi thắng hoặc chặn đối thủ. |
| **⚡ Hệ thống Buff Nhân Vật** | Kiến trúc **Event Hooks** (`onPassGo`, `onBuildOrTakeover`, `onPayRent`, `onRollDice`) cho phép mở rộng hàng chục nhân vật mới chỉ bằng cấu hình dữ liệu. |
| **🏆 4 Điều Kiện Thắng** | Đa dạng chiến thuật: `ALL_RESORTS` (4 Khu du lịch), `FULL_LINE` (1 hàng 5 ô), `FOUR_COLOR_SETS` (4 cặp màu), hoặc `LAST_STANDING` (Phá sản). |
| **🤖 Smart Bot AI** | Hỗ trợ chơi đơn với 1–3 Bot AI có độ trễ quan sát tự nhiên (`800ms`), tự động tính toán ngưỡng an toàn tài chính và chiến thuật chặn đối thủ. |

---

## 🏗️ Technical Architecture & Scalability

Kiến trúc được thiết kế theo chuẩn **Production-Grade Frontend** nhằm tối ưu chi phí vận hành (Zero-Backend cho v1) và sẵn sàng mở rộng lên **Multiplayer Online (WebSocket)** ở v2:

- **Deterministic State Machine (`src/store/gameStore.ts`):** Toàn bộ luật chơi, tính tiền, phá sản và chuyển pha (`GamePhase`) được đóng gói trong Zustand Store, tách biệt 100% khỏi tầng hiển thị React.
- **Zero-Asset Audio Engine (`Web Audio API`):** Tự tổng hợp âm thanh thời gian thực, không cần tải file `.mp3` nặng nề.
- **100vh Responsive Viewport:** Bàn cờ Grid `9x9` (32 ô) luôn vừa khít một màn hình Desktop, không tạo thanh cuộn.

---

## 🚀 Quick Start

```bash
# 1. Cài đặt dependencies
npm install

# 2. Khởi chạy môi trường phát triển
npm run dev
```

Mở trình duyệt tại `http://localhost:5173` để trải nghiệm ngay.

---

## 🗺️ Product Roadmap
- **v1.0 (Current):** Core Engine 32 ô, Đất 2 cấp & Takeover, 16 thẻ Cơ hội/Khí vận, Buff Nhân vật, Bot AI, 3D Dice & Confetti, Web Audio API.
- **v2.0 (Planned):** Real-time Multiplayer (WebSocket/Room), Bảng xếp hạng (Leaderboard), Hệ thống Skin & Nhân vật mở rộng.

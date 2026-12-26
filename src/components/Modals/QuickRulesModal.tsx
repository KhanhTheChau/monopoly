import React from 'react';
import { BookOpen, X } from 'lucide-react';

interface QuickRulesModalProps {
  open: boolean;
  onClose: () => void;
}

export const QuickRulesModal: React.FC<QuickRulesModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Luật chơi nhanh</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ul className="space-y-2.5 text-sm text-slate-700">
          <li>
            <strong>1. Khởi đầu:</strong> Mỗi người có <strong>$2,000</strong>. Qua hoặc dừng tại ô 0 nhận <strong>+$300</strong>.
          </li>
          <li>
            <strong>2. Đất 2 Cấp & Mua lại:</strong> Ô Cấp 1 (🏠) có thể bị đối thủ <strong>Mua lại (1.5x)</strong> và nâng thẳng lên Cấp 2 (🏛️🛡️ — miễn nhiễm mua lại). Đủ cặp màu nhân đôi phí thuê.
          </li>
          <li>
            <strong>3. Khu du lịch (🏝️):</strong> Giá $200, miễn nhiễm mua lại, phí thuê tăng lũy tiến ($100 → $200 → $400).
          </li>
          <li>
            <strong>4. Sân bay (Ô 16) & Tù (Ô 8):</strong> Trả $50 để bay tới ô bất kỳ. Tung đôi 3 lần liên tiếp vào tù.
          </li>
          <li>
            <strong>5. 4 Điều kiện thắng:</strong> Sở hữu 4/4 Khu du lịch, 1 hàng 5 ô, 4 cặp màu, hoặc tất cả đối thủ phá sản.
          </li>
        </ul>

        <button
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm cursor-pointer"
        >
          Đã hiểu
        </button>
      </div>
    </div>
  );
};

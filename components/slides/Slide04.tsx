// Slide 04 — Phạm vi đồ án
import { CheckCircle2, XCircle, Globe } from "lucide-react";

const inScope = [
  "Thiết kế 14 thực thể (ERD → Relational Schema → Vật lý)",
  "Chuẩn hóa dữ liệu đạt ≥ 3NF (Third Normal Form)",
  "Cài đặt trên MySQL 8+ / MariaDB (engine InnoDB, utf8mb4)",
  "Ràng buộc toàn vẹn: PK, FK, UNIQUE, CHECK, DEFAULT",
  "Trigger, Stored Procedure, View và dữ liệu mẫu",
  "Cơ chế phân quyền RBAC (roles → permissions → modules)",
  "Chỉ mục (Index) và tối ưu hiệu suất truy vấn",
];

const prodScope = [
  "Đã triển khai hệ thống lõi lên cơ sở dữ liệu môi trường Production",
  "Xây dựng thành công Website thực tế để quản lý dự án & công việc",
];

const outScope = [
  "Không tối ưu phân tán cho dữ liệu quá lớn (Sharding/Cluster M-S)",
  "Không tích hợp các nền tảng AI nội bộ",
];

export default function Slide04() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-5">
        <div className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest mb-1">Chương I — Phạm vi</div>
        <h2 className="text-2xl font-bold text-white">
          Phạm vi & <span className="gradient-text">Kết quả đạt được</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-6 flex-1">
        {/* In scope */}
        <div className="flex-1 fade-up stagger-2 flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 size={18} className="text-[#10b981]" />
              <p className="text-sm font-bold text-[#86efac] uppercase tracking-wider">Phạm vi CSDL (Thực hiện)</p>
            </div>
            <div className="space-y-2">
              {inScope.map((item, i) => (
                <div key={i}
                  className="flex items-start gap-3 glass-card px-4 py-2"
                  style={{ animationDelay: `${0.04 * i}s`, borderLeft: "3px solid #10b98133" }}>
                  <span className="text-[#10b981] font-bold text-xs mt-0.5 flex-shrink-0">✓</span>
                  <p className="text-sm text-slate-300 leading-snug">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 glass-card p-4 mt-2" style={{ border: "1px solid rgba(59,130,246,0.3)", background: "rgba(59,130,246,0.05)" }}>
            <div className="flex items-center gap-2 mb-2">
               <Globe size={18} className="text-[#60a5fa]" />
               <p className="text-sm font-bold text-[#93c5fd] uppercase tracking-wider">Thực tế triển khai</p>
            </div>
            <div className="space-y-2 mb-3">
              {prodScope.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-[#60a5fa] font-bold text-xs mt-0.5 flex-shrink-0">🚀</span>
                  <p className="text-sm text-slate-300 leading-snug">{item}</p>
                </div>
              ))}
            </div>
            <div className="px-4 py-2 bg-[#0f172a] rounded-lg border border-[rgba(59,130,246,0.2)] inline-block">
               <span className="text-xs text-slate-400 block mb-0.5">Website Live Demo:</span>
               <a href="https://crm.umters.club/" target="_blank" className="text-sm font-mono font-bold text-[#60a5fa] hover:text-white transition-colors">
                  🔗 https://crm.umters.club/
               </a>
            </div>
          </div>
        </div>

        {/* Out of scope */}
        <div className="w-80 fade-up stagger-3 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <XCircle size={18} className="text-[#ef4444]" />
            <p className="text-sm font-bold text-[#fca5a5] uppercase tracking-wider">Ngoài phạm vi / Tương lai</p>
          </div>
          <div className="space-y-2">
            {outScope.map((item, i) => (
              <div key={i}
                className="flex items-start gap-3 glass-card px-4 py-2.5"
                style={{ borderLeft: "3px solid #ef444433", opacity: 0.85 }}>
                <span className="text-[#ef4444] font-bold text-sm mt-0.5 flex-shrink-0">✗</span>
                <p className="text-sm text-slate-400 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

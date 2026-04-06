// Slide 03 — Bối cảnh và vấn đề quản lý thủ công
const problems = [
  { icon: "📊", title: "Dữ liệu phân tán", desc: "Thông tin dự án rải rác trên nhiều file Excel, email, giấy tờ — không đồng bộ" },
  { icon: "🔍", title: "Khó tìm kiếm", desc: "Mất nhiều thời gian truy xuất lịch sử, tiến độ công việc khi cần báo cáo gấp" },
  { icon: "❌", title: "Dễ sai sót", desc: "Copy-paste dữ liệu giữa bảng tính dẫn đến nhầm lẫn, không nhất quán" },
  { icon: "🔒", title: "Không kiểm soát quyền hạn", desc: "Ai cũng xem/sửa được mọi thứ — thiếu phân quyền theo vai trò" },
  { icon: "📈", title: "Không thể mở rộng", desc: "Khi nhóm lớn hơn, Excel không đáp ứng được yêu cầu quản lý nhiều dự án song song" },
];

export default function Slide03() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-5 flex items-center justify-between">
        <div>
          <div className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest mb-1">Chương I — Bối cảnh</div>
          <h2 className="text-2xl font-bold text-white">
            Vấn đề quản lý <span className="gradient-text">thủ công</span>
          </h2>
          <div className="accent-line w-20 mt-2" />
        </div>
        {/* Visual: Excel chaos */}
        <div className="glass-card px-5 py-3 text-center">
          <p className="text-3xl mb-1">📋</p>
          <p className="text-xs text-slate-400">Excel / Giấy tờ</p>
          <div className="flex items-center justify-center gap-1 mt-1">
            <span className="text-[10px] text-red-400">✗ Kém hiệu quả</span>
          </div>
        </div>
      </div>

      <div className="flex gap-5 flex-1">
        {/* Problems */}
        <div className="flex-1 grid grid-cols-1 gap-2">
          {problems.map((p, i) => (
            <div key={p.title}
              className={`fade-up glass-card flex items-center gap-4 px-4 py-3`}
              style={{ animationDelay: `${0.07 * i}s` }}>
              <span className="text-2xl flex-shrink-0">{p.icon}</span>
              <div>
                <p className="text-sm font-semibold text-slate-200">{p.title}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Solution teaser */}
        <div className="w-64 flex flex-col gap-4">
          <div className="glass-card p-5 fade-up stagger-3 flex-1 flex flex-col justify-center"
            style={{ border: "1px solid rgba(108,99,255,0.35)" }}>
            <p className="text-[10px] font-bold text-[#a78bfa] uppercase tracking-widest mb-3">Giải pháp đề xuất</p>
            <div className="text-4xl text-center mb-3">🗄️</div>
            <h3 className="text-base font-bold text-center text-white mb-2">CSDL Quan hệ</h3>
            <p className="text-xs text-slate-400 text-center leading-relaxed mb-4">
              Xây dựng cơ sở dữ liệu MySQL chuẩn hóa (≥ 3NF) cho hệ thống CRM/HRM đa workspace
            </p>
            <div className="space-y-1.5">
              {["✓ Dữ liệu tập trung, nhất quán", "✓ Phân quyền RBAC linh hoạt", "✓ Truy vấn hiệu suất cao", "✓ Dễ mở rộng, bảo trì"].map(t => (
                <p key={t} className="text-xs text-[#86efac] font-medium">{t}</p>
              ))}
            </div>
          </div>

          <div className="glass-card p-4 fade-up stagger-4">
            <p className="text-[10px] text-slate-500 uppercase tracking-wider mb-2">Công nghệ</p>
            <div className="flex flex-wrap gap-2">
              {["MySQL 8+", "InnoDB", "utf8mb4", "3NF"].map(t => (
                <span key={t} className="text-[10px] font-bold px-2 py-1 rounded"
                  style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)", color: "#c4b5fd" }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

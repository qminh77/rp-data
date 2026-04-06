// Slide 02 — Agenda + mục tiêu
const chapters = [
  { num: "I", label: "Bối cảnh & Vấn đề", slides: "3–4", color: "#3b82f6" },
  { num: "II", label: "Tổng quan hệ thống & Yêu cầu DL", slides: "5–7", color: "#6c63ff" },
  { num: "III", label: "RBAC & Thiết kế EERD", slides: "8–11", color: "#06b6d4" },
  { num: "IV", label: "Thiết kế Luận lý & Ràng buộc", slides: "12–15", color: "#10b981" },
  { num: "V", label: "Thiết kế Vật lý & Tối ưu", slides: "16–17", color: "#f59e0b" },
  { num: "VI", label: "Kết luận & Q&A", slides: "18", color: "#ef4444" },
];

const goals = [
  "Trình bày đầy đủ quy trình thiết kế CSDL từ yêu cầu → EERD → Schema → SQL",
  "Giải thích rõ 14 thực thể và các ràng buộc nghiệp vụ",
  "Demo cơ chế RBAC và thiết kế vật lý trên MySQL",
  "Hỏi đáp và phản biện",
];

export default function Slide02() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-5">
        <h2 className="text-2xl font-bold text-white">
          Agenda & <span className="gradient-text">Mục tiêu</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-6 flex-1">
        {/* Agenda */}
        <div className="flex-1">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Nội dung trình bày</p>
          <div className="space-y-2">
            {chapters.map((c, i) => (
              <div key={c.num}
                className={`fade-up flex items-center gap-3 glass-card px-4 py-3`}
                style={{ animationDelay: `${0.08 * i}s` }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0"
                  style={{ background: `${c.color}22`, color: c.color, border: `1px solid ${c.color}44` }}>
                  {c.num}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-200">{c.label}</p>
                </div>
                <span className="text-[10px] font-mono text-slate-500 px-2 py-0.5 rounded"
                  style={{ background: "rgba(255,255,255,0.04)" }}>
                  Slide {c.slides}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div className="w-72 flex flex-col gap-4">
          {/* Goals */}
          <div className="glass-card p-4 fade-up stagger-2">
            <p className="text-xs font-bold text-[#a78bfa] uppercase tracking-wider mb-3">Mục tiêu buổi báo cáo</p>
            <ul className="space-y-2">
              {goals.map((g, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-[#6c63ff] flex-shrink-0" />
                  {g}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="glass-card p-4 fade-up stagger-3">
            <p className="text-xs font-bold text-[#67e8f9] uppercase tracking-wider mb-3">Thống kê đồ án</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Thực thể", value: "14" },
                { label: "Slides", value: "18" },
                { label: "Người TT", value: "5" },
                { label: "Phút", value: "22–25" },
              ].map((s) => (
                <div key={s.label} className="text-center py-2 rounded-lg"
                  style={{ background: "rgba(108,99,255,0.08)", border: "1px solid rgba(108,99,255,0.15)" }}>
                  <p className="text-xl font-black gradient-text">{s.value}</p>
                  <p className="text-[10px] text-slate-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Presenter */}
          <div className="glass-card p-4 fade-up stagger-4">
            <p className="text-xs font-bold text-[#86efac] uppercase tracking-wider mb-2">5 người thuyết trình</p>
            <div className="space-y-1">
              {[
                { name: "Nguyễn Quốc Minh", slides: "1–4", color: "#3b82f6" },
                { name: "Phan Hữu Bình Nguyên", slides: "5–7", color: "#6c63ff" },
                { name: "Nguyễn Lê Quỳnh Như", slides: "8–11", color: "#06b6d4" },
                { name: "Trần Nhật Khôi", slides: "12–15", color: "#10b981" },
                { name: "Nguyễn Ngọc Trúc Đào", slides: "16–18", color: "#f59e0b" },
              ].map((p) => (
                <div key={p.name} className="flex items-center gap-2 text-xs">
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: p.color }} />
                  <span className="text-slate-300 truncate flex-1">{p.name}</span>
                  <span className="font-mono text-slate-500">s.{p.slides}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

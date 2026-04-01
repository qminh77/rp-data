// Slide 05 — Tổng quan hệ thống: multi-workspace + RBAC
export default function Slide05() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#6c63ff] uppercase tracking-widest mb-1">Chương II — Tổng quan</div>
        <h2 className="text-2xl font-bold text-white">
          Tổng quan <span className="gradient-text">hệ thống</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-5 flex-1">
        {/* Architecture diagram */}
        <div className="flex-1 fade-up stagger-2">
          <div className="glass-card p-5 h-full flex flex-col">
            <p className="text-xs font-bold text-[#a78bfa] uppercase tracking-wider mb-4">Kiến trúc đa workspace</p>

            {/* Org level */}
            <div className="flex flex-col items-center gap-3">
              <div className="px-6 py-2 rounded-xl text-sm font-bold text-center"
                >
                <p className="text-xs text-slate-400 mb-0.5">Tổ chức</p>
                <p className="text-white font-bold">🏢 Organization</p>
              </div>

              <div className="flex items-center"><div className="w-px h-5 bg-[#6c63ff44]" /></div>

              {/* Workspaces row */}
              <div className="flex gap-3 w-full">
                {["Ban Nhân sự", "Ban Kinh doanh", "Ban Kỹ thuật"].map((ws, i) => (
                  <div key={ws} className="flex-1 rounded-lg p-2 text-center"
                    style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)" }}>
                    <p className="text-[10px] text-slate-400 mb-0.5">Workspace</p>
                    <p className="text-xs font-bold text-[#93c5fd]">{ws}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center"><div className="w-px h-5 bg-[#3b82f644]" /></div>

              {/* Projects row */}
              <div className="flex gap-2 w-full">
                {["Project A", "Project B", "Project C", "Project D"].map((p) => (
                  <div key={p} className="flex-1 rounded-lg px-2 py-1.5 text-center"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)" }}>
                    <p className="text-[10px] font-bold text-[#6ee7b7]">{p}</p>
                  </div>
                ))}
              </div>

              <div className="flex items-center"><div className="w-px h-5 bg-[#10b98144]" /></div>

              {/* Tasks row */}
              <div className="flex gap-1.5 w-full">
                {["Task 1", "Task 2", "Task 3", "Task 4", "Task 5"].map((t) => (
                  <div key={t} className="flex-1 rounded px-1 py-1 text-center"
                    style={{ background: "rgba(251,191,36,0.08)", border: "1px solid rgba(251,191,36,0.2)" }}>
                    <p className="text-[9px] font-bold text-[#fcd34d]">{t}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[rgba(108,99,255,0.15)]">
              <p className="text-[10px] text-slate-500">
                💡 Mỗi workspace <strong className="text-slate-300">độc lập hoàn toàn</strong> — 
                dữ liệu không bị lẫn lộn giữa các bộ phận
              </p>
            </div>
          </div>
        </div>

        {/* Right: features */}
        <div className="w-72 space-y-3">
          <div className="glass-card p-4 fade-up stagger-3"
            style={{ border: "1px solid rgba(108,99,255,0.35)" }}>
            <p className="text-xs font-bold text-[#a78bfa] mb-2 flex items-center gap-2">
              <span>🔐</span> Cơ chế RBAC
            </p>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Role-Based Access Control — Kiểm soát quyền truy cập theo vai trò
            </p>
            <div className="space-y-1.5">
              {[
                { role: "Super Admin", desc: "Toàn quyền hệ thống", color: "#ef4444" },
                { role: "Workspace Admin", desc: "Q.lý toàn workspace", color: "#f59e0b" },
                { role: "Project Manager", desc: "Q.lý dự án", color: "#3b82f6" },
                { role: "Team Leader", desc: "Giám sát nhóm", color: "#10b981" },
                { role: "Staff / Viewer", desc: "Thực thi / Xem", color: "#94a3b8" },
              ].map(r => (
                <div key={r.role} className="flex items-center gap-2 text-[10px]">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: r.color }} />
                  <span className="font-bold" style={{ color: r.color }}>{r.role}</span>
                  <span className="text-slate-500">— {r.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4 fade-up stagger-4">
            <p className="text-xs font-bold text-[#67e8f9] mb-2">📊 Điểm nổi bật thiết kế</p>
            <ul className="space-y-1.5">
              {[
                "Multi-tenant (đa workspace)",
                "Audit log toàn diện",
                "Phân biệt Owner/Leader/Assignee",
                "Chuẩn hóa 3NF đầy đủ",
                "Index tối ưu hiệu suất",
              ].map(f => (
                <li key={f} className="text-xs text-slate-300 flex items-center gap-2">
                  <span className="text-[#06b6d4]">→</span> {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

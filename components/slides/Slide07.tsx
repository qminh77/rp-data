// Slide 07 — Tổng quan 14 thực thể, thiết kế lại rõ ràng hơn
export default function Slide07() {
  const categories = [
    {
       name: "Core Foundation (Cốt lõi)", 
       color: "#3b82f6", bg: "rgba(59,130,246,0.1)", icon: "🏛️",
       tables: [
         { t: "users", d: "Người dùng hệ thống", type: "Thực thể mạnh" },
         { t: "workspaces", d: "Không gian tổ chức", type: "Thực thể mạnh" },
         { t: "workspace_users", d: "Linking M:N", type: "Bảng trung gian" }
       ]
    },
    {
       name: "RBAC (Bảo mật phân quyền)", 
       color: "#6c63ff", bg: "rgba(108,99,255,0.1)", icon: "🔐",
       tables: [
         { t: "roles", d: "Vai trò tổ chức", type: "Thực thể mạnh" },
         { t: "modules", d: "Phân hệ tính năng", type: "Thực thể mạnh" },
         { t: "permissions", d: "Chi tiết Quyền hạn", type: "Thực thể mạnh" },
         { t: "role_permissions", d: "Linking M:N", type: "Bảng trung gian" }
       ]
    },
    {
       name: "Business Data (Vận hành)", 
       color: "#10b981", bg: "rgba(16,185,129,0.1)", icon: "🎯",
       tables: [
         { t: "statuses", d: "Khai báo Trạng thái", type: "Supertype" },
         { t: "projects", d: "Lưu trữ Dự án", type: "Thực thể mạnh" },
         { t: "tasks", d: "Theo dõi Công việc", type: "Thực thể mạnh" },
         { t: "feedbacks", d: "Nhận xét, Review", type: "Weak Entity" }
       ]
    },
    {
       name: "System Logs (Giám sát)", 
       color: "#f59e0b", bg: "rgba(245,158,11,0.1)", icon: "📊",
       tables: [
         { t: "status_change_logs", d: "Vết chuyển Trạng thái", type: "Thực thể mạnh" },
         { t: "activity_logs", d: "Vết thao tác User", type: "Thực thể mạnh" },
         { t: "settings", d: "Tùy biến Chung", type: "Thực thể mạnh" },
         { t: "password_resets", d: "Bảo mật tài khoản", type: "Thực thể mạnh" }
       ]
    }
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-6">
        <div className="text-xs font-bold text-[#3b82f6] uppercase tracking-widest mb-1">Chương II — 14 Thực Thể</div>
        <h2 className="text-2xl font-bold text-white">
           Cấu trúc Hệ thống thành <span className="gradient-text">4 Cụm Chức Năng</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex-1 grid grid-cols-4 gap-4 fade-up stagger-2">
         {categories.map((c, i) => (
           <div key={i} className="flex flex-col gap-3">
              {/* Category Header */}
              <div className="rounded-xl p-3 text-center border shadow-lg"
                 style={{ background: "rgba(255,255,255,0.02)", borderColor: `rgba(${parseInt(c.color.slice(1,3),16)},${parseInt(c.color.slice(3,5),16)},${parseInt(c.color.slice(5,7),16)}, 0.4)` }}>
                 <p className="text-2xl mb-1">{c.icon}</p>
                 <h3 className="text-xs font-bold text-white uppercase tracking-wider leading-tight">{c.name}</h3>
              </div>
              
              {/* Arrow Connector */}
              <div className="flex justify-center -my-1 text-slate-600">↓</div>

              {/* Tables Container */}
              <div className="flex-1 glass-card p-3 flex flex-col gap-2 rounded-t-sm" style={{ borderTop: `3px solid ${c.color}` }}>
                 {c.tables.map((t, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)] transition-all">
                       <p className="font-mono text-[11px] font-bold mb-0.5" style={{ color: c.color }}>{t.t}</p>
                       <p className="text-[10px] text-slate-300 leading-snug">{t.d}</p>
                       <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest text-slate-400 bg-[rgba(255,255,255,0.05)]">
                          {t.type}
                       </span>
                    </div>
                 ))}
                 
                 {c.tables.length < 4 && (
                    <div className="flex-1 min-h-[50px] flex items-center justify-center opacity-30 mt-2 border border-dashed border-slate-600 rounded text-[10px] italic">
                       (No more tables)
                    </div>
                 )}
              </div>
           </div>
         ))}
      </div>

      <div className="text-center text-[10px] text-slate-500 mt-4 fade-up stagger-4 italic">
         Mỗi cụm thực thể giải quyết một Group Yêu cầu tách biệt độc lập với nhau {'->'} chuẩn Micro-table approach.
      </div>
    </div>
  );
}

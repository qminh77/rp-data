// Backup Slide 01 — Danh sách 14 bảng chi tiết
export default function SlideBackup01() {
  const tables = [
    { name: "users", type: "strong", desc: "Tài khoản người dùng (ID, username, email...)" },
    { name: "workspaces", type: "strong", desc: "Không gian làm việc tổ chức" },
    { name: "workspace_users", type: "junction", desc: "Link user vào workspace & gán role_id" },
    { name: "roles", type: "strong", desc: "Định nghĩa vai trò hệ thống, is_system" },
    { name: "modules", type: "strong", desc: "Các phân hệ chức năng (Dashboard, Task)" },
    { name: "permissions", type: "strong", desc: "Quyền hạn view/create/update/delete theo module" },
    { name: "role_permissions", type: "junction", desc: "Gán nhiều permission vào 1 role" },
    { name: "statuses", type: "super", desc: "Quản lý cả project status & task status (status_type)" },
    { name: "projects", type: "strong", desc: "Quản lý dự án, leader/owner_id, budget" },
    { name: "tasks", type: "strong", desc: "Công việc thuộc project, assignee_id, % tiến độ" },
    { name: "feedbacks", type: "weak", desc: "Phản hồi cho project/task (target_type, target_id)" },
    { name: "status_change_logs", type: "strong", desc: "Nhật ký chuyển đổi trạng thái" },
    { name: "activity_logs", type: "strong", desc: "Ghi nhận user action audit trail" },
    { name: "settings", type: "strong", desc: "Cấu hình hệ thống chung (key/value)" },
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-6 flex justify-between items-center border-b border-[rgba(255,255,255,0.1)] pb-4">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider">
            Phụ lục 1: Danh sách <span className="text-[#a78bfa]">Full 14 Bảng</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Dùng để trả lời câu hỏi vấn đáp: "Liệt kê chi tiết 14 bảng là gì?"</p>
        </div>
        <div className="text-[10px] bg-[rgba(108,99,255,0.2)] px-3 py-1.5 rounded-full text-[#c4b5fd] font-bold border border-[rgba(108,99,255,0.4)]">
          BACKUP SLIDE — CHỈ CHIẾU KHI Q&A
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-3 auto-rows-max fade-up stagger-2 overflow-y-auto">
        {tables.map((t, i) => (
          <div key={t.name} className="glass-card p-3 flex items-center gap-4 hover:bg-[rgba(255,255,255,0.05)] transition-colors">
            <span className="text-sm font-black text-slate-500 w-5 opacity-50">{i + 1}.</span>
            <div className="flex-1">
              <span className={`entity-badge text-[10px] mb-1 ${
                t.type === 'strong' ? 'entity-strong' :
                t.type === 'weak' ? 'entity-weak' :
                t.type === 'junction' ? 'entity-junction' :
                'entity-super'
              }`}>{t.name}</span>
              <p className="text-[10px] text-slate-300 leading-snug">{t.desc}</p>
            </div>
            <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded opacity-60"
              style={{ background: t.type === 'strong' ? '#3b82f633' : t.type === 'weak' ? '#fbbf2433' : t.type === 'junction' ? '#10b98133' : '#ef444433' }}>
              {t.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

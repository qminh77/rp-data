// Slide 06 — Đặc tả yêu cầu dữ liệu và chi tiết Cột/Bảng
import { Database, FolderKanban, ShieldCheck, CheckSquare, Search, FileText } from "lucide-react";

const requirements = [
  {
    icon: <Database size={16} className="text-[#3b82f6]" />,
    topic: "Quản lý Người dùng & Workspace",
    tables: ["users", "workspaces", "workspace_users"],
    fields: "user_id, email (UQ), password_hash, avatar_url, workspace_name, workspace_code (UQ)",
    desc: "Đảm bảo mỗi user độc lập hoặc chia sẻ qua workspace. Thông tin phải Unique."
  },
  {
    icon: <ShieldCheck size={16} className="text-[#6c63ff]" />,
    topic: "RBAC (Phân quyền Role-based)",
    tables: ["roles", "permissions", "modules", "role_permissions"],
    fields: "role_code, is_system, action_name (Enum), module_name",
    desc: "Thiết lập quyền tự động (View, Create, Update, Delete) tùy thuộc vào Module hiện hành."
  },
  {
    icon: <FolderKanban size={16} className="text-[#06b6d4]" />,
    topic: "Dự án & Trạng thái",
    tables: ["projects", "statuses"],
    fields: "project_code (UQ), budget (Decimal), priority (Enum), status_type (Enum)",
    desc: "Theo dõi ngân sách, người quản lý, và ràng buộc Status Type phải đúng chuẩn."
  },
  {
    icon: <CheckSquare size={16} className="text-[#10b981]" />,
    topic: "Công việc (Tasks) & Feedback",
    tables: ["tasks", "feedbacks"],
    fields: "progress_percent (CHECK), estimated_hours, actual_hours, target_type",
    desc: "Đo lường thời gian thực thi, gán người thực hiện, hỗ trợ Feedback bằng Weak Entity."
  },
  {
    icon: <FileText size={16} className="text-[#f59e0b]" />,
    topic: "Nhật ký & Hệ thống",
    tables: ["activity_logs", "status_change_logs", "settings", "password_resets"],
    fields: "ip_address, content_snapshot, setting_key (UQ), token, expired_at",
    desc: "Lưu vết mọi thay đổi của dự án, thao tác của người dùng phục vụ Audit."
  }
];

export default function Slide06() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-6">
        <div className="text-xs font-bold text-[#6c63ff] uppercase tracking-widest mb-1">Chương II — Đặc tả Dữ liệu</div>
        <h2 className="text-2xl font-bold text-white">
          Yêu cầu & <span className="gradient-text">Chi tiết Bảng / Cột</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 fade-up stagger-2">
         <div className="flex flex-col gap-3">
           {requirements.slice(0, 3).map((r, i) => (
             <div key={i} className="glass-card p-4 hover:bg-[rgba(255,255,255,0.03)] transition-colors" style={{ borderLeft: "3px solid rgba(108,99,255,0.6)" }}>
                <div className="flex items-center gap-2 mb-2">
                   {r.icon}
                   <p className="text-sm font-bold text-slate-100">{r.topic}</p>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                   {r.tables.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded bg-[rgba(255,255,255,0.08)] text-[10px] text-slate-300 font-mono font-bold border border-[rgba(255,255,255,0.1)]">{t}</span>
                   ))}
                </div>
                <p className="text-[10px] text-slate-400 leading-snug"><span className="text-slate-300 font-bold">Thuộc tính chính:</span> {r.fields}</p>
                <p className="text-[9px] text-[#fbbf24] mt-1 italic">{r.desc}</p>
             </div>
           ))}
         </div>

         <div className="flex flex-col gap-3">
           {requirements.slice(3, 5).map((r, i) => (
             <div key={i} className="glass-card p-4 hover:bg-[rgba(255,255,255,0.03)] transition-colors" style={{ borderLeft: "3px solid rgba(108,99,255,0.6)" }}>
                <div className="flex items-center gap-2 mb-2">
                   {r.icon}
                   <p className="text-sm font-bold text-slate-100">{r.topic}</p>
                </div>
                <div className="flex flex-wrap gap-1 mb-2">
                   {r.tables.map(t => (
                      <span key={t} className="px-2 py-0.5 rounded bg-[rgba(255,255,255,0.08)] text-[10px] text-slate-300 font-mono font-bold border border-[rgba(255,255,255,0.1)]">{t}</span>
                   ))}
                </div>
                <p className="text-[10px] text-slate-400 leading-snug"><span className="text-slate-300 font-bold">Thuộc tính chính:</span> {r.fields}</p>
                <p className="text-[9px] text-[#fbbf24] mt-1 italic">{r.desc}</p>
             </div>
           ))}

           <div className="mt-3 p-4 rounded-xl border border-[rgba(16,185,129,0.3)] bg-[rgba(16,185,129,0.05)] fade-up stagger-3 h-full flex flex-col justify-center">
             <p className="text-xs font-bold text-[#6ee7b7] mb-2 text-center uppercase tracking-wider">Tiêu chuẩn chuẩn hóa 3NF</p>
             <ul className="text-[10px] text-slate-300 space-y-2">
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span> Loại bỏ hoàn toàn <strong>Multi-valued attributes</strong> (vd Phân quyền).</li>
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span> Không thuộc tính nào phụ thuộc bán phần vào Primary Key.</li>
                <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 rounded-full bg-[#10b981]"></span> Không có <strong>phụ thuộc bắc cầu</strong> (ví dụ: Role → Permission).</li>
             </ul>
           </div>
         </div>
      </div>
    </div>
  );
}

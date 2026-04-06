// Slide 12 — Chuyển ERD sang Relational Schema Chi tiết
export default function Slide12() {
  const schemaMappings = [
    {
      type: "Strong Entity (Thực thể mạnh)", rule: "Tạo bảng mới. Khóa chính (PK) tự tăng.", count: "9 Bảng",
      examples: [
        "users(user_id PK, username UQ, email UQ, password, avatar_url, is_active)",
        "projects(project_id PK, project_name, project_code UQ, workspace_id FK, status_id FK)",
        "roles(role_id PK, role_name, role_code UQ, is_system, hierarchy_level)"
      ],
      color: "#3b82f6"
    },
    {
      type: "M:N Relationship (Nhiều-Nhiều)", rule: "Tạo Junction Table (Bảng trung gian). Composite PK hoặc Unique.", count: "2 Bảng",
      examples: [
        "workspace_users(workspace_id FK, user_id FK, role_id FK, is_active) → UNIQUE(workspace, user)",
        "role_permissions(role_id FK, permission_id FK, is_allowed) → UNIQUE(role, permission)"
      ],
      color: "#10b981"
    },
    {
      type: "1:N Relationship (Một-Nhiều)", rule: "Khóa ngoại (FK) đặt ở bên Nhiều (N).", count: "Tất cả",
      examples: [
        "tasks(task_id PK, project_id FK) → Project(1) có nhiều Tasks(N)",
        "status_change_logs(log_id PK, changed_by_user_id FK) → User(1) có nhiều Logs(N)"
      ],
      color: "#06b6d4"
    },
    {
      type: "Weak Entity (Thực thể yếu)", rule: "Tạo bảng với FK trỏ về Owner. Identifing relationship.", count: "1 Bảng",
      examples: [
        "feedbacks(feedback_id, target_type, target_id) → Phụ thuộc chặt vào Task hoặc Project (xóa cha thì xóa con)"
      ],
      color: "#fbbf24"
    },
    {
      type: "Super/Sub Type", rule: "Gộp 1 bảng dùng Discriminator Column (status_type).", count: "1 Bảng",
      examples: [
        "statuses(status_id PK, status_name, status_type ENUM('project','task'))"
      ],
      color: "#ef4444"
    }
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-6">
        <div className="text-xs font-bold text-[#10b981] uppercase tracking-widest mb-1">Chương IV — Luận lý</div>
        <h2 className="text-2xl font-bold text-white">
          Sơ lược Quy tắc <span className="gradient-text">Chuyển đổi ERD → Schema (14 Bảng)</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex-1 flex flex-col gap-3 fade-up stagger-2 overflow-y-auto pr-2">
         {schemaMappings.map((m, i) => (
           <div key={i} className="glass-card p-4 rounded-xl flex items-start flex-col" style={{ borderLeft: `4px solid ${m.color}` }}>
              <div className="flex justify-between w-full items-baseline mb-2">
                 <p className="text-sm font-bold text-slate-100 uppercase translate-wider">{m.type}</p>
                 <span className="text-[10px] bg-[rgba(255,255,255,0.05)] px-2 py-0.5 rounded text-slate-400 font-bold border border-[rgba(255,255,255,0.1)]">{m.count}</span>
              </div>
              <p className="text-[11px] text-[#93c5fd] font-medium mb-2.5">→ Nguyên tắc: <span className="text-slate-300">{m.rule}</span></p>
              
              <div className="w-full space-y-1.5 p-2 rounded-lg bg-[rgba(0,0,0,0.2)] border border-[rgba(255,255,255,0.05)]">
                 {m.examples.map((ex, idx) => (
                   <p key={idx} className="font-mono text-[10px] text-slate-400 leading-relaxed break-words whitespace-pre-wrap">
                      <span className="text-yellow-500 mr-2 opacity-60">▶</span>
                      {ex}
                   </p>
                 ))}
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}

export default function Slide09() {
  const groups: any[] = [
    {
      title: "MODULE USERS & WORKSPACES", color: "#3b82f6", x: 40, y: 30, w: 220, h: 200,
      tables: [
        { id: "users", lbl: "users", x: 60, y: 70 },
        { id: "workspaces", lbl: "workspaces", x: 60, y: 150 },
        { id: "workspace_users", lbl: "workspace_users", x: 130, y: 110, isJunc: true },
      ]
    },
    {
      title: "MODULE RBAC (PHÂN QUYỀN)", color: "#10b981", x: 300, y: 30, w: 200, h: 200,
      tables: [
        { id: "roles", lbl: "roles", x: 320, y: 70 },
        { id: "permissions", lbl: "permissions", x: 320, y: 150 },
        { id: "role_permissions", lbl: "role_permissions", x: 380, y: 110, isJunc: true },
        { id: "modules", lbl: "modules", x: 420, y: 150 },
      ]
    },
    {
      title: "MODULE PROJECT & TASK", color: "#06b6d4", x: 40, y: 260, w: 320, h: 180,
      tables: [
        { id: "statuses", lbl: "statuses", x: 60, y: 330 },
        { id: "projects", lbl: "projects", x: 170, y: 300 },
        { id: "tasks", lbl: "tasks", x: 170, y: 380 },
        { id: "feedbacks", lbl: "feedbacks", x: 270, y: 340, isWeak: true },
      ]
    },
    {
      title: "MODULE LOGS & SETTINGS", color: "#f59e0b", x: 400, y: 260, w: 280, h: 180,
      tables: [
        { id: "status_change_logs", lbl: "status_change_logs", x: 420, y: 300 },
        { id: "activity_logs", lbl: "activity_logs", x: 420, y: 350 },
        { id: "password_resets", lbl: "password_resets", x: 580, y: 300 },
        { id: "settings", lbl: "settings", x: 580, y: 350 }
      ]
    }
  ];

  const lines = [
    // Users - Workspaces
    { x1: 95, y1: 88, x2: 135, y2: 112 },
    { x1: 95, y1: 150, x2: 135, y2: 128 },
    { x1: 195, y1: 110, x2: 320, y2: 88 }, // workspace_users -> roles
    // RBAC
    { x1: 355, y1: 88, x2: 385, y2: 112 }, // roles -> rp
    { x1: 355, y1: 150, x2: 385, y2: 128 }, // perms -> rp
    { x1: 395, y1: 168, x2: 430, y2: 168 }, // perms -> modules
    // Core (Projects & Tasks)
    { x1: 95, y1: 168, x2: 185, y2: 300 }, // workspaces -> projects
    { x1: 125, y1: 348, x2: 170, y2: 318 }, // statuses -> projects
    { x1: 125, y1: 348, x2: 170, y2: 388 }, // statuses -> tasks
    { x1: 205, y1: 318, x2: 205, y2: 380 }, // projects -> tasks
    { x1: 220, y1: 318, x2: 270, y2: 348 }, // projects -> feedbacks
    { x1: 220, y1: 388, x2: 270, y2: 358 }, // tasks -> feedbacks
    // Logs (Dotted conceptual lines to save clutter)
    { x1: 320, y1: 338, x2: 420, y2: 318, dash: true }, // entities -> status_change_logs
    { x1: 220, y1: 308, x2: 420, y2: 368, dash: true }, // entities -> activity_logs
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-1">Chương III — Lược Đồ Mô Hình</div>
        <h2 className="text-2xl font-bold text-white">
          Sơ đồ <span className="gradient-text">Mô Hình Thực Thể Quan Hệ (ERD)</span>
        </h2>
        <div className="accent-line w-20 mt-1.5" />
      </div>

      <div className="flex-1 glass-card overflow-hidden fade-up stagger-2 relative">
        <svg width="100%" height="100%" viewBox="0 0 720 460" xmlns="http://www.w3.org/2000/svg">
           {/* Draw Region Boxes First */}
           {groups.map((g, i) => (
              <g key={`group-${i}`}>
                 <rect x={g.x} y={g.y} width={g.w} height={g.h} rx={8} fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" strokeWidth={2} strokeDasharray="5,5" />
                 <text x={g.x + 10} y={g.y + 20} fill={g.color} fontSize="10" fontWeight="bold" opacity={0.6}>{g.title}</text>
              </g>
           ))}

           {/* Draw Connecting Lines */}
           {lines.map((l, i) => (
             <line key={`line-${i}`} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} strokeDasharray={l.dash ? "3,3" : ""} />
           ))}

           {/* Draw Entity Boxes */}
           {groups.flatMap((g: any) => g.tables.map((t: any) => (
             <g key={t.id}>
                {/* Special outline for Weak Entity */}
                {t.isWeak && <rect x={t.x - 3} y={t.y - 3} width={76} height={42} fill="none" stroke="#fbbf24" strokeWidth={1.5} rx={6} opacity={0.4} />}
                
                <rect x={t.x} y={t.y} width={70} height={36} rx={5} 
                   fill={t.isJunc ? `${g.color}15` : `${g.color}25`} 
                   stroke={g.color} strokeWidth={1.5} />
                
                <text x={t.x + 35} y={t.y + 18} textAnchor="middle" alignmentBaseline="middle" fill="#fff" fontSize="9" fontWeight="600" fontFamily="monospace">
                   {t.lbl}
                </text>
             </g>
           )))}
        </svg>
      </div>

      <p className="text-center text-[10px] text-slate-500 mt-3 fade-up stagger-4 italic">
        (Biểu đồ Mô Hình ERD nhóm theo Module - Đã giản lược line đan chéo để trực quan hơn)
      </p>
    </div>
  );
}

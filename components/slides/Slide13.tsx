// Slide 13 — Lược đồ quan hệ cốt lõi
export default function Slide13() {
  const schemas = [
    {
       icon: "👤", title: "users", color: "#3b82f6",
       code: `CREATE TABLE users (
  user_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  email VARCHAR(200) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(50), 
  last_name VARCHAR(50),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`
    },
    {
       icon: "🏢", title: "workspaces", color: "#6c63ff",
       code: `CREATE TABLE workspaces (
  workspace_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  workspace_code VARCHAR(50) UNIQUE NOT NULL,
  workspace_name VARCHAR(200) NOT NULL,
  owner_user_id BIGINT UNSIGNED,
  is_active TINYINT(1) DEFAULT 1,
  FOREIGN KEY (owner_user_id) REFERENCES users(user_id)
);`
    },
    {
       icon: "📁", title: "projects", color: "#06b6d4",
       code: `CREATE TABLE projects (
  project_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_code VARCHAR(50) UNIQUE NOT NULL,
  workspace_id BIGINT UNSIGNED NOT NULL,
  status_id BIGINT UNSIGNED,
  budget DECIMAL(15,2),
  FOREIGN KEY (workspace_id) REFERENCES workspaces(workspace_id),
  FOREIGN KEY (status_id) REFERENCES statuses(status_id)
);`
    },
    {
       icon: "✅", title: "tasks", color: "#10b981",
       code: `CREATE TABLE tasks (
  task_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  project_id BIGINT UNSIGNED NOT NULL,
  assignee_id BIGINT UNSIGNED,
  status_id BIGINT UNSIGNED,
  progress TINYINT UNSIGNED CHECK (progress <= 100),
  FOREIGN KEY (project_id) REFERENCES projects(project_id),
  FOREIGN KEY (assignee_id) REFERENCES users(user_id)
);`
    }
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-6 flex justify-between items-end">
        <div>
           <div className="text-xs font-bold text-[#10b981] uppercase tracking-widest mb-1">Chương IV — Lược Đồ</div>
           <h2 className="text-2xl font-bold text-white">
             Sơ đồ Vật lý <span className="gradient-text">Core Tables</span>
           </h2>
           <div className="accent-line w-20 mt-2" />
        </div>
        <div className="flex items-center gap-4">
           <span className="text-[10px] text-slate-400 font-mono"><strong className="text-[#fbbf24]">PRIMARY KEY</strong></span>
           <span className="text-[10px] text-slate-400 font-mono"><strong className="text-[#10b981]">FOREIGN KEY</strong></span>
           <span className="text-[10px] text-slate-400 font-mono"><strong className="text-[#ef4444]">UNIQUE</strong></span>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-5 fade-up stagger-2">
         {schemas.map((s, i) => (
            <div key={i} className="glass-card flex flex-col overflow-hidden" style={{ borderTop: `3px solid ${s.color}` }}>
               <div className="flex items-center gap-2 p-3 border-b border-[rgba(255,255,255,0.05)] bg-[rgba(0,0,0,0.2)]">
                  <span>{s.icon}</span>
                  <span className="text-sm font-bold font-mono text-slate-100">{s.title}</span>
               </div>
               <div className="p-0 flex-1 relative bg-[#0a0f18]">
                  <pre className="p-4 w-full h-full overflow-x-auto overflow-y-auto text-[10px] sm:text-[11px] font-mono leading-relaxed text-slate-300">
                     <code dangerouslySetInnerHTML={{
                       __html: s.code
                         .replace(/PRIMARY KEY/g, '\u003cspan class=\"text-[#fbbf24] font-bold\"\u003ePRIMARY KEY\u003c/span\u003e')
                         .replace(/FOREIGN KEY/g, '\u003cspan class=\"text-[#10b981] font-bold\"\u003eFOREIGN KEY\u003c/span\u003e')
                         .replace(/REFERENCES/g, '\u003cspan class=\"text-[#10b981] font-bold\"\u003eREFERENCES\u003c/span\u003e')
                         .replace(/UNIQUE/g, '\u003cspan class=\"text-[#ef4444] font-bold\"\u003eUNIQUE\u003c/span\u003e')
                         .replace(/CHECK/g, '\u003cspan class=\"text-[#a78bfa] font-bold\"\u003eCHECK\u003c/span\u003e')
                         .replace(/CREATE TABLE /g, '\u003cspan class=\"text-[#64748b]\"\u003eCREATE TABLE \u003c/span\u003e\u003cspan class=\"text-[#67e8f9] font-bold\"\u003e')
                         .replace(/ \(/g, '</span> (')
                         .replace(/--.*/g, match => `<span class="text-[#64748b] italic">${match}</span>`)
                     }} />
                  </pre>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}

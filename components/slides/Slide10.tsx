// Slide 10 — Quan hệ trọng tâm: Users-Workspaces, Projects-Tasks, Logs
export default function Slide10() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-1">Chương III — Quan hệ</div>
        <h2 className="text-2xl font-bold text-white">
          Quan hệ <span className="gradient-text">trọng tâm</span> trong ERD
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-4 flex-1">
        {/* 3 relationship cards */}
        {/* Card 1: Users <-> Workspaces */}
        <div className="flex-1 glass-card p-4 fade-up stagger-2"
          style={{ borderTop: "3px solid #3b82f6" }}>
          <p className="text-xs font-bold text-[#93c5fd] mb-3 uppercase tracking-wider">
            👥 Users ↔ Workspaces
          </p>
          {/* Mini diagram */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="px-3 py-2 rounded text-xs font-bold text-center"
              style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.4)", color: "#93c5fd" }}>
              users<br /><span className="font-normal text-[9px] text-slate-400">user_id (PK)</span>
            </div>
            <div className="text-center">
              <p className="text-[9px] text-slate-500">M</p>
              <div className="w-12 h-px bg-[#3b82f655]" />
              <p className="text-[9px] text-slate-500">N</p>
            </div>
            <div className="px-3 py-2 rounded text-xs font-bold text-center"
              style={{ background: "rgba(59,130,246,0.15)", border: "1px solid rgba(59,130,246,0.4)", color: "#93c5fd" }}>
              workspaces<br /><span className="font-normal text-[9px] text-slate-400">workspace_id (PK)</span>
            </div>
          </div>
          <div className="flex justify-center mb-3">
            <div className="px-3 py-2 rounded text-xs font-bold text-center"
              style={{ background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.35)", color: "#6ee7b7" }}>
              workspace_users<br />
              <span className="font-normal text-[9px] text-slate-400">user_id + workspace_id + role_id</span>
            </div>
          </div>
          <div className="space-y-1.5 text-xs text-slate-400">
            <p>→ Quan hệ <strong className="text-slate-200">Many-to-Many</strong> giải quyết bằng bảng trung gian</p>
            <p>→ 1 user có thể tham gia <strong className="text-slate-200">nhiều workspace</strong></p>
            <p>→ Mỗi workspace có <strong className="text-slate-200">nhiều thành viên</strong> với role khác nhau</p>
            <p className="text-[#fbbf24]">⚡ UNIQUE(user_id, workspace_id) — chỉ 1 role/workspace</p>
          </div>
        </div>

        {/* Card 2: Projects -> Tasks */}
        <div className="flex-1 glass-card p-4 fade-up stagger-3"
          style={{ borderTop: "3px solid #06b6d4" }}>
          <p className="text-xs font-bold text-[#67e8f9] mb-3 uppercase tracking-wider">
            📁 Projects → Tasks
          </p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="px-3 py-2 rounded text-xs font-bold text-center"
              style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.35)", color: "#67e8f9" }}>
              projects<br /><span className="font-normal text-[9px] text-slate-400">project_id (PK)</span>
            </div>
            <div className="text-center">
              <p className="text-[9px] text-slate-500">1</p>
              <div className="w-8 h-px bg-[#06b6d455]" />
              <p className="text-[9px] text-slate-500">N</p>
            </div>
            <div className="px-3 py-2 rounded text-xs font-bold text-center"
              style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.35)", color: "#67e8f9" }}>
              tasks<br /><span className="font-normal text-[9px] text-slate-400">project_id (FK)</span>
            </div>
          </div>
          <div className="space-y-1.5 text-xs text-slate-400">
            <p>→ Quan hệ <strong className="text-slate-200">One-to-Many</strong></p>
            <p>→ 1 Project có nhiều Tasks con</p>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div>
                <p className="text-[10px] text-[#67e8f9] font-bold mb-1">Project có:</p>
                <ul className="text-[10px] text-slate-400 space-y-0.5">
                  <li>• owner_user_id</li>
                  <li>• leader_user_id</li>
                  <li>• budget, priority</li>
                </ul>
              </div>
              <div>
                <p className="text-[10px] text-[#67e8f9] font-bold mb-1">Task có:</p>
                <ul className="text-[10px] text-slate-400 space-y-0.5">
                  <li>• assignee_user_id</li>
                  <li>• leader_user_id</li>
                  <li>• progress_percent</li>
                </ul>
              </div>
            </div>
            <p className="text-[#fbbf24] text-[10px]">⚡ Task.workspace_id = Project.workspace_id (trigger)</p>
          </div>
        </div>

        {/* Card 3: Logs */}
        <div className="flex-1 glass-card p-4 fade-up stagger-4"
          style={{ borderTop: "3px solid #94a3b8" }}>
          <p className="text-xs font-bold text-slate-300 mb-3 uppercase tracking-wider">
            📊 Audit Logs
          </p>
          <div className="space-y-3">
            <div className="rounded-lg p-3"
              style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.2)" }}>
              <p className="text-[10px] font-bold text-slate-200 mb-1">status_change_logs</p>
              <ul className="text-[10px] text-slate-400 space-y-0.5">
                <li>• entity_type: 'project' | 'task'</li>
                <li>• old_status_id → new_status_id</li>
                <li>• changed_by_user_id, note</li>
                <li>• content_snapshot (dữ liệu lúc đổi)</li>
              </ul>
            </div>
            <div className="rounded-lg p-3"
              style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.2)" }}>
              <p className="text-[10px] font-bold text-slate-200 mb-1">activity_logs</p>
              <ul className="text-[10px] text-slate-400 space-y-0.5">
                <li>• user_id, workspace_id</li>
                <li>• module (Users/Projects/Tasks...)</li>
                <li>• action (view/create/update/delete)</li>
                <li>• target_id, ip_address</li>
              </ul>
            </div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">
            → Phục vụ kiểm toán (audit trail) và truy vết lịch sử toàn diện
          </p>
        </div>
      </div>
    </div>
  );
}

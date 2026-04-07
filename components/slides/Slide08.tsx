// Slide 08 — Cơ chế phân quyền RBAC
export default function Slide08() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-1">Chương III — RBAC</div>
        <h2 className="text-2xl font-bold text-white">
          Cơ chế <span className="gradient-text">Phân quyền RBAC</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-5 flex-1">
        {/* RBAC flow diagram */}
        <div className="flex-1 fade-up stagger-2">
          <div className="glass-card p-5 h-full flex flex-col">
            <p className="text-xs font-bold text-[#67e8f9] uppercase tracking-wider mb-4">Luồng phân quyền</p>

            {/* Diagram */}
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full space-y-2">
                {/* modules */}
                <div className="flex justify-center">
                  <div className="px-4 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.4)", color: "#fcd34d", minWidth: 160 }}>
                    modules
                    <p className="font-normal text-[9px] text-slate-400 mt-0.5">Users/Projects/Tasks/Feedbacks/...</p>
                  </div>
                </div>
                <div className="flex justify-center text-slate-500 text-xs">↓ module_id</div>
                {/* permissions */}
                <div className="flex justify-center">
                  <div className="px-4 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.35)", color: "#fca5a5", minWidth: 200 }}>
                    permissions
                    <p className="font-normal text-[9px] text-slate-400 mt-0.5">action: view | create | update | delete</p>
                  </div>
                </div>
                <div className="flex justify-center text-slate-500 text-xs">↕ role_permissions (M:N)</div>
                {/* roles */}
                <div className="flex justify-center">
                  <div className="px-4 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.4)", color: "#c4b5fd", minWidth: 200 }}>
                    roles
                    <p className="font-normal text-[9px] text-slate-400 mt-0.5">Super Admin | WS Admin | PM | Leader | Staff | Viewer</p>
                  </div>
                </div>
                <div className="flex justify-center text-slate-500 text-xs">↕ workspace_users (gắn role cho user)</div>
                {/* workspace_users */}
                <div className="flex items-center gap-3 justify-center">
                  <div className="px-3 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)", color: "#93c5fd" }}>
                    users
                  </div>
                  <span className="text-slate-500 text-xs font-mono">←→</span>
                  <div className="px-3 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(16,185,129,0.12)", border: "1px solid rgba(16,185,129,0.3)", color: "#6ee7b7" }}>
                    workspace_users
                    <p className="font-normal text-[9px] text-slate-400 mt-0.5">(user_id, workspace_id, role_id)</p>
                  </div>
                  <span className="text-slate-500 text-xs font-mono">←→</span>
                  <div className="px-3 py-2 rounded-lg text-center text-xs font-bold"
                    style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.3)", color: "#67e8f9" }}>
                    workspaces
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: details */}
        <div className="w-72 space-y-3">
          <div className="glass-card p-4 fade-up stagger-3">
            <p className="text-xs font-bold text-[#a78bfa] mb-2.5">4 hành động cơ bản</p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { action: "VIEW", color: "#3b82f6", icon: "👁" },
                { action: "CREATE", color: "#10b981", icon: "➕" },
                { action: "UPDATE", color: "#f59e0b", icon: "✏️" },
                { action: "DELETE", color: "#ef4444", icon: "🗑" },
              ].map(a => (
                <div key={a.action} className="rounded-lg p-2 text-center text-[10px] font-bold"
                  style={{ background: `${a.color}15`, border: `1px solid ${a.color}35`, color: a.color }}>
                  <span className="block text-base">{a.icon}</span>
                  {a.action}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-4 fade-up stagger-4">
            <p className="text-xs font-bold text-[#67e8f9] mb-2.5">Ràng buộc quan trọng</p>
            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <span className="text-[#fbbf24] flex-shrink-0">⚡</span>
                <span><strong className="text-slate-100">1 role/workspace:</strong> Mỗi user chỉ có duy nhất 1 vai trò trong 1 workspace — tránh xung đột quyền</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#fbbf24] flex-shrink-0">⚡</span>
                <span><strong className="text-slate-100">is_allowed:</strong> role_permissions lưu cờ is_allowed để linh hoạt deny quyền cụ thể</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#fbbf24] flex-shrink-0">⚡</span>
                <span><strong className="text-slate-100">is_system:</strong> Vai trò hệ thống không cho xóa, chỉ sửa</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 fade-up stagger-5">
            <p className="text-xs font-bold text-[#86efac] mb-2">Ví dụ thực tế</p>
            <div className="code-block text-[10px]">
              <span className="code-comment">-- PM có quyền view+create task</span>{"\n"}
              <span className="code-keyword">SELECT</span> p.permission_code{"\n"}
              <span className="code-keyword">FROM</span> role_permissions rp{"\n"}
              <span className="code-keyword">JOIN</span> permissions p <span className="code-keyword">ON</span> rp.permission_id = p.permission_id{"\n"}
              <span className="code-keyword">WHERE</span> rp.role_id = <span className="code-string">3</span>{"\n"}
              {"  "}<span className="code-keyword">AND</span> rp.is_allowed = <span className="code-string">1</span>;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

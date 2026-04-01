// Slide 14 — Ràng buộc toàn vẹn: PK/FK/UNIQUE/CHECK, ON DELETE/ON UPDATE
const constraints = [
  { type: "PRIMARY KEY", label: "Định danh", desc: "Mỗi bảng đều có PK (BIGINT UNSIGNED AUTO_INCREMENT). Riêng feedbacks dùng khóa tổng hợp." },
  { type: "FOREIGN KEY", label: "Tham chiếu", desc: "Liên kết dữ liệu giữa các bảng, bảo vệ tính toàn vẹn khi có thay đổi." },
  { type: "UNIQUE", label: "Duy nhất", desc: "Ngăn trùng lặp (ví dụ: email, username, project_code...)." },
  { type: "CHECK", label: "Kiểm tra", desc: "Giới hạn giá trị hợp lệ (ví dụ: progress_percent từ 0 đến 100)." },
];

const fkBehaviors = [
  { action: "RESTRICT", target: "users, workspaces, statuses", reason: "Ngăn xóa dữ liệu đang được tham chiếu" },
  { action: "CASCADE", target: "tasks (khi xóa project), role_permissions", reason: "Xóa dữ liệu con khi dữ liệu cha bị xóa" },
  { action: "SET NULL", target: "leader/assignee (khi tài khoản bị xóa)", reason: "Giữ lại công việc nhưng gỡ tên người thực hiện" },
];

export default function Slide14() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#10b981] uppercase tracking-widest mb-1">Chương IV — Ràng buộc</div>
        <h2 className="text-2xl font-bold text-white">
          Ràng buộc <span className="gradient-text">Toàn vẹn Dữ liệu</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-5 flex-1">
        {/* Left: General constraints */}
        <div className="flex-1 space-y-3">
          <p className="text-xs font-bold text-[#6ee7b7] mb-2 uppercase tracking-wider fade-up stagger-2">Các loại ràng buộc</p>
          <div className="grid grid-cols-1 gap-2.5">
            {constraints.map((c, i) => (
              <div key={c.type} className="fade-up glass-card p-3 flex items-start gap-3"
                style={{ animationDelay: `${i * 0.08}s`, borderLeft: "3px solid #10b98155" }}>
                <div className="px-2 py-1 rounded text-[10px] font-bold mt-0.5 flex-shrink-0"
                  style={{ background: "rgba(16,185,129,0.15)", color: "#10b981" }}>
                  {c.type}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200 mb-0.5">{c.label}</p>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="glass-card p-3 mt-4 fade-up stagger-4">
            <p className="text-xs font-bold text-[#fbbf24] mb-1.5">Ví dụ UNIQUE Index</p>
            <div className="code-block text-[9px]">
              <span className="code-keyword">ALTER TABLE</span> users{"\n"}
              <span className="code-keyword">ADD CONSTRAINT</span> uk_users_email <span className="code-keyword">UNIQUE</span> (email);
            </div>
          </div>
        </div>

        {/* Right: FK Behaviors */}
        <div className="w-80 space-y-4 fade-up stagger-3">
          <div className="glass-card p-5 h-full" style={{ borderTop: "3px solid #ef4444" }}>
            <p className="text-xs font-bold text-[#fca5a5] mb-4 uppercase tracking-wider">Hành vi Khóa ngoại (FK)</p>
            
            <div className="space-y-4 mt-2">
              {fkBehaviors.map((fk) => (
                <div key={fk.action}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 bg-[#ef444422] text-[#fca5a5] border border-[#ef444455] rounded text-[10px] font-bold">
                      ON DELETE {fk.action}
                    </span>
                    <div className="flex-1 h-px bg-[#ef444433]" />
                  </div>
                  <div className="pl-2 border-l-2 border-[#ef444433]">
                    <p className="text-[10px] text-white font-medium mb-0.5">Áp dụng: {fk.target}</p>
                    <p className="text-[9px] text-slate-400">{fk.reason}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[rgba(239,68,68,0.2)]">
              <p className="text-[10px] text-slate-300 font-bold mb-2 flex items-center gap-1.5">
                <span className="text-[#fca5a5]">💡</span> Best Practice:
              </p>
              <ul className="text-[9px] text-slate-400 space-y-1.5 list-disc pl-4">
                <li><strong className="text-slate-200">ON UPDATE CASCADE</strong> cho toàn bộ FK để tự động cập nhật khi khóa gốc đổi ID (nếu có).</li>
                <li>Hạn chế dùng <code className="text-[#fca5a5] bg-[#ef444422] px-1 rounded">CASCADE</code> bừa bãi tránh mất dữ liệu diện rộng.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

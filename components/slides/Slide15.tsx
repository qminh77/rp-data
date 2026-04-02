// Slide 15 — Trigger và quy tắc nghiệp vụ
const triggers = [
  {
    name: "trg_projects_status",
    event: "BEFORE INSERT/UPDATE ON projects",
    desc: "Đảm bảo status_id gán cho project phải có type = 'project'",
    color: "#06b6d4"
  },
  {
    name: "trg_tasks_status",
    event: "BEFORE INSERT/UPDATE ON tasks",
    desc: "Đảm bảo status_id gán cho task phải có type = 'task'",
    color: "#06b6d4"
  },
  {
    name: "trg_tasks_workspace",
    event: "BEFORE INSERT/UPDATE ON tasks",
    desc: "Đảm bảo task thuộc cùng workspace với project chứa nó",
    color: "#10b981"
  },
  {
    name: "trg_projects_log",
    event: "AFTER UPDATE ON projects",
    desc: "Tự động ghi status_change_logs khi trạng thái thay đổi",
    color: "#f59e0b"
  }
];

export default function Slide15() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#10b981] uppercase tracking-widest mb-1">Chương IV — Logic</div>
        <h2 className="text-2xl font-bold text-white">
          <span className="gradient-text">Trigger</span> & Quy tắc nghiệp vụ
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-5 flex-1">
        {/* Left: T-SQL Trigger Logic */}
        <div className="flex-1 space-y-4 fade-up stagger-2">
          <div className="glass-card p-4">
            <p className="text-xs font-bold text-[#67e8f9] mb-3 uppercase tracking-wider">
              Tại sao cần Trigger?
            </p>
            <p className="text-[10px] text-slate-300 mb-2 leading-relaxed">
              Các ràng buộc CHECK hay FK không đủ để đảm bảo logic nghiệp vụ phức tạp liên bảng. Chúng ta cần Trigger xử lý ở cấp độ CSDL.
            </p>
            
            <div className="space-y-2.5 mt-4">
              {triggers.map((t, i) => (
                <div key={t.name} className="flex flex-col gap-1 border-l-2 p-2 pl-3"
                  style={{ borderLeftColor: t.color, background: `rgba(${parseInt(t.color.slice(1,3),16)},${parseInt(t.color.slice(3,5),16)},${parseInt(t.color.slice(5,7),16)}, 0.05)` }}>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold" style={{ color: t.color }}>{t.name}</span>
                    <span className="text-[8px] bg-[rgba(255,255,255,0.08)] px-1.5 py-0.5 rounded text-slate-400">{t.event}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">{t.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Code Sample */}
        <div className="w-96 flex flex-col fade-up stagger-3">
          <div className="glass-card h-full p-4 flex flex-col pt-5"
            style={{ borderTop: "3px solid #ef4444" }}>
            <p className="text-[11px] font-bold text-[#fca5a5] mb-2 font-mono flex items-center justify-between border-b border-[rgba(239,68,68,0.2)] pb-2">
              <span>Trg: Validate Status Type</span>
              <span className="text-slate-500 font-normal">MySQL 8+</span>
            </p>
            
            <div className="code-block flex-1 mt-2 text-[10px] bg-[#0a0f18]">
              <span className="code-keyword">DELIMITER //</span>{"\n\n"}
              <span className="code-keyword">CREATE TRIGGER</span> trg_validate_project_status{"\n"}
              <span className="code-keyword">BEFORE INSERT ON</span> projects{"\n"}
              <span className="code-keyword">FOR EACH ROW</span>{"\n"}
              <span className="text-slate-200">BEGIN</span>{"\n"}
              {"  "}<span className="code-keyword">DECLARE</span> v_type <span className="code-type">VARCHAR</span>(20);{"\n"}
              {"  \n"}
              {"  "}<span className="code-comment">-- Lấy type của status đang gán</span>{"\n"}
              {"  "}<span className="code-keyword">SELECT</span> status_type <span className="code-keyword">INTO</span> v_type{"\n"}
              {"  "}<span className="code-keyword">FROM</span> statuses{"\n"}
              {"  "}<span className="code-keyword">WHERE</span> status_id = <span className="text-slate-300">NEW</span>.status_id;{"\n"}
              {"  \n"}
              {"  "}<span className="code-keyword">IF</span> v_type != <span className="code-string">'project'</span> <span className="code-keyword">THEN</span>{"\n"}
              {"    "}<span className="code-keyword">SIGNAL SQLSTATE</span> <span className="code-string">'45000'</span>{"\n"}
              {"    "}<span className="code-keyword">SET MESSAGE_TEXT</span> = <span className="code-string">'Trạng thái không hợp lệ'</span>;{"\n"}
              {"  "}<span className="code-keyword">END IF</span>;{"\n"}
              <span className="text-slate-200">END //</span>{"\n\n"}
              <span className="code-keyword">DELIMITER ;</span>
            </div>

            <div className="mt-4 p-3 rounded-lg"
              style={{ background: "rgba(251,191,36,0.1)", border: "1px dashed rgba(251,191,36,0.4)" }}>
              <p className="text-[10px] font-bold text-[#fbbf24] mb-1">Ràng buộc cứng bằng CHECK</p>
              <p className="text-[9px] text-slate-300 font-mono">
                <span className="text-[#fbbf24]">progress_percent</span> TINYINT UNSIGNED DEFAULT 0,<br/>
                <span className="text-slate-400 mt-1 block pl-2">CHECK (progress_percent {`<=`} 100)</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

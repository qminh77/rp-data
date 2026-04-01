// Slide 16 — Thiết kế vật lý
const config = [
  { item: "Hệ quản trị (RDBMS)", val: "MySQL 8+ / MariaDB", color: "#3b82f6" },
  { item: "Storage Engine", val: "InnoDB (hỗ trợ ACID, Transaction, FK)", color: "#10b981" },
  { item: "Charset", val: "utf8mb4", color: "#f59e0b" },
  { item: "Collation", val: "utf8mb4_unicode_ci (hỗ trợ tiếng Việt đầy đủ)", color: "#06b6d4" },
];

export default function Slide16() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4 flex items-end justify-between">
        <div>
          <div className="text-xs font-bold text-[#f59e0b] uppercase tracking-widest mb-1">Chương V — Vật lý</div>
          <h2 className="text-2xl font-bold text-white">
            Triển khai <span className="gradient-text-gold">Thiết kế Vật lý</span>
          </h2>
          <div className="accent-line w-20 mt-2"  />
        </div>
      </div>

      <div className="flex gap-5 flex-1">
        {/* Storage Engine & Config */}
        <div className="flex-1 flex flex-col fade-up stagger-2">
          <div className="glass-card p-4 space-y-3 mb-5">
            <p className="text-xs font-bold text-[#fcd34d] mb-3 uppercase tracking-wider">Cấu hình CSDL Core</p>
            {config.map((c) => (
              <div key={c.item} className="flex justify-between items-center border-b border-[rgba(255,255,255,0.05)] pb-2 last:border-0 last:pb-0">
                <span className="text-[11px] text-slate-400">{c.item}</span>
                <span className="text-[11px] font-bold" style={{ color: c.color }}>{c.val}</span>
              </div>
            ))}
          </div>

          <div className="glass-card p-4 flex-1">
            <p className="text-xs font-bold text-[#fcd34d] mb-3 uppercase tracking-wider">Chọn lọc Kiểu dữ liệu</p>
            <table className="w-full text-[10px]">
              <thead>
                <tr>
                  <th className="text-left text-slate-500 pb-2">Kiểu (Type)</th>
                  <th className="text-left text-slate-500 pb-2">Sử dụng cho</th>
                  <th className="text-left text-slate-500 pb-2">Lý do</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">BIGINT UNSIGNED</td>
                  <td className="py-2.5">ID (Khóa chính, ngoại)</td>
                  <td className="py-2.5 text-slate-400">Khả năng mở rộng dự phòng cao, tránh tràn ID</td>
                </tr>
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">VARCHAR(n)</td>
                  <td className="py-2.5">Tên, Email, Mã code...</td>
                  <td className="py-2.5 text-slate-400">Tối ưu dung lượng so với CHAR, độ dài chuỗi biến đổi</td>
                </tr>
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">TEXT / MEDIUMTEXT</td>
                  <td className="py-2.5">Mô tả, Nội dung chi tiết</td>
                  <td className="py-2.5 text-slate-400">Chứa payload lớn (vd: markdown, nội dung task description)</td>
                </tr>
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">TINYINT(1)</td>
                  <td className="py-2.5">Boolean (is_active)</td>
                  <td className="py-2.5 text-slate-400">Tiết kiệm bộ nhớ (MySQL ánh xạ boolean → TINYINT)</td>
                </tr>
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">DECIMAL(15,2)</td>
                  <td className="py-2.5">Ngân sách (budget)</td>
                  <td className="py-2.5 text-slate-400">Đảm bảo độ chính xác tài chính (không bị mất điểm lẻ như FLOAT)</td>
                </tr>
                <tr className="border-t border-[rgba(251,191,36,0.1)]">
                  <td className="py-2.5 font-mono text-[#67e8f9]">DATETIME</td>
                  <td className="py-2.5">created_at, updated_at</td>
                  <td className="py-2.5 text-slate-400">Audit time stamp rõ ràng, Auto update qua <code className="text-[#f59e0b]">CURRENT_TIMESTAMP</code></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: DB Creation Example */}
        <div className="w-80 flex flex-col fade-up stagger-3">
          <div className="glass-card h-full p-4 flex flex-col pt-5"
            style={{ borderTop: "3px solid #f59e0b" }}>
            <p className="text-[11px] font-bold text-[#fcd34d] mb-2 font-mono flex items-center justify-between border-b border-[rgba(251,191,36,0.2)] pb-2">
              <span>DDL: Table Projects</span>
              <span className="text-slate-500 font-normal">MySQL Code</span>
            </p>
            
            <div className="code-block flex-1 mt-2 text-[10px] bg-[#0a0f18] text-slate-300">
              <span className="code-keyword">CREATE TABLE</span> <span className="text-[#6ee7b7]">projects</span> ({"\n"}
              {"  "}<span className="text-white font-bold">project_id</span> <span className="code-type">BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY</span>,{"\n"}
              {"  "}<span className="text-white">project_name</span> <span className="code-type">VARCHAR(200) NOT NULL</span>,{"\n"}
              {"  "}<span className="text-white">project_code</span> <span className="code-type">VARCHAR(50) NOT NULL UNIQUE</span>,{"\n"}
              {"  "}<span className="text-[#93c5fd]">workspace_id</span> <span className="code-type">BIGINT UNSIGNED NOT NULL</span>,{"\n"}
              {"  "}<span className="text-white">budget</span> <span className="code-type">DECIMAL(15,2) DEFAULT 0.00</span>,{"\n"}
              {"  "}<span className="text-white">priority</span> <span className="code-type">ENUM('low','medium','high','urgent')</span>,{"\n"}
              {"  "}<span className="text-white">created_at</span> <span className="code-type">DATETIME DEFAULT CURRENT_TIMESTAMP</span>,{"\n"}
              {"  "}<span className="text-[#fbbf24]">-- Ràng buộc khóa ngoại</span>{"\n"}
              {"  "}<span className="code-keyword">FOREIGN KEY</span> (workspace_id) {"\n"}
              {"    "}<span className="code-keyword">REFERENCES</span> <span className="text-[#6ee7b7]">workspaces</span>(workspace_id){"\n"}
              {"    "}<span className="code-keyword">ON DELETE RESTRICT ON UPDATE CASCADE</span>{"\n"}
              ) <span className="code-keyword">ENGINE</span>=InnoDB <span className="code-keyword">DEFAULT CHARSET</span>=utf8mb4 <span className="code-keyword">COLLATE</span>=utf8mb4_unicode_ci;
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

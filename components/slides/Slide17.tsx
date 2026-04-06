// Slide 17 — Index và tối ưu truy vấn
const indexes = [
  { table: "projects", cols: "(workspace_id, status_id, created_at)", type: "Composite/BTREE", reason: "Tối ưu truy vấn Dashboard lấy dự án trạng thái X trong khoảng thời gian Y tại Workspace Z." },
  { table: "tasks", cols: "(project_id, assignee_user_id)", type: "Composite/BTREE", reason: "Tối ưu truy xuất danh sách công việc được gán cho user A trong dự án B." },
  { table: "activity_logs", cols: "(workspace_id, user_id, module, created_at)", type: "Composite/BTREE", reason: "Tối ưu tốc độ lọc nhật ký hoạt động." },
  { table: "users, etc.", cols: "(email), (project_code), ...", type: "Single/BTREE/UNIQUE", reason: "Tự động tạo cho các cột có từ khóa UNIQUE, hỗ trợ tìm nhanh qua index duy nhất." },
];

export default function Slide17() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4 flex items-end justify-between">
        <div>
          <div className="text-xs font-bold text-[#f59e0b] uppercase tracking-widest mb-1">Chương V — Tối Ưu Hiệu Suất</div>
          <h2 className="text-2xl font-bold text-white">
            <span className="gradient-text-gold">Index</span> & Tối ưu hóa truy vấn
          </h2>
          <div className="accent-line w-20 mt-2"  />
        </div>
        <div className="text-right glass-card p-3" style={{ border: "1px solid rgba(251,191,36,0.3)" }}>
            <p className="text-[10px] text-slate-400">Vì sao cần Index bổ sung?</p>
            <p className="text-xs font-bold text-[#fcd34d]">Giảm Scan Table, Tối ưu WHERE/JOIN, Cải thiện ORDER BY</p>
        </div>
      </div>

      <div className="flex gap-5 flex-1">
         {/* Left: Index List */}
        <div className="flex-[1.5] space-y-3 flex flex-col fade-up stagger-2">
           <div className="glass-card flex-1 p-4">
               <p className="text-xs font-bold text-[#fbbf24] mb-4 uppercase tracking-wider">Danh sách Chỉ mục mở rộng</p>
               <table className="w-full text-xs">
                 <thead>
                    <tr>
                      <th className="text-left text-slate-500 pb-2 border-b border-[rgba(255,255,255,0.08)]">Bảng</th>
                      <th className="text-left text-slate-500 pb-2 border-b border-[rgba(255,255,255,0.08)]">Cột (Index Key)</th>
                      <th className="text-left text-slate-500 pb-2 border-b border-[rgba(255,255,255,0.08)]">Kiểu Scan / Phân lọai</th>
                      <th className="text-left text-slate-500 pb-2 border-b border-[rgba(255,255,255,0.08)]">Mục đích (Use Case)</th>
                    </tr>
                 </thead>
                 <tbody className="text-slate-300">
                    {indexes.map((idx, i) => (
                      <tr key={i} className="border-b border-[rgba(255,255,255,0.05)] last:border-0">
                         <td className="py-3 font-bold text-[#67e8f9]">{idx.table}</td>
                         <td className="py-3 font-mono text-[10px] text-[#fbbf24]">{idx.cols}</td>
                         <td className="py-3 text-[10px]">
                           <span className="px-2 py-1 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]">{idx.type}</span>
                         </td>
                         <td className="py-3 text-slate-400 leading-snug">{idx.reason}</td>
                      </tr>
                    ))}
                 </tbody>
               </table>
           </div>
        </div>

        {/* Right: Example EXPLAIN & Code */}
        <div className="flex-1 flex flex-col fade-up stagger-3 gap-4">
             <div className="glass-card flex-1 p-4 border-l-4 border-l-[#f59e0b]">
                <p className="text-xs font-bold text-[#fcd34d] mb-2 uppercase tracking-wider flex items-center justify-between">
                   Tạo Composite Index <span className="text-[10px] text-slate-500 font-mono">SQL</span>
                </p>
                <div className="code-block text-[10px] bg-[#0a0f18] text-slate-300 mb-3">
                    <span className="code-keyword">CREATE INDEX</span> idx_projects_dashboard <span className="code-keyword">ON</span> projects{"\n"}
                    (workspace_id, status_id, created_at);
                </div>
                 
                <p className="text-xs font-bold text-[#6ee7b7] mb-2 uppercase tracking-wider flex items-center justify-between">
                   Tối ưu bằng EXPLAIN <span className="text-[10px] text-slate-500 font-mono">Analysis</span>
                </p>
                <div className="code-block text-[9px] bg-[#0a0f18] text-slate-400">
                   {">"} <span className="code-keyword">EXPLAIN SELECT</span> * <span className="code-keyword">FROM</span> projects <span className="code-keyword">WHERE</span> workspace_id=1...{"\n"}
                   ---+-------------+--------+------------------------+---------{"\n"}
                   id | select_type | <span className="text-white">type</span>   | <span className="text-white">possible_keys</span>          | <span className="text-white">key</span>{"\n"}
                   ---+-------------+--------+------------------------+---------{"\n"}
                   1  | SIMPLE      | <span className="text-[#6ee7b7] font-bold">ref</span>    | idx_projects_dashboard   | <span className="text-[#6ee7b7] font-bold">idx_projects_dashboard</span>{"\n"}
                </div>
                <div className="mt-2 text-[10px] text-slate-400 border-l border-[rgba(108,99,255,0.3)] pl-2">
                   → Index được chọn (<code className="text-[#6ee7b7]">ref</code>). Loại bỏ được việc quét toàn bảng (<code className="text-[#ef4444]">ALL</code>). Tốc độ query đạt mức O(logN).
                </div>
             </div>
        </div>
      </div>
    </div>
  );
}

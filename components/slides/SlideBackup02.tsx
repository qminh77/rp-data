"use client";
import { useState } from "react";

// Backup Slide 02 — Truy vấn mẫu
export default function SlideBackup02() {
  const [activeTab, setActiveTab] = useState(0);

  const queries = [
    {
      title: "1. Danh sách User & Quyền trong Workspace",
      type: "JOIN 3 BẢNG",
      sql: `SELECT u.username, u.email, r.role_name
FROM users u
JOIN workspace_users wu ON u.user_id = wu.user_id
JOIN roles r ON wu.role_id = r.role_id
WHERE wu.workspace_id = 1 AND wu.is_active = 1;`,
      mock: [
        { u: "admin_minh", e: "minh@umters.club", r: "Workspace Admin" },
        { u: "dev_nguyen", e: "nguyen@umters.club", r: "Team Leader" },
        { u: "tester_dao", e: "dao@umters.club", r: "Staff" }
      ]
    },
    {
      title: "2. Thống kê tiến độ Dự án",
      type: "GROUP BY + LEFT JOIN",
      sql: `SELECT p.project_name, s.status_name, 
  COUNT(t.task_id) AS total_tasks,
  ROUND(AVG(IFNULL(t.progress_percent, 0)), 2) AS avg_progress
FROM projects p
JOIN statuses s ON p.status_id = s.status_id
LEFT JOIN tasks t ON p.project_id = t.project_id
GROUP BY p.project_id, p.project_name, s.status_name
ORDER BY avg_progress DESC;`,
      mock: [
        { p: "CRM Rebuild", s: "In Progress", t: 15, a: "45.5%" },
        { p: "Mobile App V2", s: "Planning", t: 4, a: "0.0%" },
        { p: "HR Portal", s: "Done", t: 8, a: "100.0%" }
      ]
    },
    {
      title: "3. Tìm Project đã quá hạn (Overdue)",
      type: "DATE FUNCTION",
      sql: `SELECT project_name, end_date, DATEDIFF(CURDATE(), end_date) AS days_late
FROM projects
WHERE status_id NOT IN (SELECT status_id FROM statuses WHERE status_name = 'Done')
  AND end_date < CURDATE();`,
      mock: [
        { p: "Server Migration", e: "2026-03-20", l: "13 days" },
        { p: "API Endpoint Fix", e: "2026-04-01", l: "1 days" }
      ]
    },
    {
      title: "4. Lịch sử thay đổi Trạng thái Task",
      type: "INNER JOIN (Logs)",
      sql: `SELECT t.task_name, s1.status_name AS old_status, s2.status_name AS new_status, u.username
FROM status_change_logs scl
JOIN tasks t ON scl.target_id = t.task_id
JOIN statuses s1 ON scl.old_status_id = s1.status_id
JOIN statuses s2 ON scl.new_status_id = s2.status_id
JOIN users u ON scl.changed_by_user_id = u.user_id
WHERE scl.target_type = 'task' ORDER BY scl.created_at DESC LIMIT 5;`,
      mock: [
        { t: "Design DB Schema", o: "To Do", n: "In Review", u: "admin_minh" },
        { t: "Setup CI/CD", o: "In Progress", n: "Done", u: "dev_khu" }
      ]
    },
    {
      title: "5. Lọc Feedback của Dự án theo Keyword",
      type: "LIKE SEARCH",
      sql: `SELECT f.content, u.username, f.created_at
FROM feedbacks f
JOIN users u ON f.created_by_user_id = u.user_id
WHERE f.target_type = 'project' 
  AND f.target_id = 1 
  AND f.content LIKE '%chậm tiến độ%';`,
      mock: [
        { c: "Team đang bị chậm tiến độ phần API nhé", u: "manager_nhu", t: "2026-04-01 10:00" },
        { c: "Xin lùi Deadline do rủi ro server chậm tiến độ", u: "dev_nguyen", t: "2026-04-02 09:12" }
      ]
    }
  ];

  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 flex justify-between items-center border-b border-[rgba(255,255,255,0.1)] pb-4 mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-wider">
            Phụ lục 2: <span className="text-[#6ee7b7]">5 Truy vấn & Dữ liệu Mẫu</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">Sử dụng 5 truy vấn tiêu biểu từ mức độ Cơ bản (JOIN) đến Aggregate, Subquery và LIKE.</p>
        </div>
        <div className="text-[10px] bg-[rgba(16,185,129,0.2)] px-3 py-1.5 rounded-full text-[#6ee7b7] font-bold border border-[rgba(16,185,129,0.4)]">
          BACKUP SLIDE — CHỈ CHIẾU KHI Q&A
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 fade-up stagger-2 mb-4 overflow-x-auto pb-2">
         {queries.map((q, i) => (
             <button key={i} onClick={() => setActiveTab(i)}
                 className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider rounded border transition-all whitespace-nowrap ${
                    activeTab === i 
                    ? "bg-[#10b98122] text-[#6ee7b7] border-[#10b98155]" 
                    : "bg-[rgba(255,255,255,0.05)] text-slate-400 border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.1)]"
                 }`}>
                 Query {i + 1}: {q.type}
             </button>
         ))}
      </div>

      {/* Content */}
      <div className="flex-1 flex gap-5 fade-up stagger-3 overflow-hidden">
         {/* Query Block */}
         <div className="flex-1 glass-card p-4 flex flex-col" style={{ borderTop: "3px solid #6c63ff" }}>
             <p className="text-sm font-bold text-[#a78bfa] mb-3">{queries[activeTab].title}</p>
             <div className="flex-1 bg-[#0a0f18] rounded-lg p-4 overflow-auto border border-[rgba(255,255,255,0.05)] relative">
                <span className="absolute top-2 right-2 text-[9px] text-slate-500 font-mono">SQL</span>
                <pre className="text-[11px] font-mono leading-relaxed text-[#93c5fd]">
                   <code dangerouslySetInnerHTML={{
                      __html: queries[activeTab].sql
                         .replace(/(SELECT|FROM|JOIN|LEFT JOIN|INNER JOIN|WHERE|AND|OR|ON|GROUP BY|ORDER BY|LIMIT|AS|DESC|INTO)/g, '<span class="text-[#fbbf24] font-bold">$1</span>')
                         .replace(/(COUNT|AVG|ROUND|IFNULL|DATEDIFF|CURDATE)/g, '<span class="text-[#c4b5fd] font-bold">$1</span>')
                         .replace(/('.*?')/g, '<span class="text-[#86efac]">$1</span>')
                         .replace(/([A-Z_]+)\(/g, '<span class="text-[#c4b5fd] font-bold">$1</span>(')
                   }} />
                </pre>
             </div>
         </div>

         {/* Mock Data Block */}
         <div className="flex-1 glass-card p-4 flex flex-col" style={{ borderTop: "3px solid #10b981" }}>
             <p className="text-sm font-bold text-[#6ee7b7] mb-3">Kết quả giả lập (Mock Data)</p>
             <div className="flex-1 bg-[rgba(255,255,255,0.02)] rounded-lg p-0 overflow-auto border border-[rgba(255,255,255,0.05)]">
                 <table className="w-full text-[10px] text-left">
                     <thead className="bg-[rgba(16,185,129,0.1)] text-[#6ee7b7] border-b border-[rgba(16,185,129,0.2)]">
                        <tr>
                          {Object.keys(queries[activeTab].mock[0]).map(k => (
                             <th key={k} className="p-2.5 font-bold uppercase">{k}</th>
                          ))}
                        </tr>
                     </thead>
                     <tbody>
                        {queries[activeTab].mock.map((row, idx) => (
                           <tr key={idx} className="border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.05)]">
                              {Object.values(row).map((v: any, i) => (
                                 <td key={i} className="p-2.5 text-slate-300 border-r border-[rgba(255,255,255,0.02)] last:border-r-0">{v}</td>
                              ))}
                           </tr>
                        ))}
                     </tbody>
                 </table>
                 <div className="p-3 text-[9px] italic text-slate-500 text-center">
                    Dữ liệu giả lập 1 phần để minh chứng (chỉ chiếu để biểu diễn Query Logic)
                 </div>
             </div>
         </div>
      </div>
    </div>
  );
}

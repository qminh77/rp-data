// Slide 11 — Điểm nổi bật EERD: supertype statuses, weak entity feedbacks
export default function Slide11() {
  return (
    <div className="w-full h-full flex flex-col p-8"
      >

      <div className="fade-up stagger-1 mb-4">
        <div className="text-xs font-bold text-[#06b6d4] uppercase tracking-widest mb-1">Chương III — EERD Nổi bật</div>
        <h2 className="text-2xl font-bold text-white">
          Điểm đặc sắc: <span className="gradient-text">Supertype</span> & <span style={{ color: "#fbbf24" }}>Weak Entity</span>
        </h2>
        <div className="accent-line w-20 mt-2" />
      </div>

      <div className="flex gap-5 flex-1">
        {/* Supertype: statuses */}
        <div className="flex-1 fade-up stagger-2">
          <div className="glass-card p-5 h-full"
            style={{ borderTop: "3px solid #ef4444", border: "1px solid rgba(239,68,68,0.3)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="entity-badge entity-super">SUPERTYPE</span>
              <p className="text-sm font-bold text-[#fca5a5]">statuses</p>
            </div>

            {/* Supertype diagram */}
            <div className="flex flex-col items-center gap-2 mb-5">
              <div className="px-6 py-2.5 rounded-xl text-center"
                style={{ background: "rgba(239,68,68,0.12)", border: "2px solid rgba(239,68,68,0.4)" }}>
                <p className="text-xs font-bold text-[#fca5a5]">statuses (Supertype)</p>
                <p className="text-[9px] text-slate-400 mt-0.5">status_id · status_name · color_code · sort_order</p>
              </div>
              <div className="text-[10px] text-slate-500 font-mono">status_type (discriminator)</div>
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="px-3 py-2 rounded-lg mb-1"
                    style={{ background: "rgba(59,130,246,0.12)", border: "1px dashed rgba(59,130,246,0.4)" }}>
                    <p className="text-[10px] font-bold text-[#93c5fd]">'project'</p>
                    <p className="text-[9px] text-slate-400">Todo/In Progress/Done</p>
                  </div>
                  <div className="text-[9px] text-slate-500">FK → projects</div>
                </div>
                <div className="text-center">
                  <div className="px-3 py-2 rounded-lg mb-1"
                    style={{ background: "rgba(16,185,129,0.1)", border: "1px dashed rgba(16,185,129,0.35)" }}>
                    <p className="text-[10px] font-bold text-[#6ee7b7]">'task'</p>
                    <p className="text-[9px] text-slate-400">Open/In Review/Closed</p>
                  </div>
                  <div className="text-[9px] text-slate-500">FK → tasks</div>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <p className="text-slate-400">
                → <strong className="text-slate-200">1 bảng</strong> quản lý tập trung mọi trạng thái hệ thống
              </p>
              <p className="text-slate-400">
                → Dùng <strong className="text-slate-200">status_type</strong> làm discriminator phân biệt loại
              </p>
              <p className="text-slate-400">
                → Trigger đảm bảo trạng thái <strong className="text-slate-200">phải đúng loại</strong> khi gán
              </p>
              <p className="text-slate-400">
                → Dễ <strong className="text-slate-200">mở rộng</strong> thêm loại trạng thái mới mà không đổi schema
              </p>
            </div>
          </div>
        </div>

        {/* Weak entity: feedbacks */}
        <div className="flex-1 fade-up stagger-3">
          <div className="glass-card p-5 h-full"
            style={{ borderTop: "3px solid #fbbf24", border: "1px solid rgba(251,191,36,0.3)" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="entity-badge entity-weak">WEAK ENTITY</span>
              <p className="text-sm font-bold text-[#fcd34d]">feedbacks</p>
            </div>

            {/* Weak entity diagram */}
            <div className="flex flex-col items-center gap-2 mb-5">
              <div className="flex gap-6 items-end">
                <div className="text-center">
                  <div className="px-3 py-2 rounded-lg mb-1"
                    style={{ background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.35)" }}>
                    <p className="text-[10px] font-bold text-[#93c5fd]">projects</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="px-3 py-2 rounded-lg mb-1"
                    style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.3)" }}>
                    <p className="text-[10px] font-bold text-[#67e8f9]">tasks</p>
                  </div>
                </div>
              </div>
              <div className="text-[10px] text-slate-500">target_type + target_id (Identifying Relationship)</div>
              <div className="relative px-5 py-3 rounded-xl"
                style={{ background: "rgba(251,191,36,0.08)", border: "2px solid rgba(251,191,36,0.35)" }}>
                <div className="absolute -top-1 -left-1 -right-1 -bottom-1 rounded-xl border border-[rgba(251,191,36,0.2)]" />
                <p className="text-[10px] font-bold text-[#fcd34d] text-center">feedbacks (Weak Entity)</p>
                <p className="text-[9px] text-slate-400 text-center mt-0.5">feedback_id · target_type · target_id · content</p>
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <p className="text-slate-400">
                → <strong className="text-slate-200">Không tồn tại độc lập</strong> — phụ thuộc vào Project hoặc Task
              </p>
              <p className="text-slate-400">
                → <strong className="text-slate-200">target_type</strong>: 'project' | 'task'
              </p>
              <p className="text-slate-400">
                → <strong className="text-slate-200">target_id</strong>: ID của project hoặc task tương ứng
              </p>
              <p className="text-slate-400">
                → Khóa chính <strong className="text-slate-200">composite</strong>: (feedback_id, target_type, target_id)
              </p>
              <p className="text-slate-400">
                → Linh hoạt: 1 bảng nhận feedback cho cả Project lẫn Task
              </p>
            </div>
          </div>
        </div>

        {/* Summary column */}
        <div className="w-56 space-y-3">
          <div className="glass-card p-4 fade-up stagger-4">
            <p className="text-xs font-bold text-[#a78bfa] mb-2">Đáp ứng yêu cầu đồ án</p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <span className="text-[#10b981]">✓</span>
                <span className="text-slate-300">≥ 6 thực thể (có 14)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#10b981]">✓</span>
                <span className="text-slate-300">Có mối quan hệ cha-con (Supertype)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#10b981]">✓</span>
                <span className="text-slate-300">Weak entity (Feedbacks)</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#10b981]">✓</span>
                <span className="text-slate-300">Many-to-many với bảng trung gian</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-[#10b981]">✓</span>
                <span className="text-slate-300">Total/Partial participation rõ ràng</span>
              </div>
            </div>
          </div>

          <div className="glass-card p-4 fade-up stagger-5">
            <p className="text-xs font-bold text-[#67e8f9] mb-2">Cardinality EERD</p>
            <table className="w-full text-[10px]">
              <thead>
                <tr>
                  <th className="text-left text-slate-500 pb-1">Quan hệ</th>
                  <th className="text-right text-slate-500 pb-1">Loại</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                {[
                  ["Users-WS", "M:N"],
                  ["Roles-Perms", "M:N"],
                  ["WS-Projects", "1:N"],
                  ["Project-Tasks", "1:N"],
                  ["Status-Project", "1:N"],
                  ["Status-Task", "1:N"],
                ].map(([rel, card]) => (
                  <tr key={rel} className="border-t border-[rgba(108,99,255,0.08)]">
                    <td className="py-1.5 text-slate-400">{rel}</td>
                    <td className="py-1.5 text-right font-bold" style={{
                      color: card === "M:N" ? "#fbbf24" : "#67e8f9"
                    }}>{card}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

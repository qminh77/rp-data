// Slide 18 — Kết luận & Q&A
export default function Slide18() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 relative overflow-hidden"
      >

      {/* Decorative background elements */}
      <div className="absolute top-0 w-full h-1"  />
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #334155, transparent)" }} />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, #334155, transparent)" }} />

      <div className="text-center fade-up stagger-1 z-10 w-full max-w-4xl flex flex-col items-center">
        <h2 className="text-4xl font-black text-white mb-2">
          KẾT LUẬN & <span className="gradient-text">HƯỚNG PHÁT TRIỂN</span>
        </h2>
        <div className="accent-line w-32 my-6" />
      </div>

      <div className="grid grid-cols-2 gap-8 w-full max-w-4xl z-10 mb-10">
        {/* Kết luận */}
        <div className="glass-card p-6 fade-up stagger-2" style={{ borderTop: "4px solid #10b981" }}>
          <div className="flex justify-center mb-4">
            <span className="text-4xl">🎯</span>
          </div>
          <h3 className="text-lg font-bold text-center text-[#6ee7b7] mb-4 uppercase tracking-wider">Đạt được</h3>
          <ul className="space-y-3">
            {[
              "Thiết kế CSDL hoàn chỉnh với 14 thực thể",
              "Sơ đồ EERD rõ ràng (có Supertype & Weak Entity)",
              "Lược đồ quan hệ chuẩn hóa mức cao (≥ 3NF)",
              "Xây dựng thành công cơ chế phân quyền RBAC đa không gian (Multi-workspace)",
              "Tối ưu bằng Index và Trigger",
            ].map(k => (
              <li key={k} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-[#10b981] flex-shrink-0 mt-0.5">✓</span>
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hướng phát triển */}
        <div className="glass-card p-6 fade-up stagger-3" style={{ borderTop: "4px solid #f59e0b" }}>
          <div className="flex justify-center mb-4">
            <span className="text-4xl">🚀</span>
          </div>
          <h3 className="text-lg font-bold text-center text-[#fcd34d] mb-4 uppercase tracking-wider">Tương lai</h3>
          <ul className="space-y-3">
            {[
              "Phát triển RESTful API / GraphQL kết nối Backend",
              "Xây dựng Web UI (React/Next.js) & Mobile App",
              "Mở rộng phân quyền (thuộc tính Level Row-based Security)",
              "Tích hợp hệ thống Thông báo (Notifications/Cron Jobs)",
              "Tối ưu thiết kế cho Sharding/Replication khi Scale",
            ].map(k => (
              <li key={k} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-[#f59e0b] flex-shrink-0 mt-0.5">→</span>
                <span>{k}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Q&A Section */}
      <div className="text-center z-10 fade-up stagger-4 glass-card px-16 py-6 border border-[rgba(108,99,255,0.3)]">
        <h3 className="text-3xl font-black mb-2 flex items-center justify-center gap-3">
          <span className="text-white">Q&A</span>
        </h3>
        <p className="text-sm text-slate-400">Cảm ơn Thầy và các bạn đã chú ý lắng nghe!</p>
        <p className="text-[10px] text-slate-500 mt-4 block">Nhấn mũi tên '→' để xem Slide Phụ Lục (Backup)</p>
      </div>

    </div>
  );
}

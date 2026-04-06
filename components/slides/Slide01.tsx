// Slide 01 — Trang bìa + thông tin nhóm
export default function Slide01() {
  const members = [
    { stt: 1, name: "Nguyễn Quốc Minh",       mssv: "2403700068", role: "Trưởng nhóm" },
    { stt: 2, name: "Phan Hữu Bình Nguyên",    mssv: "2403700069", role: "Thành viên" },
    { stt: 3, name: "Nguyễn Lê Quỳnh Như",     mssv: "2403700070", role: "Thành viên" },
    { stt: 4, name: "Trần Nhật Khôi",          mssv: "2403700071", role: "Thành viên" },
    { stt: 5, name: "Nguyễn Ngọc Trúc Đào",    mssv: "2403700072", role: "Thành viên" },
    { stt: 6, name: "Nguyễn Thành Công",       mssv: "2403700073", role: "Thành viên" },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-center overflow-hidden rounded-xl bg-[#09090b] text-white">
      {/* Sleek dark mode minimal radial glow */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 bg-[radial-gradient(circle,_#334155,_transparent)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 bg-[radial-gradient(circle,_#1e293b,_transparent)] pointer-events-none" />

      <div className="flex w-full h-full z-10">
        {/* Left: Title */}
        <div className="flex-[1.5] flex flex-col justify-center px-12 py-10">
          <div className="fade-up stagger-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-5 border border-zinc-800 bg-zinc-900/50">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-semibold text-zinc-400 tracking-widest uppercase">
                Introduction to Database
              </span>
            </div>
          </div>

          <h1 className="fade-up stagger-2 text-4xl xl:text-5xl font-black leading-tight mb-2 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-100 to-zinc-500">
              THIẾT KẾ & CÀI ĐẶT
            </span>
          </h1>
          <h1 className="fade-up stagger-2 text-4xl xl:text-5xl font-black leading-tight mb-4 tracking-tight">
            <span>CSDL QUẢN LÝ DỰ ÁN</span>
          </h1>
          <p className="fade-up stagger-3 text-sm xl:text-base text-zinc-400 mb-1 font-mono uppercase tracking-wider">
            CRM / HRM Database Design & Implementation
          </p>

          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-transparent my-6 fade-up stagger-3" />

          <div className="fade-up stagger-4 space-y-2 text-sm text-zinc-400 mt-2">
            <p className="flex items-center gap-2"><span className="w-24 text-zinc-500">Môn học:</span> <span className="text-zinc-300 font-medium">Introduction to Database</span></p>
            <p className="flex items-center gap-2"><span className="w-24 text-zinc-500">Giảng viên:</span> <span className="text-zinc-200 font-bold">Vũ Thị Mỹ Hằng</span></p>
            <p className="flex items-center gap-2"><span className="w-24 text-zinc-500">Ngày báo cáo:</span> <span className="text-zinc-300 font-medium">02/04/2026</span></p>
          </div>
        </div>

        {/* Right: Team */}
        <div className="flex-1 flex flex-col justify-center pr-12 py-10">
          <div className="fade-up stagger-3 p-6 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-sm shadow-2xl">
            <h3 className="text-sm font-bold text-zinc-300 mb-4 uppercase tracking-wider flex items-center gap-2">
              <span className="inline-block w-1.5 h-4 bg-blue-500 rounded-sm" />
              Danh sách nhóm
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="text-left text-[10px] uppercase tracking-wider text-zinc-500 pb-2 w-10">STT</th>
                  <th className="text-left text-[10px] uppercase tracking-wider text-zinc-500 pb-2">Họ và Tên</th>
                  <th className="text-left text-[10px] uppercase tracking-wider text-zinc-500 pb-2">Vai trò</th>
                </tr>
              </thead>
              <tbody>
                {members.map((m, i) => (
                  <tr key={m.stt} className="border-b border-zinc-800/50 last:border-0 hover:bg-zinc-800/30 transition-colors">
                    <td className="py-2.5 text-zinc-500 text-xs font-mono">{m.stt}</td>
                    <td className="py-2.5">
                      <p className="text-zinc-200 font-bold text-xs">{m.name}</p>
                      {/* <p className="text-zinc-500 text-[9px] font-mono mt-0.5">{m.mssv}</p> */}
                    </td>
                    <td className="py-2.5">
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        i === 0
                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          : "bg-zinc-800 text-zinc-400 border border-zinc-700"}`}>
                        {m.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-[10px] text-zinc-600 mt-6 font-mono fade-up stagger-5 tracking-widest uppercase">
            [ Mũi tên Phải / Space để tiếp tục ]
          </p>
        </div>
      </div>
    </div>
  );
}

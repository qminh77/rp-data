"use client";
import React, { useState, useEffect, useCallback } from "react";
import Slide01 from "@/components/slides/Slide01";
import Slide02 from "@/components/slides/Slide02";
import Slide03 from "@/components/slides/Slide03";
import Slide04 from "@/components/slides/Slide04";
import Slide05 from "@/components/slides/Slide05";
import Slide06 from "@/components/slides/Slide06";
import Slide07 from "@/components/slides/Slide07";
import Slide08 from "@/components/slides/Slide08";
import Slide09 from "@/components/slides/Slide09";
import Slide10 from "@/components/slides/Slide10";
import Slide11 from "@/components/slides/Slide11";
import Slide12 from "@/components/slides/Slide12";
import Slide13 from "@/components/slides/Slide13";
import Slide14 from "@/components/slides/Slide14";
import Slide15 from "@/components/slides/Slide15";
import Slide16 from "@/components/slides/Slide16";
import Slide17 from "@/components/slides/Slide17";
import Slide18 from "@/components/slides/Slide18";
import SlideBackup01 from "@/components/slides/SlideBackup01";
import SlideBackup02 from "@/components/slides/SlideBackup02";

import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";

export default function Presentation() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const slides = [
    { component: <Slide01 />, presenter: "Nguyễn Lê Quỳnh Như", title: "Trang bìa" },
    { component: <Slide02 />, presenter: "Nguyễn Lê Quỳnh Như", title: "Nội dung & Mục tiêu" },
    { component: <Slide03 />, presenter: "Nguyễn Lê Quỳnh Như", title: "Bối cảnh & Vấn đề" },
    { component: <Slide04 />, presenter: "Nguyễn Ngọc Trúc Đào", title: "Phạm vi đồ án" },
    { component: <Slide05 />, presenter: "Phan Hữu Bình Nguyên", title: "Tổng quan hệ thống" },
    { component: <Slide06 />, presenter: "Phan Hữu Bình Nguyên", title: "Đặc tả Yêu cầu" },
    { component: <Slide07 />, presenter: "Nguyễn Thành Công", title: "Tổng quan 14 thực thể" },
    { component: <Slide08 />, presenter: "Nguyễn Quốc Minh", title: "Cơ chế phân quyền" },
    { component: <Slide09 />, presenter: "Nguyễn Quốc Minh", title: "Sơ đồ ERD tổng thể" },
    { component: <Slide10 />, presenter: "Nguyễn Quốc Minh", title: "Quan hệ trọng tâm" },
    { component: <Slide11 />, presenter: "Nguyễn Quốc Minh", title: "Điểm nổi bật ERD" },
    { component: <Slide12 />, presenter: "Trần Nhật Khôi", title: "Chuyển Relational Schema" },
    { component: <Slide13 />, presenter: "Trần Nhật Khôi", title: "Lược đồ cốt lõi" },
    { component: <Slide14 />, presenter: "Trần Nhật Khôi", title: "Ràng buộc toàn vẹn" },
    { component: <Slide15 />, presenter: "Trần Nhật Khôi", title: "Trigger & Logic" },
    { component: <Slide16 />, presenter: "Nguyễn Quốc Minh", title: "Thiết kế vật lý" },
    { component: <Slide17 />, presenter: "Nguyễn Quốc Minh", title: "Index tối ưu" },
    { component: <Slide18 />, presenter: "Nguyễn Quốc Minh", title: "Kết luận & Q&A" },
    { component: <SlideBackup01 />, presenter: "Any", title: "Backup 01: 14 Bảng" },
    { component: <SlideBackup02 />, presenter: "Any", title: "Backup 02: Query Mẫu" },
  ];

  const presenters = [
    { name: "Nguyễn Lê Quỳnh Như", color: "#60a5fa" }, // Blue
    { name: "Nguyễn Ngọc Trúc Đào", color: "#34d399" },  // Emerald
    { name: "Phan Hữu Bình Nguyên", color: "#f472b6" }, // Pink
    { name: "Nguyễn Thành Công", color: "#fbbf24" },    // Amber
    { name: "Nguyễn Quốc Minh", color: "#c084fc" },     // Purple
    { name: "Trần Nhật Khôi", color: "#2dd4bf" },       // Teal
    { name: "Any", color: "#94a3b8" },                  // Gray
  ];

  const handleNext = useCallback(() => {
    if (currentSlide < slides.length - 1) setCurrentSlide(s => s + 1);
  }, [currentSlide, slides.length]);

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) setCurrentSlide(s => s - 1);
  }, [currentSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle grid view
      if (e.key === "g" || e.key === "G") {
        setShowGrid(p => !p);
        return;
      }
      if (showGrid && e.key === "Escape") {
        setShowGrid(false);
        return;
      }

      // Normal navigation
      if (!showGrid) {
        if (e.key === "ArrowRight" || e.key === "Space" || e.key === " ") {
          e.preventDefault();
          handleNext();
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrev();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, showGrid]);

  if (!isMounted) return null;

  const currentPresenterColor = presenters.find(p => p.name === slides[currentSlide].presenter)?.color || "#fff";

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#000000] text-slate-200">
      
      {/* Thumbnail Grid View (Overlay) */}
      {showGrid && (
        <div className="fixed inset-0 z-50 bg-[#09090b]/95 backdrop-blur-md overflow-y-auto p-10 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-500">
              Tổng quan Slides
            </h2>
            <button onClick={() => setShowGrid(false)} className="p-2 rounded-full hover:bg-slate-800 transition-colors">
              <X size={24} />
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-6">
            {slides.map((s, i) => (
              <div key={i} 
                onClick={() => { setCurrentSlide(i); setShowGrid(false); }}
                className={`relative cursor-pointer aspect-video rounded-lg overflow-hidden border-2 transition-all hover:scale-105 shadow-xl ${
                  currentSlide === i ? "border-blue-500 shadow-blue-500/20" : "border-slate-800 hover:border-slate-600"
                }`}>
                {/* Micro preview disabled here for performance, just show title */}
                <div className="absolute inset-0 bg-[#0a0a0a] flex flex-col p-4 items-center justify-center text-center">
                  <span className="text-3xl font-black text-slate-800 mb-2">{i + 1}</span>
                  <p className="text-xs font-bold text-slate-300">{s.title}</p>
                  <p className="text-[9px] mt-2 font-mono" style={{ color: presenters.find(p => p.name === s.presenter)?.color }}>
                    {s.presenter}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Header / Presenter Bar */}
      <div className="h-10 shrink-0 flex items-center justify-between px-6 bg-[#09090b] border-b border-zinc-900 shadow-md z-10">
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#64748b]">Thuyết trình viên:</span>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: currentPresenterColor }} />
            <span className="text-xs font-bold" style={{ color: currentPresenterColor }}>
              {slides[currentSlide].presenter}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4 text-xs font-mono text-[#64748b]">
          <span className="hidden sm:inline">Phím: ← → | G (Grid)</span>
          <div className="flex items-center gap-2">
             <button onClick={() => setShowGrid(true)} className="hover:text-white transition-colors p-1" title="Hiển thị lưới (G)">
               <LayoutGrid size={14} />
             </button>
             <span className="bg-[#1e293b] px-2 py-0.5 rounded-full text-white font-bold tracking-widest">
                {String(currentSlide + 1).padStart(2, '0')} / {slides.length}
             </span>
          </div>
        </div>
      </div>

      {/* Slide Content Area */}
      <div className="flex-1 w-full bg-[#030712] relative overflow-hidden flex items-center justify-center">
        {/* Aspect Ratio Container (16:9 standard for presentations) */}
        <div className="w-full h-full max-w-[1280px] max-h-[720px] shadow-2xl bg-[#000000] rounded-lg overflow-hidden transform scale-95 sm:scale-100 transition-all border border-zinc-900/50 relative slide-container">
           {slides[currentSlide].component}
        </div>
      </div>

      {/* Navigation Controls (Visible on hover/bottom) */}
      <div className="absolute bottom-4 right-6 flex items-center gap-2 z-20 opacity-30 hover:opacity-100 transition-opacity">
         <button onClick={handlePrev} disabled={currentSlide === 0}
            className="p-2 rounded-full bg-slate-800 text-white disabled:opacity-50 hover:bg-slate-700">
            <ChevronLeft size={20} />
         </button>
         <button onClick={handleNext} disabled={currentSlide === slides.length - 1}
            className="p-2 rounded-full bg-slate-800 text-white disabled:opacity-50 hover:bg-slate-700">
            <ChevronRight size={20} />
         </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1 bg-zinc-900 w-full shrink-0">
        <div 
          className="h-full transition-all duration-500 ease-out"
          style={{ 
             width: `${((currentSlide + 1) / slides.length) * 100}%`,
             backgroundColor: currentPresenterColor,
             boxShadow: `0 0 10px ${currentPresenterColor}88`
          }}
        />
      </div>
    </div>
  );
}

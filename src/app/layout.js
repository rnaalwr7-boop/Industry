"use client";

import Navbar from "@/components/Navbar"; 
import Footer from "@/components/Footer"; 
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <body 
        className="min-h-screen bg-[#f0f7ff] dark:bg-[#020617] text-slate-900 dark:text-slate-100 transition-colors duration-500 antialiased flex flex-col selection:bg-blue-500 selection:text-white"
      >
        
        {/* 1. الهيدر (Navbar) */}
        <Navbar />

        {/* 2. طبقة الخلفية التفاعلية (الدراسات الاجتماعية والتعدين) */}
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden">
          
          {/* التدرج الأزرق الاحترافي */}
          <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-[#f8fbff] to-blue-100 dark:from-[#020617] dark:via-[#0f172a] dark:to-[#1e1b4b]"></div>

          {/* توزيع مكثف ومنظم للأيقونات في كل أنحاء الصفحة */}
          <div className="absolute inset-0 overflow-hidden">
            
            {/* الصف العلوي (Top Row) */}
            <span className="absolute top-[10%] right-[5%] text-6xl opacity-[0.1] animate-pulse">🌍</span>
            <span className="absolute top-[8%] right-[45%] text-5xl opacity-[0.07]">🧭</span>
            <span className="absolute top-[10%] left-[5%] text-6xl opacity-[0.1] animate-bounce">🗺️</span>
            
            {/* الصف العلوي المتوسط (Upper Middle) */}
            <span className="absolute top-[25%] right-[20%] text-4xl opacity-[0.05] animate-pulse">☀️</span>
            <span className="absolute top-[28%] left-[20%] text-5xl opacity-[0.06]">⛰️</span>

            {/* منطقة المنتصف (Center Area) */}
            <span className="absolute top-[50%] right-[10%] text-7xl opacity-[0.08] animate-bounce">🏭</span>
            <span className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 text-[15rem] opacity-[0.02]">🗺️</span>
            <span className="absolute top-[50%] left-[10%] text-7xl opacity-[0.08] animate-pulse">⚡</span>

            {/* الصف السفلي المتوسط (Lower Middle) */}
            <span className="absolute bottom-[30%] right-[25%] text-5xl opacity-[0.06]">🏗️</span>
            <span className="absolute bottom-[28%] left-[30%] text-4xl opacity-[0.05] animate-bounce">🌴</span>

            {/* الصف السفلي (Bottom Row) */}
            <span className="absolute bottom-[10%] right-[8%] text-6xl opacity-[0.1]">💎</span>
            <span className="absolute bottom-[12%] right-[48%] text-5xl opacity-[0.07] animate-pulse">⛏️</span>
            <span className="absolute bottom-[10%] left-[8%] text-6xl opacity-[0.1] animate-bounce">🌍</span>

          </div>

          {/* توهج لوني لزيادة العمق (Glow Effects) */}
          <div className="absolute top-[-5%] right-[-5%] w-200 h-200 bg-blue-400/15 blur-[130px] rounded-full"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-180 h-180 bg-cyan-300/15 blur-[110px] rounded-full"></div>

          {/* ملمس ناعم للخلفية */}
          <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </div>

        {/* 3. محتوى الصفحة الرئيسي */}
        <main className="grow relative z-10 pt-28 pb-16">
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-1000 ease-out px-4 max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* 4. الفوتر */}
        <Footer />

        <style jsx global>{`
          ::-webkit-scrollbar { width: 8px; }
          ::-webkit-scrollbar-track { background: #f0f7ff; }
          ::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 10px; }
          ::-webkit-scrollbar-thumb:hover { background: #2563eb; }
        `}</style>

      </body>
    </html>
  );
}
"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#fcfdff]"
      style={{ direction: "rtl" }}
    >
      {/* خلفية زخرفية هادئة */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-5%] top-[-5%] h-[600px] w-[600px] rounded-full bg-cyan-100/40 blur-[130px]"></div>
        <div className="absolute bottom-[-5%] left-[-5%] h-[600px] w-[600px] rounded-full bg-blue-100/50 blur-[130px]"></div>
      </div>

      {/* الهيدر - تعديل ترتيب الأيقونات */}
      <nav className="w-full px-6 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 flex-nowrap">
          
          {/* اليمين: اسم المنصة */}
          <div className="group flex items-center gap-3 rounded-2xl border border-blue-50 bg-white/50 p-2 pl-5 shadow-sm backdrop-blur-md transition-all hover:bg-white/80">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#0891b2] text-xl shadow-md">
              🗺️
            </span>
            <span className="bg-gradient-to-l from-[#1e3a8a] via-[#0891b2] to-[#1e3a8a] bg-[length:200%_auto] bg-clip-text text-sm font-black tracking-tight text-transparent animate-gradient-x md:text-lg">
              منصة خريطة الكنوز التعليمية
            </span>
          </div>

          {/* اليسار: رحلة استكشافية (الأيقونة يمين والكلام شمال) */}
          <div className="group flex items-center gap-3 rounded-2xl border border-cyan-50 bg-white/50 p-2 pl-5 shadow-sm backdrop-blur-md transition-all hover:bg-white/80">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#0891b2] to-[#1e3a8a] text-xl shadow-md">
              ✨
            </span>
            <span className="bg-gradient-to-r from-[#0891b2] via-[#1e3a8a] to-[#0891b2] bg-[length:200%_auto] bg-clip-text text-sm font-black tracking-tight text-transparent animate-gradient-x md:text-lg">
              رحلة استكشافية تفاعلية
            </span>
          </div>

        </div>
      </nav>

      {/* المحتوى الرئيسي - توازن العنوان مع الصورة */}
      <section className="mx-auto grid min-h-[75vh] w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-20 pt-5 md:px-10 lg:grid-cols-2">
        
        {/* قسم النصوص - تقليل حجم العنوان للموازنة */}
        <div className="order-2 space-y-10 text-right lg:order-1">
          <div className="space-y-6">
            <h1 className="text-4xl font-black leading-[1.3] tracking-tighter text-[#1e3a8a] md:text-5xl lg:text-6xl">
              التعدين والصناعة <br/>
              <span className="text-[#0891b2]">في وطننا العربي</span>
            </h1>

            <p className="max-w-xl text-lg font-bold leading-relaxed text-slate-500 md:text-xl opacity-90 pr-6 border-r-8 border-cyan-500/20">
              انطلق في مغامرة تعليمية فريدة لاستكشاف باطن الأرض العربية وتحويل المواد الخام إلى نهضة صناعية كبرى.
            </p>
          </div>

          {/* الأزرار */}
          <div className="flex flex-col gap-6 pt-2 sm:flex-row">
            <Link
              href="/lessons"
              className="relative inline-flex h-16 items-center justify-center gap-4 overflow-hidden rounded-2xl bg-[#0891b2] px-12 text-xl font-black text-white shadow-2xl transition-all hover:-translate-y-1.5 active:scale-95"
            >
              ابدأ الدرس الآن 🚀
            </Link>

            <Link
              href="/lessons/mining-industry/quiz"
              className="inline-flex h-16 items-center justify-center gap-4 rounded-2xl border-2 border-blue-100 bg-white px-12 text-xl font-black text-[#1e3a8a] shadow-lg transition-all hover:-translate-y-1.5 hover:bg-blue-50 active:scale-95"
            >
              اختبر ذكاءك 🎮
            </Link>
          </div>

          {/* كروت الميزات */}
          <div className="grid grid-cols-1 gap-5 pt-8 sm:grid-cols-3">
            {[
              { icon: "🪨", label: "ثروات معدنية" },
              { icon: "🏭", label: "قلاع صناعية" },
              { icon: "🌍", label: "تنمية مستدامة" }
            ].map((card, i) => (
              <div key={i} className="flex flex-col items-center justify-center rounded-3xl border border-blue-50 bg-white/60 p-6 shadow-sm transition-all hover:shadow-md hover:border-cyan-100">
                <span className="text-4xl mb-2">{card.icon}</span>
                <span className="font-black text-[#1e3a8a] text-sm">{card.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* قسم الصورة - الحجم الكبير */}
        <div className="order-1 flex justify-center lg:order-2 lg:justify-end">
          <div className="relative w-full max-w-xl">
            <div className="absolute inset-0 -z-10 rotate-3 scale-105 rounded-[4.5rem] bg-gradient-to-tr from-cyan-100 to-blue-100 blur-xl"></div>

            <div className="group relative aspect-square overflow-hidden rounded-[4rem] border-[12px] border-white bg-white shadow-[0_32px_64px_-12px_rgba(0,0,0,0.15)] transition-all duration-700 hover:scale-[1.01]">
              <img
                src="https://i.pinimg.com/736x/cb/bf/ba/cbbfba0c8f9c1f59e3f945ee33bf2264.jpg"
                alt="التعدين والصناعة"
                className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      <style jsx global>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 5s ease infinite;
        }
      `}</style>
    </main>
  );
}
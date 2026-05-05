"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center bg-[#fcfdff]" style={{ direction: 'rtl' }}>
      
      {/* 1. الهيدر: اسم المنصة */}
      <nav className="w-full py-6 px-10 flex justify-start">
        <div className="flex items-center gap-3 px-6 py-2 bg-white shadow-sm border border-blue-50 rounded-2xl">
          <span className="text-2xl">🗺️</span>
          <span className="font-black text-[#1e3a8a] text-lg">منصة خريطة الكنوز التعليمية</span>
        </div>
      </nav>

      <div className="relative z-10 w-full grow flex items-start pt-10">
        <section className="w-full max-w-7xl mx-auto px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            
            {/* الجهة اليمنى: المحتوى النصي والأزرار */}
            <div className="text-right space-y-8 mt-2 animate-in fade-in slide-in-from-right-10 duration-1000">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-[1.1] tracking-tight">
                  التعدين والصناعة <br/>
                  <span className="text-[#0891b2]">في وطننا العربي</span>
                </h1>
                <p className="text-xl text-slate-600 font-bold max-w-xl leading-relaxed pr-4 border-r-4 border-cyan-500">
                  استكشف ثروات أرضنا العربية، وتعلم أسرار الصناعة من خلال رحلة تعليمية تفاعلية مصممة خصيصاً لك.
                </p>
              </div>

              {/* الأزرار التفاعلية */}
              <div className="flex flex-wrap gap-4 pt-4">
                
                {/* تم تعديل الرابط هنا ليربط بصفحة تقسيم الدروس (Mining Industry) */}
                <Link href="/lessons/" 
                  className="bg-[#0891b2] hover:bg-[#0e7490] text-white px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-lg hover:-translate-y-1 flex items-center gap-3">
                  ابدأ الدرس 🚀
                </Link>
                
                {/* زر الاختبارات والأنشطة */}
                <Link href="/quiz" 
                  className="bg-white border-4 border-blue-50 text-[#1e3a8a] px-10 py-5 rounded-2xl font-black text-xl transition-all shadow-md hover:bg-blue-50 hover:-translate-y-1 text-center">
                  اختبر معلوماتك 🎮
                </Link>
              </div>

              {/* مميزات المنصة (النقاط التفاعلية) */}
              <div className="flex gap-10 pt-8 border-t border-blue-100 max-w-md">
                <div>
                  <p className="text-2xl font-black text-[#1e3a8a]">01</p>
                  <p className="text-sm font-bold text-slate-400">محتوى معتمد</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-[#1e3a8a]">02</p>
                  <p className="text-sm font-bold text-slate-400">أنشطة تفاعلية</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-[#1e3a8a]">03</p>
                  <p className="text-sm font-bold text-slate-400">تقييم فوري</p>
                </div>
              </div>
            </div>

            {/* الجهة اليسرى: الصورة التوضيحية */}
            <div className="relative flex justify-center lg:justify-end animate-in fade-in slide-in-from-left-10 duration-1000 delay-200">
              <div className="absolute inset-0 bg-blue-600/5 rounded-[4rem] rotate-6 scale-105 -z-10"></div>
              <div className="relative w-full max-w-md aspect-square rounded-[3.5rem] overflow-hidden shadow-2xl border-12 border-white group">
                <img 
                  src="https://i.pinimg.com/736x/cb/bf/ba/cbbfba0c8f9c1f59e3f945ee33bf2264.jpg" 
                  alt="التعدين والصناعة" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}
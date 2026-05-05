"use client";
import Link from "next/link";

// الصورة الأصلية لمشروع التعدين والصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80";
const VIDEO_URL = "https://www.youtube.com/embed/ysz5S6PUM-U";

export default function DevelopmentPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold">
            🚀 الجزء السابع: رؤية التنمية
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-[#1e3a8a]">
            جهود التنمية العربية
          </h1>
        </div>

        {/* --- القسم الموزون: خط كبير ومقاسات منضبطة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto"> 
          
          {/* مربع الكلام - تم تقليل النص لضمان كبر الخط */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-blue-50">
            <h2 className="text-2xl font-black text-[#1e40af] mb-6 flex items-center gap-3">
              <span className="bg-blue-100 p-2 rounded-lg">🏗️</span>
              أهم جهود الدولة
            </h2>

            <ul className="space-y-5">
              {[
                { text: "الاهتمام بالبحث العلمي والتعليم الفني.", icon: "🎓" },
                { text: "تحديث البنية التحتية والمدن الصناعية.", icon: "🛣️" },
                { text: "الاعتماد على مصادر الطاقة النظيفة.", icon: "⚡" },
                { text: "استخدام التكنولوجيا والذكاء الاصطناعي.", icon: "🤖" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4 bg-blue-50/50 p-4 rounded-2xl border border-blue-100">
                  <span className="text-2xl">{item.icon}</span>
                  {/* الخط هنا كبير (text-lg) وواضح جداً كما في الأجزاء السابقة */}
                  <p className="text-slate-800 text-lg font-bold">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة - مقاسها متوازن مع المربع تماماً */}
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white h-105">
            <img 
              src={IMAGE_URL} 
              alt="جهود التنمية" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-blue-900/80 p-4 text-white text-center font-bold">
               رؤية عربية نحو مستقبل صناعي مستدام
            </div>
          </div>
        </div>

        {/* --- نشاط الخريطة الذهنية --- */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-700 p-8 rounded-[2.5rem] shadow-xl text-white max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-6">
             <div className="text-5xl">🧠</div>
             <div>
                <h3 className="text-2xl font-black mb-2">نشاط: صمم خريطتك الذهنية</h3>
                <p className="text-blue-100 font-medium text-lg">
                  اربط بين "التكنولوجيا" و"التنمية المستدامة" في التعدين العربي.
                </p>
             </div>
          </div>
        </div>

        {/* --- الفيديو التعليمي --- */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white p-4 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
            <div className="relative aspect-video rounded-4*1 overflow-hidden">
              <iframe
                src={VIDEO_URL}
                title="فيديو تعليمي"
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex justify-between items-center max-w-5xl mx-auto pt-6">
          <Link href="/lessons/mining-industry/challenges" className="px-10 py-4 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all">
             ← السابق
          </Link>
          <Link href="/lessons/mining-industry/green-industry" className="px-10 py-4 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl transition-all">
            التالي: الصناعة الخضراء ←
          </Link>
        </div>
      </div>
    </section>
  );
}
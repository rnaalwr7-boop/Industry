"use client";
import Link from "next/link";

// الصورة الأصلية لمشروع التعدين والصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80";
// تم تحديث الرابط ليعمل مباشرة داخل الصفحة
const VIDEO_URL = "https://www.youtube.com/embed/64hM_fL_w0Y";

export default function DevelopmentPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-md font-bold">
            🚀 الجزء السابع: رؤية التنمية
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            جهود التنمية العربية
          </h1>
        </div>

        {/* --- القسم الموزون: خط كبير ومقاسات منضبطة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto"> 
          
          {/* مربع الكلام - خط كبير وواضح */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-blue-50">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-lg">🏗️</span>
              أهم جهود الدولة
            </h2>

            <ul className="space-y-6">
              {[
                { text: "الاهتمام بالبحث العلمي والتعليم الفني.", icon: "🎓" },
                { text: "تحديث البنية التحتية والمدن الصناعية.", icon: "🛣️" },
                { text: "الاعتماد على مصادر الطاقة النظيفة.", icon: "⚡" },
                { text: "استخدام التكنولوجيا والذكاء الاصطناعي.", icon: "🤖" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-5 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 transition-transform hover:scale-[1.03]">
                  <span className="text-3xl">{item.icon}</span>
                  <p className="text-slate-800 text-xl font-black leading-snug">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة - مقاس متوازن */}
          <div className="relative overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white h-[500px]">
            <img 
              src={IMAGE_URL} 
              alt="جهود التنمية" 
              className="w-full h-full object-cover" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-blue-900/90 p-6 text-white text-center text-lg font-black">
               رؤية عربية نحو مستقبل صناعي مستدام
            </div>
          </div>
        </div>

        {/* --- نشاط الخريطة الذهنية --- */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-700 p-10 rounded-[2.5rem] shadow-xl text-white max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-8">
             <div className="text-6xl animate-bounce">🧠</div>
             <div>
                <h3 className="text-3xl font-black mb-3">نشاط: صمم خريطتك الذهنية</h3>
                <p className="text-blue-50 font-bold text-xl leading-relaxed">
                  اربط بين "التكنولوجيا" و"التنمية المستدامة" في التعدين العربي.
                </p>
             </div>
          </div>
        </div>

        {/* --- الفيديو التعليمي --- */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
            <h2 className="text-3xl font-black text-[#1e3a8a] mb-6 text-center">🎬 عرض توضيحي للجهود التنموية</h2>
            <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-4 border-slate-50 bg-slate-100">
              <iframe
                src={VIDEO_URL}
                title="فيديو تعليمي عن جهود التنمية"
                className="absolute inset-0 w-full h-full"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex flex-col md:flex-row justify-between items-center max-w-5xl mx-auto gap-6 pt-10">
          <Link href="/lessons/mining-industry/challenges" 
            className="w-full md:w-auto px-12 py-5 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-sm">
              ← السابق
          </Link>
          <Link href="/lessons/mining-industry/green-industry" 
            className="w-full md:w-auto px-12 py-5 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: الصناعة الخضراء ←
          </Link>
        </div>
      </div>
    </section>
  );
}
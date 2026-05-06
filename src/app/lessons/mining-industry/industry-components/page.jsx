"use client";
import Link from "next/link";

// روابط صور وفيديوهات دقيقة وعالية الجودة عن مقومات الصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80"; 
// الرابط المحدث بصيغة Embed ليعمل مباشرة
const VIDEO_URL = "https://www.youtube.com/embed/R_s8KeJobb4?si=HCtWBqd3CjzVP_tZ"; 

const components = [
  { name: "المواد الخام", icon: "🌾" },
  { name: "مصادر الطاقة", icon: "⚡" },
  { name: "شبكات النقل", icon: "🚛" },
  { name: "رأس المال", icon: "💰" },
  { name: "الأسواق", icon: "🏪" },
  { name: "الأيدي العاملة", icon: "👷" },
];

export default function IndustryComponentsPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-md font-bold animate-pulse">
            🧩 الجزء الرابع: أساسيات الإنتاج
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            مقومات الصناعة في الوطن العربي
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto font-bold">
            لكي تنجح الصناعة، نحتاج إلى "وصفة" متكاملة من العناصر الطبيعية والبشرية التي تضمن استمرار الإنتاج.
          </p>
        </div>

        {/* --- القسم الأول: شبكة المقومات (Grid) --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-blue-50">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-2 rounded-lg">🛠️</span>
              المقومات الأساسية
            </h2>
            
            <div className="grid grid-cols-2 gap-4">
              {components.map((item) => (
                <div key={item.name} className="group bg-linear-to-br from-white to-blue-50 p-6 rounded-3xl border border-blue-100 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="text-4xl mb-3 group-hover:scale-125 transition-transform">{item.icon}</div>
                  <h3 className="font-black text-[#1e3a8a] text-lg md:text-xl">{item.name}</h3>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl h-full">
            <img 
              src={IMAGE_URL} 
              alt="تكنولوجيا الصناعة" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
              <p className="text-white text-lg font-bold leading-relaxed">
                تكامل المقومات البشرية والطبيعية هو سر ريادة الوطن العربي في العديد من الصناعات.
              </p>
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: شرح مبسط --- */}
        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 relative">💡 شرح مبسط للمفاهيم</h2>
          <div className="grid md:grid-cols-3 gap-6 text-slate-700 leading-relaxed font-bold relative">
             <div className="p-6 bg-slate-50 rounded-2xl text-lg">
                <span className="text-blue-600 font-black block mb-2 text-xl">المدخلات:</span>
                المواد الخام (زراعية، حيوانية، معدنية) ومصادر الطاقة لتشغيل المصانع.
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl text-lg">
                <span className="text-blue-600 font-black block mb-2 text-xl">الوسائل:</span>
                رأس المال لشراء الآلات، والأيدي العاملة الماهرة، وشبكات النقل المتطورة.
             </div>
             <div className="p-6 bg-slate-50 rounded-2xl text-lg">
                <span className="text-blue-600 font-black block mb-2 text-xl">المخرجات:</span>
                الأسواق الواسعة التي تستوعب المنتجات وتدعم الاقتصاد الوطني.
             </div>
          </div>
        </div>

        {/* --- القسم الثالث: الفيديو التعليمي --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-8 text-center flex items-center justify-center gap-4">
            <span className="text-red-600 animate-pulse">🎬</span>
            شاهد وتعلم: كيف تقوم الصناعة؟
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-200">
            <iframe
              src={VIDEO_URL}
              title="مقومات الصناعة"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link 
            href="/lessons/mining-industry/industry-types" 
            className="w-full md:w-auto px-10 py-5 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-lg"
          >
            ← السابق: أنواع الصناعة
          </Link>
          <Link 
            href="/lessons/mining-industry/importance" 
            className="w-full md:w-auto px-12 py-5 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center text-lg"
          >
            التالي: أهمية الصناعة ←
          </Link>
        </div>
      </div>
    </section>
  );
}
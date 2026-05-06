"use client";
import Link from "next/link";

// الصورة الأصلية المطلوبة
const IMAGE_URL = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80";

// تم تحديث الرابط هنا بصيغة الـ Embed ليعمل مباشرة
const VIDEO_URL = "https://www.youtube.com/embed/64hM_fL_w0Y";

export default function ChallengesPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-red-100 text-red-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            ⚠️ الجزء السادس: التحديات الحالية
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            مشكلات التعدين والصناعة
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto font-bold leading-relaxed">
            رغم الإمكانيات الكبيرة، يواجه قطاع الصناعة والتعدين في وطننا العربي عدة معوقات نعمل على تجاوزها.
          </p>
        </div>

        {/* --- القسم الأول: المحتوى والصورة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-start"> 
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-red-50 flex flex-col">
            <h2 className="text-3xl font-black text-[#1e40af] mb-6 flex items-center gap-3">
              <span className="bg-red-100 p-3 rounded-lg">🚧</span>
              أهم التحديات والمشكلات
            </h2>

            <p className="text-red-600 text-xl font-black mb-8 border-r-4 border-red-500 pr-4">
              تواجه الصناعة العربية عدة عقبات فنية واقتصادية، منها:
            </p>

            <ul className="space-y-6">
              {[
                { text: "استيراد الآلات والمعدات الثقيلة من الخارج.", icon: "🚢" },
                { text: "بعد مناطق الإنتاج عن مراكز الاستهلاك الرئيسية.", icon: "📍" },
                { text: "الاعتماد الكبير على الصناعات الاستخراجية.", icon: "⛏️" },
                { text: "احتمال نفاد مصادر الطاقة غير المتجددة.", icon: "⏳" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4 bg-red-50/30 p-5 rounded-2xl border border-red-100 transition-transform hover:scale-[1.03]">
                  <span className="text-3xl">{item.icon}</span>
                  <p className="text-slate-800 text-xl font-black">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white">
            <img 
              src={IMAGE_URL} 
              alt="مشكلات التعدين والصناعة" 
              className="w-full h-auto max-h-80 md:max-h-120 object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/80 to-transparent p-6 text-white text-lg font-black text-center">
               📸 العمل على حل مشكلات الإنتاج
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: نشاط حل المشكلات --- */}
        <div className="bg-linear-to-br from-blue-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-blue-100">
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-6 flex items-center gap-3">
            <span className="bg-blue-100 p-3 rounded-lg">🧠</span>
            نشاط: كن أنت صانع القرار
          </h2>
          <p className="text-slate-700 leading-relaxed text-2xl font-black italic mb-6">
            "اختر مشكلة واحدة من المشكلات السابقة، واقترح حلاً مبتكراً لها بأسلوبك الخاص لمساعدة اقتصاد وطنك."
          </p>
          <div className="p-5 bg-white/60 rounded-2xl border border-blue-200 text-lg text-blue-900 font-bold flex items-center gap-3">
             <span className="text-2xl">💡</span> تذكر: الابتكار في الحلول هو جزء من مهارات المصمم التعليمي الناجح!
          </div>
        </div>

        {/* --- القسم الثالث: الفيديو التعليمي --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-bounce text-red-600">🎬</span>
            فيديو توضيحي: تحديات التعدين
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-100">
            <iframe
              src={VIDEO_URL}
              title="فيديو عن مشكلات التعدين والصناعة"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry/importance" 
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-sm">
              ← السابق: أهمية الصناعة
          </Link>
          <Link href="/lessons/mining-industry/development" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: جهود التنمية ←
          </Link>
        </div>
      </div>
    </section>
  );
}
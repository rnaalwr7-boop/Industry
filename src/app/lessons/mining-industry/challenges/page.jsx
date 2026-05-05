"use client";
import Link from "next/link";

// الصورة الأصلية المطلوبة من قبلكِ
const IMAGE_URL = "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80";

const VIDEO_URL = "https://www.youtube.com/embed/ysz5S6PUM-U";

export default function ChallengesPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-red-100 text-red-700 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
            ⚠️ الجزء السادس: التحديات الحالية
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#1e3a8a] leading-tight">
            مشكلات التعدين والصناعة
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
            رغم الإمكانيات الكبيرة، يواجه قطاع الصناعة والتعدين في وطننا العربي عدة معوقات نعمل على تجاوزها.
          </p>
        </div>

        {/* --- القسم الأول: المحتوى والصورة المقصوصة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-start"> 
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-red-50 flex flex-col">
            <h2 className="text-2xl font-black text-[#1e40af] mb-4 flex items-center gap-3">
              <span className="bg-red-100 p-2 rounded-lg">🚧</span>
              أهم التحديات والمشكلات
            </h2>

            {/* العبارة التوضيحية قبل النقاط */}
            <p className="text-red-600 font-black mb-6 border-r-4 border-red-500 pr-3">
              تواجه الصناعة العربية عدة عقبات فنية واقتصادية، منها:
            </p>

            <ul className="space-y-4">
              {[
                { text: "استيراد الآلات والمعدات الثقيلة من الخارج.", icon: "🚢" },
                { text: "بعد مناطق الإنتاج عن مراكز الاستهلاك الرئيسية.", icon: "📍" },
                { text: "الاعتماد الكبير على الصناعات الاستخراجية.", icon: "⛏️" },
                { text: "احتمال نفاد مصادر الطاقة غير المتجددة.", icon: "⏳" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-3 bg-red-50/30 p-4 rounded-xl border border-red-100 transition-transform hover:scale-[1.02]">
                  <span className="text-xl">{item.icon}</span>
                  <p className="text-slate-800 font-bold">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة - تم تصغير الطول (max-h) لتكون قصيرة وأنيقة بجانب المربع */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white">
            <img 
              src={IMAGE_URL} 
              alt="مشكلات التعدين والصناعة" 
              className="w-full h-auto max-h-72 md:max-h-100 object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/80 to-transparent p-4 text-white text-xs font-bold text-center">
               📸 العمل على حل مشكلات الإنتاج
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: نشاط حل المشكلات --- */}
        <div className="bg-linear-to-br from-blue-50 to-white p-8 rounded-[2.5rem] shadow-lg border border-blue-100">
          <h2 className="text-2xl font-black text-[#1e3a8a] mb-4 flex items-center gap-3">
            <span className="bg-blue-100 p-2 rounded-lg">🧠</span>
            نشاط: كن أنت صانع القرار
          </h2>
          <p className="text-slate-700 leading-relaxed font-bold italic mb-4">
            "اختر مشكلة واحدة من المشكلات السابقة، واقترح حلاً مبتكراً لها بأسلوبك الخاص لمساعدة اقتصاد وطنك."
          </p>
          <div className="p-4 bg-white/60 rounded-xl border border-blue-200 text-sm text-blue-900 font-medium flex items-center gap-2">
             <span>💡</span> تذكر: الابتكار في الحلول هو جزء من مهارات المصمم التعليمي الناجح!
          </div>
        </div>

        {/* --- القسم الثالث: الفيديو التعليمي --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 text-center flex items-center justify-center gap-4">
            <span className="animate-bounce text-red-600">🎬</span>
            فيديو توضيحي: تحديات التعدين
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50">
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
            className="w-full md:w-auto px-10 py-5 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center">
             ← السابق: أهمية الصناعة
          </Link>
          <Link href="/lessons/mining-industry/development" 
            className="w-full md:w-auto px-12 py-5 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center">
            التالي: جهود التنمية ←
          </Link>
        </div>
      </div>
    </section>
  );
}
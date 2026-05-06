"use client";
import Link from "next/link";

// روابط صور وفيديوهات دقيقة وعالية الجودة عن الصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80"; 
const VIDEO_URL = "https://www.youtube.com/embed/R_s8KeJobb4?si=HCtWBqd3CjzVP_tZ"; 

export default function IndustryTypesPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-purple-100 text-purple-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            🏭 الجزء الثالث: قاطرة التنمية
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            أنواع الصناعة في وطننا العربي
          </h1>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-bold leading-relaxed">
            تتنوع الصناعات في بلادنا لتشمل استخراج المواد الخام من الأرض وتحويلها إلى منتجات متطورة تخدم حياتنا.
          </p>
        </div>

        {/* --- القسم الأول: الأنواع (تصميم الكارت الكبير والصورة) --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-purple-100 p-3 rounded-lg">⚙️</span>
              أولاً: تقسيم الصناعة
            </h2>
            <p className="text-slate-700 text-xl leading-relaxed mb-8 font-black">
              يصنف خبراء الجغرافيا الصناعة في الوطن العربي إلى قسمين رئيسيين:
            </p>
            <ul className="space-y-6">
              {[
                { title: "صناعات استخراجية", desc: "وهي استخراج المعادن ومصادر الطاقة من باطن الأرض مثل استخراج البترول والذهب." },
                { title: "صناعات تحويلية", desc: "وهي تحويل المواد الخام إلى منتجات مفيدة مثل صناعة الحديد، الأسمنت، والأغذية." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4 bg-purple-50/50 p-5 rounded-2xl border border-purple-100 transition-transform hover:scale-[1.02]">
                  <span className="text-3xl text-purple-500 mt-1">✦</span>
                  <p className="text-slate-800 text-xl leading-snug">
                    <strong className="text-purple-900 text-2xl block mb-1">{item.title}</strong> 
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white h-full">
            <img 
              src={IMAGE_URL} 
              alt="المصانع والإنتاج" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/90 to-transparent p-6 text-white text-center">
               <p className="font-black text-lg">📸 لقطة لخط إنتاج في أحد المصانع التحويلية الحديثة</p>
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: المقارنة والنشاط --- */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-lg border border-slate-200 overflow-hidden">
            <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-lg">📊</span>
              أمثلة الصناعات
            </h2>
            <div className="grid grid-cols-2 gap-6">
                {[
                  { name: "تكرير البترول", type: "صناعة استخراجية", bg: "bg-blue-50", border: "border-blue-100", text: "text-blue-900" },
                  { name: "الحديد والصلب", type: "صناعة تحويلية", bg: "bg-purple-50", border: "border-purple-100", text: "text-purple-900" },
                  { name: "استخراج الذهب", type: "صناعة استخراجية", bg: "bg-blue-50", border: "border-blue-100", text: "text-blue-900" },
                  { name: "الأغذية المحفوظة", type: "صناعة تحويلية", bg: "bg-purple-50", border: "border-purple-100", text: "text-purple-900" }
                ].map((item, idx) => (
                  <div key={idx} className={`${item.bg} p-6 rounded-2xl border ${item.border} text-center shadow-sm`}>
                      <p className={`font-black text-xl ${item.text}`}>{item.name}</p>
                      <p className={`text-md font-bold mt-2 opacity-70`}>{item.type}</p>
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-linear-to-br from-amber-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-amber-100">
            <h2 className="text-3xl font-black text-amber-700 mb-6 flex items-center gap-3">
              <span className="bg-amber-100 p-3 rounded-lg">💡</span>
              فكر وشارك
            </h2>
            <p className="text-slate-800 leading-relaxed font-black text-xl mb-6">
              هل تعلم أن الصناعات الاستخراجية تمثل النسبة الأكبر من الإنتاج في وطننا العربي؟ 
            </p>
            <div className="p-6 bg-white/80 rounded-2xl border-2 border-dashed border-amber-300">
               <h4 className="font-black text-amber-800 text-xl mb-3">📝 نشاط عملي:</h4>
               <p className="text-lg text-slate-700 font-bold leading-relaxed">
                اكتب قائمة بـ 3 منتجات في منزلك واذكر المادة الخام التي صنعت منها، وحدد هل هي نتاج صناعة تحويلية أم لا؟
               </p>
            </div>
          </div>
        </div>

        {/* --- قسم الفيديو (Video Section) --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-bounce text-red-600">🎬</span>
            فيديو توضيحي: أنواع الصناعة
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-200">
            <iframe
              src={VIDEO_URL}
              title="فيديو تعليمي عن الصناعة"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل (Navigation) --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry/minerals" 
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-md">
              ← العودة لدرس المعادن
          </Link>
          <Link href="/lessons/mining-industry/industry-components" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#60a5fa] text-white font-black hover:bg-[#3b82f6] shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: مقومات الصناعة ←
          </Link>
        </div>
      </div>
    </section>
  );
}
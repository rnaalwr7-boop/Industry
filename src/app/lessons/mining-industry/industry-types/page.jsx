"use client";
import Link from "next/link";

// روابط صور وفيديوهات دقيقة وعالية الجودة عن الصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80"; // صورة مصنع وخط إنتاج حقيقي
const VIDEO_URL = "https://www.youtube.com/embed/SOfv6uFkXm4"; // فيديو تعليمي عن أنواع الصناعة (استخراجية وتحويلية)

export default function IndustryTypesPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
            🏭 الجزء الثالث: قاطرة التنمية
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#1e3a8a] leading-tight">
            أنواع الصناعة في وطننا العربي
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
            تتنوع الصناعات في بلادنا لتشمل استخراج المواد الخام من الأرض وتحويلها إلى منتجات متطورة تخدم حياتنا.
          </p>
        </div>

        {/* --- القسم الأول: الأنواع (تصميم الكارت الكبير والصورة) --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-2xl font-black text-[#1e40af] mb-6 flex items-center gap-3">
              <span className="bg-purple-100 p-2 rounded-lg">⚙️</span>
              أولاً: تقسيم الصناعة
            </h2>
            <p className="text-slate-700 leading-relaxed mb-6 font-bold">
              يصنف خبراء الجغرافيا الصناعة في الوطن العربي إلى قسمين رئيسيين:
            </p>
            <ul className="space-y-4">
              {[
                { title: "صناعات استخراجية", desc: "وهي استخراج المعادن ومصادر الطاقة من باطن الأرض مثل استخراج البترول والذهب." },
                { title: "صناعات تحويلية", desc: "وهي تحويل المواد الخام إلى منتجات مفيدة مثل صناعة الحديد، الأسمنت، والأغذية." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 bg-purple-50/50 p-3 rounded-xl border border-purple-100">
                  <span className="text-purple-500 mt-1">✦</span>
                  <p className="text-slate-800"><strong className="text-purple-900">{item.title}:</strong> {item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية - تعبر عن بيئة صناعية حقيقية */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img src={IMAGE_URL} alt="المصانع والإنتاج" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/80 to-transparent p-6 text-white">
               <p className="font-bold">📸 لقطة لخط إنتاج في أحد المصانع التحويلية الحديثة</p>
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: المقارنة والنشاط --- */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border border-slate-200 overflow-hidden">
            <h2 className="text-2xl font-black text-[#1e3a8a] mb-6 flex items-center gap-3">
              <span className="bg-blue-100 p-2 rounded-lg">📊</span>
              أمثلة الصناعات
            </h2>
            <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                    <p className="font-black text-blue-900">تكرير البترول</p>
                    <p className="text-xs text-blue-600 font-bold mt-1">صناعة استخراجية</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-center">
                    <p className="font-black text-purple-900">الحديد والصلب</p>
                    <p className="text-xs text-purple-600 font-bold mt-1">صناعة تحويلية</p>
                </div>
                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 text-center">
                    <p className="font-black text-blue-900">استخراج الذهب</p>
                    <p className="text-xs text-blue-600 font-bold mt-1">صناعة استخراجية</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-2xl border border-purple-100 text-center">
                    <p className="font-black text-purple-900">الأغذية المحفوظة</p>
                    <p className="text-xs text-purple-600 font-bold mt-1">صناعة تحويلية</p>
                </div>
            </div>
          </div>

          <div className="bg-linear-to-br from-amber-50 to-white p-8 rounded-[2.5rem] shadow-lg border border-amber-100">
            <h2 className="text-2xl font-black text-amber-700 mb-4 flex items-center gap-3">
              <span className="bg-amber-100 p-2 rounded-lg">💡</span>
              فكر وشارك
            </h2>
            <p className="text-slate-700 leading-relaxed font-medium">
              هل تعلم أن الصناعات الاستخراجية تمثل النسبة الأكبر من الإنتاج في وطننا العربي؟ 
              <br/>
              <span className="text-sm mt-2 block italic text-slate-500">ابحث عن اسم مصنع في دولتك وحدد نوعه (استخراجي أم تحويلي).</span>
            </p>
            <div className="mt-6 p-4 bg-white/60 rounded-2xl border border-amber-200">
               <h4 className="font-black text-amber-800 text-sm mb-1">📝 نشاط عملي:</h4>
               <p className="text-sm text-slate-600">اكتب قائمة بـ 3 منتجات في منزلك واذكر المادة الخام التي صنعت منها.</p>
            </div>
          </div>
        </div>

        {/* --- قسم الفيديو (Video Section) - تم تعديل الرابط ليعمل مباشرة --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 text-center flex items-center justify-center gap-4">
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
            className="w-full md:w-auto px-10 py-5 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center">
             ← العودة لدرس المعادن
          </Link>
          <Link href="/lessons/mining-industry/industry-components" 
            className="w-full md:w-auto px-12 py-5 rounded-full bg-[#60a5fa] text-white font-black hover:bg-[#3b82f6] shadow-xl hover:-translate-y-1 transition-all text-center">
            التالي: مقومات الصناعة ←
          </Link>
        </div>
      </div>
    </section>
  );
}
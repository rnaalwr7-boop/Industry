"use client";
import Link from "next/link";

// صورة احترافية ومباشرة تعبر عن التنمية والصناعة
const IMAGE_URL = "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80"; 
// تم تحديث الرابط هنا ليعمل مباشرة داخل الصفحة
const VIDEO_URL = "https://www.youtube.com/embed/Juzb8uRfesA?si=2b_hyU4W-ySfzhAo"; 

export default function ImportancePage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-blue-100 text-blue-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            📈 الجزء الخامس: المحرك الاقتصادي
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            أهمية الصناعة في الوطن العربي
          </h1>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-bold leading-relaxed">
            تعد الصناعة من أهم الأنشطة الاقتصادية لأنها تفتح آفاقاً جديدة للتنمية وتوفر احتياجات السكان.
          </p>
        </div>

        {/* --- القسم الأول: المحتوى والصورة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-lg">⭐</span>
              لماذا الصناعة مهمة؟
            </h2>
            <ul className="space-y-6">
              {[
                { text: "تسهم الصناعة بثلث (33%) الدخل القومي العربي.", icon: "💰" },
                { text: "توفر فرص عمل للشباب وتقضي على البطالة.", icon: "👷" },
                { text: "يعمل بها نحو 22% من حجم القوة العاملة.", icon: "📊" },
                { text: "تساعد على استغلال الموارد الطبيعية بدلاً من تصديرها خاماً.", icon: "💎" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 transition-transform hover:scale-[1.03]">
                  <span className="text-4xl">{item.icon}</span>
                  <p className="text-slate-800 text-xl font-black leading-snug">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white">
            <img 
              src={IMAGE_URL} 
              alt="الإنتاج الصناعي الحديث" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/80 to-transparent p-8 text-white text-lg font-black text-center">
               📸 الصناعة هي قاطرة التقدم في وطننا العربي
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: نشاط التفكير --- */}
        <div className="bg-linear-to-br from-amber-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-amber-100">
          <h2 className="text-3xl font-black text-amber-700 mb-6 flex items-center gap-3">
            <span className="bg-amber-100 p-3 rounded-lg">💡</span>
            نشاط التفكير الإبداعي
          </h2>
          <p className="text-slate-700 leading-relaxed text-2xl font-black italic mb-6">
            "اكتب في كراستك: كيف تساعد الصناعة في تحسين حياة الإنسان؟ اذكر مثالين من الأشياء التي تستخدمها في منزلك."
          </p>
          <div className="p-5 bg-white/60 rounded-2xl border border-amber-200 text-lg text-amber-900 font-bold flex items-center gap-3">
             <span className="text-2xl">✨</span> تلميح: فكر في الأجهزة الكهربائية، الملابس، أو حتى الأدوات المدرسية!
          </div>
        </div>

        {/* --- القسم الثالث: الفيديو التعليمي --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-bounce text-red-600">🎬</span>
            فيديو توضيحي: أثر الصناعة
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50">
            <iframe
              src={VIDEO_URL}
              title="فيديو أهمية الصناعة"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry/industry-components" 
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-sm">
              ← السابق: مقومات الصناعة
          </Link>
          <Link href="/lessons/mining-industry/challenges" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: مشكلات الصناعة ←
          </Link>
        </div>
      </div>
    </section>
  );
}
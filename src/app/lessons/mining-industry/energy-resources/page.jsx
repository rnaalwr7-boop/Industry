"use client";
import Link from "next/link";

const IMAGE_URL = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80";
const VIDEO_URL = "https://www.youtube.com/embed/ysz5S6PUM-U";

export default function EnergyResourcesPage() {
  return (
    // نستخدم min-h-screen لضمان اتساق الصفحة مع الفوتر الهيدر
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-yellow-100 text-yellow-700 px-4 py-1 rounded-full text-sm font-bold animate-pulse">
            ⚡ الجزء الأول: رحلة الطاقة
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-[#1e3a8a] leading-tight">
            مصادر الطاقة في وطننا العربي
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto font-medium">
            استكشف الكنوز التي تمد مصانعنا وحياتنا بالقوة، من باطن الأرض وحتى أشعة الشمس الذهبية.
          </p>
        </div>

        {/* --- القسم الأول: غير المتجددة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-2xl font-black text-[#1e40af] mb-6 flex items-center gap-3">
              <span className="bg-blue-100 p-2 rounded-lg">🛢️</span>
              أولاً: مصادر الطاقة غير المتجددة
            </h2>
            <p className="text-slate-700 leading-relaxed mb-6 font-bold">
              هي كنوز توجد بكميات محددة وقد تنفد مع الوقت، لكن وطننا العربي يمتلك منها نصيب الأسد عالمياً.
            </p>
            <ul className="space-y-4">
              {[
                { title: "البترول", desc: "ينتج الوطن العربي أكثر من ربع الإنتاج العالمي." },
                { title: "السعودية", desc: "تتصدر المركز الأول عربياً في إنتاج البترول." },
                { title: "الغاز الطبيعي", desc: "نسهم بنحو 17% من الإنتاج العالمي." },
                { title: "قطر", desc: "المرتبة الأولى عربياً في إنتاج الغاز الطبيعي." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                  <span className="text-blue-500 mt-1">✦</span>
                  <p className="text-slate-800"><strong className="text-blue-900">{item.title}:</strong> {item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية بتصميم مودرن */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl">
            <img src={IMAGE_URL} alt="الطاقة" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/70 to-transparent p-6 text-white text-sm">
               📸 صورة توضيحية لعمليات استخراج الطاقة
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: المتجددة وأهمية الطاقة --- */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-linear-to-br from-green-50 to-white p-8 rounded-[2.5rem] shadow-lg border border-green-100">
            <h2 className="text-2xl font-black text-green-700 mb-6 flex items-center gap-3">
              <span className="bg-green-100 p-2 rounded-lg">☀️</span>
              ثانياً: مصادر الطاقة المتجددة
            </h2>
            <p className="text-slate-700 mb-6">طاقة نظيفة، لا تنفد، وتحافظ على بيئة وطننا العربي جميلة.</p>
            <div className="flex flex-wrap gap-3">
              {["الكهرومائية 💧", "الرياح 🌪️", "الشمسية ☀️", "الهيدروجين الأخضر 🌿"].map((tech) => (
                <span key={tech} className="bg-white px-4 py-2 rounded-full border border-green-200 text-green-800 font-bold text-sm shadow-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-linear-to-br from-amber-50 to-white p-8 rounded-[2.5rem] shadow-lg border border-amber-100">
            <h2 className="text-2xl font-black text-amber-700 mb-4 flex items-center gap-3">
              <span className="bg-amber-100 p-2 rounded-lg">⚙️</span>
              لماذا الطاقة مهمة؟
            </h2>
            <p className="text-slate-700 leading-relaxed font-medium">
              بدون طاقة، تتوقف المصانع! فهي المحرك الأساسي للآلات، واستخراج المعادن، ونقل منتجاتنا لكل مكان في العالم.
            </p>
            <div className="mt-6 p-4 bg-white/60 rounded-2xl border border-amber-200">
               <h4 className="font-black text-amber-800 text-sm mb-1">📝 نشاط التحدي:</h4>
               <p className="text-sm text-slate-600 italic">اكتب في كراستك مثالين لكل نوع من أنواع الطاقة التي تعلمتها اليوم.</p>
            </div>
          </div>
        </div>

        {/* --- قسم الفيديو (Video Section) --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-3xl font-black text-[#1e3a8a] mb-8 text-center flex items-center justify-center gap-4">
            <span className="animate-pulse text-red-600">🎬</span>
            شاهد وتعلم
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50">
            <iframe
              src={VIDEO_URL}
              title="فيديو تعليمي"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل (Navigation) --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry" 
            className="w-full md:w-auto px-10 py-5 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center">
             ← العودة للدرس الرئيسي
          </Link>
          <Link href="/lessons/mining-industry/minerals" 
            className="w-full md:w-auto px-12 py-5 rounded-full bg-[#60a5fa] text-white font-black hover:bg-[#3b82f6] shadow-xl hover:-translate-y-1 transition-all text-center">
            التالي: المعادن والمواد الخام ←
          </Link>
        </div>
      </div>
    </section>
  );
}
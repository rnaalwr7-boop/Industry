"use client";
import Link from "next/link";

const IMAGE_URL = "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80";
// تم تحديث الرابط هنا فقط
const VIDEO_URL = "https://www.youtube.com/embed/ABKvm2qaTKc?si=2sr1zoLmyt1HmKBc";

export default function EnergyResourcesPage() {
  return (
    // نستخدم min-h-screen لضمان اتساق الصفحة مع الفوتر الهيدر
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة (Header) --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-yellow-100 text-yellow-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            ⚡ الجزء الأول: رحلة الطاقة
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            مصادر الطاقة في وطننا العربي
          </h1>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-bold leading-relaxed">
            استكشف الكنوز التي تمد مصانعنا وحياتنا بالقوة، من باطن الأرض وحتى أشعة الشمس الذهبية.
          </p>
        </div>

        {/* --- القسم الأول: غير المتجددة --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-blue-50 flex flex-col justify-center">
            <h2 className="text-3xl font-black text-[#1e40af] mb-8 flex items-center gap-3">
              <span className="bg-blue-100 p-3 rounded-lg">🛢️</span>
              أولاً: مصادر الطاقة غير المتجددة
            </h2>
            <p className="text-slate-700 text-xl leading-relaxed mb-8 font-black">
              هي كنوز توجد بكميات محددة وقد تنفد مع الوقت، لكن وطننا العربي يمتلك منها نصيب الأسد عالمياً.
            </p>
            <ul className="space-y-6">
              {[
                { title: "البترول", desc: "ينتج الوطن العربي أكثر من ربع الإنتاج العالمي." },
                { title: "السعودية", desc: "تتصدر المركز الأول عربياً في إنتاج البترول." },
                { title: "الغاز الطبيعي", desc: "نسهم بنحو 17% من الإنتاج العالمي." },
                { title: "قطر", desc: "المرتبة الأولى عربياً في إنتاج الغاز الطبيعي." }
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-4 bg-blue-50/50 p-5 rounded-2xl border border-blue-100 transition-transform hover:scale-[1.02]">
                  <span className="text-3xl text-blue-500 mt-1">✦</span>
                  <p className="text-slate-800 text-xl leading-snug">
                    <strong className="text-blue-900 text-2xl block mb-1">{item.title}:</strong> {item.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة التوضيحية بتصميم مودرن */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white h-full flex">
            <img 
              src={IMAGE_URL} 
              alt="الطاقة" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-black/90 to-transparent p-8 text-white text-center">
               <p className="font-black text-xl">📸 صورة توضيحية لعمليات استخراج الطاقة</p>
            </div>
          </div>
        </div>

        {/* --- القسم الثاني: المتجددة وأهمية الطاقة --- */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-linear-to-br from-green-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-green-100">
            <h2 className="text-3xl font-black text-green-700 mb-8 flex items-center gap-3">
              <span className="bg-green-100 p-3 rounded-lg">☀️</span>
              ثانياً: مصادر الطاقة المتجددة
            </h2>
            <p className="text-slate-700 text-xl font-bold mb-8 italic">طاقة نظيفة، لا تنفد، وتحافظ على بيئة وطننا العربي جميلة.</p>
            <div className="flex flex-wrap gap-4">
              {["الكهرومائية 💧", "الرياح 🌪️", "الشمسية ☀️", "الهيدروجين الأخضر 🌿"].map((tech) => (
                <span key={tech} className="bg-white px-6 py-3 rounded-full border-2 border-green-200 text-green-800 font-black text-lg shadow-sm">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-linear-to-br from-amber-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-amber-100">
            <h2 className="text-3xl font-black text-amber-700 mb-6 flex items-center gap-3">
              <span className="bg-amber-100 p-3 rounded-lg">⚙️</span>
              لماذا الطاقة مهمة؟
            </h2>
            <p className="text-slate-700 text-xl leading-relaxed font-black mb-8">
              بدون طاقة، تتوقف المصانع! فهي المحرك الأساسي للآلات، واستخراج المعادن، ونقل منتجاتنا لكل مكان في العالم.
            </p>
            <div className="p-6 bg-white/80 rounded-3xl border-2 border-dashed border-amber-300">
               <h4 className="font-black text-amber-800 text-xl mb-3">📝 نشاط التحدي:</h4>
               <p className="text-lg text-slate-600 font-bold leading-relaxed">
                اكتب في كراستك مثالين لكل نوع من أنواع الطاقة التي تعلمتها اليوم وناقشها مع زملائك.
               </p>
            </div>
          </div>
        </div>

        {/* --- قسم الفيديو (Video Section) --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-blue-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-pulse text-red-600 text-5xl">🎬</span>
            شاهد وتعلم
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-100">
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
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-blue-200 text-blue-700 font-black hover:bg-blue-50 transition-all text-center text-xl shadow-md">
              ← العودة للدرس الرئيسي
          </Link>
          <Link href="/lessons/mining-industry/minerals" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#60a5fa] text-white font-black hover:bg-[#3b82f6] shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            التالي: المعادن والمواد الخام ←
          </Link>
        </div>
      </div>
    </section>
  );
}
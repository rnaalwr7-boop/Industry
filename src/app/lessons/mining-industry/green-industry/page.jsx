"use client";
import Link from "next/link";

// الصورة الأصلية التي اخترتها
const IMAGE_URL = "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80";

// تم تحديث الرابط هنا ليعمل مباشرة داخل الصفحة
const VIDEO_URL = "https://www.youtube.com/embed/siIhiZ2ZSx4";

export default function GreenIndustryPage() {
  return (
    <section className="min-h-screen bg-[#f8fbff] py-12 px-4 md:px-10" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto space-y-10">
        
        {/* --- رأس الصفحة --- */}
        <div className="text-center space-y-4 mb-16">
          <span className="bg-emerald-100 text-emerald-700 px-6 py-2 rounded-full text-md font-bold animate-pulse">
            ♻️ الجزء الثامن: مستقبل مستدام
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight">
            الصناعة الخضراء
          </h1>
          <p className="text-2xl text-slate-600 max-w-4xl mx-auto font-bold leading-relaxed">
            نحو عالم أنظف.. الصناعة الخضراء هي الحل الأمثل لحماية كوكبنا وتحقيق التنمية المستدامة.
          </p>
        </div>

        {/* --- القسم الأول: توازن الصورة والمربع (Balanced Grid) --- */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch"> 
          
          {/* مربع الكلام - تم تكبير الخط هنا */}
          <div className="bg-white/80 backdrop-blur-md p-10 rounded-[2.5rem] shadow-xl border border-emerald-50 flex flex-col h-full">
            <h2 className="text-3xl font-black text-emerald-700 mb-8 flex items-center gap-3">
              <span className="bg-emerald-100 p-3 rounded-lg">🌱</span>
              ما المقصود بالصناعة الخضراء؟
            </h2>

            {/* العبارة التمهيدية */}
            <p className="text-emerald-800 text-xl font-black mb-8 border-r-4 border-emerald-500 pr-4 leading-relaxed">
              هي الصناعة التي تعتمد على الاستثمار الأمثل للموارد المتجددة للحد من التأثير السلبي على الصحة والبيئة.
            </p>

            <ul className="space-y-6 grow">
              {[
                { text: "تعتمد بشكل كلي على الموارد المتجددة.", icon: "☀️" },
                { text: "تساعد بفعالية على تقليل المخلفات الصناعية.", icon: "♻️" },
                { text: "تشجع ثقافة إعادة التدوير والاستخدام.", icon: "🔄" },
                { text: "تحافظ على التوازن البيئي وصحة الإنسان.", icon: "🏥" },
                { text: "نماذج عربية رائدة: مصر، الإمارات، السعودية، قطر.", icon: "🌍" }
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-4 bg-emerald-50/50 p-5 rounded-2xl border border-emerald-100 transition-transform hover:scale-[1.03]">
                  <span className="text-3xl">{item.icon}</span>
                  <p className="text-slate-800 text-xl font-black leading-snug">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* الصورة الموزونة */}
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-white h-full flex">
            <img 
              src={IMAGE_URL} 
              alt="الصناعة الخضراء" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute bottom-0 right-0 left-0 bg-linear-to-t from-emerald-900/90 to-transparent p-6 text-white text-lg font-black text-center">
               📸 التنمية المستدامة في وطننا العربي
            </div>
          </div>
        </div>

        {/* --- النشاط الختامي --- */}
        <div className="bg-linear-to-br from-emerald-50 to-white p-10 rounded-[2.5rem] shadow-lg border border-emerald-100">
          <h2 className="text-3xl font-black text-emerald-700 mb-6 flex items-center gap-3">
            <span className="bg-emerald-100 p-3 rounded-lg">✍️</span>
            نشاط ختامي: فكّر ودوّن
          </h2>
          <p className="text-slate-700 leading-relaxed text-2xl font-black italic mb-6">
            "اكتب ثلاث طرق مبتكرة يمكن من خلالها للمصانع تقليل تأثيرها السلبي على البيئة المحيطة بها."
          </p>
          <div className="p-5 bg-white/60 rounded-2xl border border-emerald-200 text-lg text-emerald-900 font-bold flex items-center gap-3">
             <span className="text-2xl">💡</span> تلميح: فكر في الطاقة الشمسية، ترشيد المياه، أو الفلاتر الحديثة!
          </div>
        </div>

        {/* --- الفيديو التعليمي --- */}
        <div className="bg-white p-6 md:p-10 rounded-[3rem] shadow-2xl border border-emerald-50 overflow-hidden">
          <h2 className="text-4xl font-black text-[#1e3a8a] mb-10 text-center flex items-center justify-center gap-4">
            <span className="animate-bounce text-emerald-600">🎬</span>
            فيديو توضيحي: الصناعة المستدامة
          </h2>
          <div className="relative aspect-video rounded-3xl overflow-hidden shadow-inner border-8 border-slate-50 bg-slate-100">
            <iframe
              src={VIDEO_URL}
              title="فيديو عن الصناعة الخضراء"
              className="absolute inset-0 w-full h-full"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* --- أزرار التنقل --- */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-10">
          <Link href="/lessons/mining-industry/development" 
            className="w-full md:w-auto px-12 py-6 rounded-full border-2 border-emerald-200 text-emerald-700 font-black hover:bg-emerald-50 transition-all text-center text-xl shadow-sm">
              ← السابق: جهود التنمية
          </Link>
          <Link href="/lessons/mining-industry/quiz" 
            className="w-full md:w-auto px-14 py-6 rounded-full bg-[#1e3a8a] text-white font-black hover:bg-blue-800 shadow-xl hover:-translate-y-1 transition-all text-center text-xl">
            اختبار الدرس النهائي 🏆
          </Link>
        </div>
      </div>
    </section>
  );
}
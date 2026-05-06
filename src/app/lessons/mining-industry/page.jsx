"use client";
import Link from "next/link";

const HERO_IMAGE = "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80";

const lessonParts = [
  {
    title: "مصادر الطاقة",
    text: "اكتشف القوى المحركة للوطن العربي من بترول وغاز طبيعي وطاقة نظيفة.",
    href: "/lessons/mining-industry/energy-resources",
    icon: "⚡",
    color: "bg-amber-50 text-amber-600 border-amber-100",
  },
  {
    title: "المعادن والمواد الخام",
    text: "رحلة في باطن الأرض العربية للتعرف على كنوز الذهب، الفوسفات، والحديد.",
    href: "/lessons/mining-industry/minerals",
    icon: "⛏️",
    color: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    title: "أنواع الصناعة",
    text: "تعلم الفرق بين استخراج المواد الخام وتحويلها إلى منتجات نستخدمها يومياً.",
    href: "/lessons/mining-industry/industry-types",
    icon: "🏭",
    color: "bg-purple-50 text-purple-600 border-purple-100",
  },
  {
    title: "مقومات الصناعة",
    text: "ماذا نحتاج لبناء مصنع؟ تعرف على دور رأس المال والأسواق.",
    href: "/lessons/mining-industry/industry-components",
    icon: "🧩",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    title: "أهمية الصناعة",
    text: "لماذا نهتم بالصناعة؟ دورها الكبير في توفير فرص العمل للشباب.",
    href: "/lessons/mining-industry/importance",
    icon: "📈",
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    title: "المستقبل الأخضر",
    text: "مستقبل الصناعة الصديقة للبيئة وكيف نحمي كوكبنا أثناء الإنتاج.",
    href: "/lessons/mining-industry/green-industry",
    icon: "♻️",
    color: "bg-green-50 text-green-600 border-green-100",
  },
];

export default function MiningIndustryLessonPage() {
  return (
    <main className="min-h-screen bg-[#fcfdff] pb-20 px-4 md:px-10" style={{ direction: 'rtl' }}>
      
      {/* --- الهيدر (Header) --- */}
      <header className="max-w-6xl mx-auto pt-16 pb-12 text-center">
        <span className="bg-blue-600 text-white px-6 py-2 rounded-full text-md font-bold mb-6 inline-block shadow-lg">
          📘 الوحدة الثانية: الموارد الطبيعية
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] leading-tight mb-6">
          التعدين والصناعة <br />
          <span className="text-[#0891b2]">في وطننا العربي</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl mx-auto font-bold leading-relaxed">
          اكتشف ثروات أرضنا العربية في رحلة تعليمية تفاعلية ممتعة.
        </p>
      </header>

      <div className="max-w-6xl mx-auto">
        
        {/* --- قسم التمهيد (Hero Section) --- */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-20 bg-white p-8 rounded-[3rem] border border-blue-50 shadow-sm">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-black text-[#1e3a8a]">
               لماذا يُعد التعدين <br/> عصب الاقتصاد العربي؟
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed font-black">
              يمثل التعدين والصناعة العمود الفقري لاقتصادنا، حيث نستغل الموارد الطبيعية لتوفير ملايين فرص العمل وتحقيق النهضة.
            </p>
            <div className="flex flex-wrap gap-3">
               {["ثروات هائلة 🔥", "معادن استراتيجية 💎", "نمو اقتصادي 💰"].map((tag) => (
                 <span key={tag} className="bg-blue-50 text-blue-800 px-5 py-2 rounded-xl text-lg font-black border border-blue-100">
                   {tag}
                 </span>
               ))}
            </div>
          </div>
          
          <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
            <img 
              src={HERO_IMAGE} 
              alt="التعدين" 
              className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-105" 
            />
          </div>
        </section>

        {/* --- خريطة الرحلة (Learning Path) --- */}
        <div className="mb-12 text-right border-r-8 border-[#0891b2] pr-6">
          <h2 className="text-4xl font-black text-[#1e3a8a]">خريطة الرحلة 🧭</h2>
          <p className="text-slate-500 text-xl font-bold">اختر المحطة التي تريد استكشافها الآن</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {lessonParts.map((part, index) => (
            <Link href={part.href} key={index} className="group">
              <div className={`bg-white p-10 rounded-[3rem] border-2 ${part.color.split(' ')[2]} shadow-sm hover:shadow-xl transition-all h-full flex flex-col items-center text-center group-hover:-translate-y-3`}>
                
                <div className={`w-24 h-24 ${part.color.split(' ')[0]} ${part.color.split(' ')[1]} rounded-[2rem] flex items-center justify-center text-5xl mb-6 shadow-inner`}>
                  {part.icon}
                </div>
                
                <h3 className="text-2xl font-black text-[#1e3a8a] mb-4">{part.title}</h3>
                <p className="text-slate-500 text-lg font-bold leading-relaxed mb-8 grow">
                  {part.text}
                </p>
                
                <div className="text-blue-600 font-black text-lg flex items-center gap-2">
                   ابدأ الآن <span className="group-hover:translate-x-2 transition-transform">←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* --- التحدي (Call to Action) --- */}
        <section className="mt-24 bg-linear-to-br from-[#1e3a8a] to-[#0891b2] p-12 md:p-16 rounded-[4rem] text-white text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">مستعد لاختبار معلوماتك؟ 🔥</h2>
            <p className="text-blue-50 text-2xl mb-10 font-bold opacity-90">
               بعد استكشاف المحطات، جرب الأنشطة التفاعلية والمسابقات الممتعة.
            </p>
            <Link href="/activities" className="bg-white text-[#1e3a8a] px-16 py-6 rounded-full font-black text-2xl hover:scale-105 transition-all inline-block shadow-2xl">
               انطلق للأنشطة الآن 🚀
            </Link>
          </div>
          {/* تأثير بصري بسيط للزوايا */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        </section>

      </div>
    </main>
  );
}
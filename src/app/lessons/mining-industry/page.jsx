"use client";
import Link from "next/link";

// قمت بتغيير رابط الصورة لرابط مباشر ومستقر من Unsplash يخص الصناعة
const HERO_IMAGE = "https://images.unsplash.com/photo-1516937941344-00b4e0337589?auto=format&fit=crop&w=1200&q=80";

const lessonParts = [
  {
    title: "مصادر الطاقة",
    text: "اكتشف القوى المحركة للوطن العربي من بترول وغاز طبيعي وطاقة متجددة ونظيفة.",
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
    text: "ماذا نحتاج لبناء مصنع؟ تعرف على دور رأس المال، الأيدي العاملة، والأسواق.",
    href: "/lessons/mining-industry/industry-components",
    icon: "🧩",
    color: "bg-emerald-50 text-emerald-600 border-emerald-100",
  },
  {
    title: "أهمية الصناعة",
    text: "لماذا نهتم بالصناعة؟ دورها الكبير في توفير فرص العمل ورفع الدخل القومي.",
    href: "/lessons/mining-industry/importance",
    icon: "📈",
    color: "bg-rose-50 text-rose-600 border-rose-100",
  },
  {
    title: "المشكلات والتحديات",
    text: "نظرة واقعية على الصعوبات التي تواجه قطاع التعدين وكيفية التغلب عليها.",
    href: "/lessons/mining-industry/challenges",
    icon: "⚠️",
    color: "bg-orange-50 text-orange-600 border-orange-100",
  },
  {
    title: "جهود التنمية",
    text: "تعرف على خطط الدول العربية الطموحة لتطوير الصناعة وتحديث التكنولوجيا.",
    href: "/lessons/mining-industry/development",
    icon: "🚀",
    color: "bg-cyan-50 text-cyan-600 border-cyan-100",
  },
  {
    title: "الصناعة الخضراء",
    text: "مستقبل الصناعة الصديقة للبيئة وكيف نحمي كوكبنا أثناء الإنتاج.",
    href: "/lessons/mining-industry/green-industry",
    icon: "♻️",
    color: "bg-green-50 text-green-600 border-green-100",
  },
];

export default function MiningIndustryLessonPage() {
  return (
    <main className="min-h-screen bg-[#fcfdff] pb-20" style={{ direction: 'rtl' }}>
      
      {/* Header - تم تحسينه ليكون أكثر جاذبية */}
      <div className="bg-white border-b border-blue-50 py-16 mb-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="bg-blue-600 text-white px-5 py-1.5 rounded-full text-sm font-bold mb-6 inline-block shadow-md">
            📘 الوحدة الثانية: الموارد الطبيعية
          </span>
          <h1 className="text-5xl md:text-7xl font-black text-[#1e3a8a] mt-4 mb-6 leading-tight tracking-tight">
            التعدين والصناعة <br />
            <span className="text-[#0891b2]">في وطننا العربي</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto font-bold leading-relaxed opacity-90">
            اكتشف ثروات أرضنا العربية، وتعلم أسرار الصناعة من خلال رحلة تعليمية تفاعلية مصممة خصيصاً لك.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* قسم التمهيد والوسائط - تم تعديله ليكون أكثر توازناً بدون فيديو */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 bg-cyan-50 border border-cyan-100 rounded-2xl">
              <span className="text-2xl animate-pulse">💡</span>
              <span className="text-[#0891b2] font-black">تمهيد تعليمي</span>
            </div>
            
            <h2 className="text-4xl font-black text-[#1e3a8a] leading-tight">
              لماذا يُعد التعدين <br/> عصب الاقتصاد العربي؟
            </h2>
            
            <p className="text-lg text-slate-600 leading-relaxed font-bold">
              يمثل التعدين والصناعة في الوطن العربي عمودًا فقريًا للاقتصادات الوطنية، حيث يساعدان على استغلال الموارد الطبيعية بشكل فعال، وتوفير ملايين فرص العمل للشباب العربي.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "ثروات طاقة هائلة", icon: "🔥" },
                { label: "معادن استراتيجية", icon: "💎" },
                { label: "تطور تكنولوجي", icon: "💻" },
                { label: "نمو اقتصادي", icon: "💰" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white border border-blue-50 rounded-2xl shadow-sm">
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-[#1e3a8a] font-black text-sm">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link href="/lessons/mining-industry/quiz" className="bg-[#0891b2] hover:bg-[#0e7490] text-white px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:-translate-y-1 transition-all flex items-center gap-3">
                 ابدأ الاختبار الآن 🎮
              </Link>
            </div>
          </div>

          <div className="relative group">
            {/* زخرفة خلف الصورة */}
            <div className="absolute inset-0 bg-blue-600/10 rounded-[3rem] rotate-6 scale-105 -z-10 group-hover:rotate-0 transition-transform duration-700"></div>
            <div className="relative overflow-hidden rounded-[3rem] shadow-2xl border-12 border-white">
              <img 
                src={HERO_IMAGE} 
                alt="التعدين والصناعة" 
                className="w-full h-125 object-cover transition-transform duration-700 group-hover:scale-110" 
              />
            </div>
          </div>
        </div>

        {/* شبكة أجزاء الدرس - تم تحسين البطاقات بشكل احترافي */}
        <div className="mb-16 space-y-4 text-right border-r-8 border-blue-600 pr-6">
          <h2 className="text-4xl font-black text-[#1e3a8a]">خريطة الرحلة التعليمية 🧭</h2>
          <p className="text-slate-500 text-lg font-bold">اختر المحطة التي تود استكشافها الآن للبدء في تعلم الدرس</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {lessonParts.map((part, index) => (
            <Link href={part.href} key={index} className="group">
              <div className={`bg-white p-8 rounded-[2.5rem] border-2 ${part.color.split(' ')[2]} shadow-sm hover:shadow-2xl transition-all h-full flex flex-col items-center text-center group-hover:-translate-y-3 relative overflow-hidden`}>
                {/* تأثير خلفية بسيط عند الهوفر */}
                <div className={`absolute top-0 right-0 w-24 h-24 ${part.color.split(' ')[0]} opacity-20 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:scale-150`}></div>
                
                <div className={`w-20 h-20 ${part.color.split(' ')[0]} ${part.color.split(' ')[1]} rounded-3*1 flex items-center justify-center text-4xl mb-6 shadow-inner relative z-10`}>
                  {part.icon}
                </div>
                
                <h3 className="text-xl font-black text-[#1e3a8a] mb-4 relative z-10">{part.title}</h3>
                
                <p className="text-slate-500 text-sm font-bold leading-relaxed mb-8 grow relative z-10">
                  {part.text}
                </p>
                
                <div className="flex items-center gap-2 text-blue-600 font-black text-sm relative z-10">
                   ابدأ المحطة 
                   <span className="text-xl group-hover:translate-x-2 transition-transform">←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* النشاط الختامي - تم تحسين التدرج اللوني */}
        <div className="mt-24 relative overflow-hidden bg-linear-to-br from-[#1e3a8a] via-[#0891b2] to-[#0e7490] p-12 md:p-20 rounded-[4rem] text-white text-center shadow-2xl">
           <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">هل أنت مستعد للتحدي؟ 🔥</h2>
              <p className="text-blue-50 text-xl mb-10 max-w-2xl mx-auto font-bold opacity-90">
                بعد أن استكشفت جميع محطات الدرس، حان الوقت لاختبار ذكائك وحل الأنشطة التفاعلية.
              </p>
              <Link href="/activities" className="bg-white text-[#1e3a8a] px-14 py-6 rounded-4*1 font-black text-2xl hover:bg-blue-50 hover:scale-105 transition-all inline-block shadow-2xl">
                 انطلق للأنشطة الآن 🚀
              </Link>
           </div>
           {/* دوائر زخرفية خلفية */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/20 rounded-full -ml-32 -mb-32 blur-3xl"></div>
        </div>

      </div>
    </main>
  );
}
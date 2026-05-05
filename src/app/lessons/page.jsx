"use client";
import Link from "next/link";

const lessonParts = [
  {
    title: "مصادر الطاقة",
    text: "البترول، الغاز الطبيعي، ومصادر الطاقة المتجددة في الوطن العربي.",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=500",
    href: "/lessons/mining-industry/energy-resources",
    icon: "⚡",
  },
  {
    title: "المعادن والمواد الخام",
    text: "الذهب، الفوسفات، الحديد، وأهم استخدامات المعادن العربية.",
    image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?q=80&w=500", 
    href: "/lessons/mining-industry/minerals",
    icon: "⛏️",
  },
  {
    title: "أنواع الصناعة",
    text: "الفرق بين الصناعات الاستخراجية والصناعات التحويلية الحديثة.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=500",
    href: "/lessons/mining-industry/industry-types",
    icon: "🏗️",
  },
  {
    title: "مقومات الصناعة",
    text: "المواد الخام، الطاقة، النقل، رأس المال، والأسواق العربية.",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?q=80&w=500",
    href: "/lessons/mining-industry/industry-components",
    icon: "🧩",
  },
  {
    title: "أهمية الصناعة",
    text: "دور الصناعة في دعم الدخل القومي وتوفير فرص العمل للشباب.",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?q=80&w=500",
    href: "/lessons/mining-industry/importance",
    icon: "📈",
  },
  {
    title: "مشكلات التعدين",
    text: "أهم التحديات التي تواجه قطاع التعدين والصناعة في وطننا العربي.",
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=500",
    href: "/lessons/mining-industry/challenges",
    icon: "⚠️",
  },
  {
    title: "جهود التنمية",
    text: "كيف تطور الدول العربية قطاع الصناعة باستخدام التكنولوجيا.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=500", 
    href: "/lessons/mining-industry/development",
    icon: "🚀",
  },
  {
    title: "الصناعة الخضراء",
    text: "التوجه نحو الموارد المتجددة وتقليل النفايات لحماية البيئة.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=500",
    href: "/lessons/mining-industry/green-industry",
    icon: "♻️",
  },
];

export default function LessonsPage() {
  return (
    // الخلفية هنا ستتغير تلقائياً بناءً على وضع الجهاز
    <section className="min-h-screen py-16 px-6 relative transition-colors duration-500 bg-slate-50 dark:bg-[#0f172a] overflow-hidden" style={{ direction: 'rtl' }}>
      
      {/* تأثير الإضاءة في الخلفية (Glow Effect) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-teal-500/10 dark:bg-teal-500/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 dark:bg-blue-500/20 blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-right">
        <div className="text-center mb-16">
          <div className="inline-block bg-white/60 dark:bg-slate-800/60 backdrop-blur-md px-6 py-2 rounded-full border border-slate-200 dark:border-slate-700 shadow-sm mb-6">
            <p className="text-sm font-bold text-teal-700 dark:text-teal-400">
               تحت إشراف: د. مروة عبد النبي & د. مها محمود
            </p>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">
            فهرس الدروس التفاعلية
          </h1>
          <div className="h-1.5 w-24 bg-teal-600 mx-auto rounded-full mb-8"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {lessonParts.map((part) => (
            <article 
              key={part.title}
              className="group bg-white dark:bg-slate-800/80 backdrop-blur-lg rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 dark:border-slate-700 flex flex-col h-full transform hover:-translate-y-3"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={part.image} 
                  alt={part.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-5 right-5 bg-white/90 dark:bg-slate-900/90 p-3 rounded-2xl shadow-lg text-2xl transform group-hover:rotate-12 transition-transform">
                  {part.icon}
                </div>
              </div>

              <div className="p-8 flex flex-col grow text-right">
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {part.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8 grow text-sm md:text-base">
                  {part.text}
                </p>
                
                <Link 
  href={part.href} 
  className="inline-flex items-center justify-center w-full bg-linear-to-r from-emerald-500 via-green-600 to-teal-700 text-white py-4 rounded-2xl font-bold transition-all duration-500 hover:shadow-[0_10px_20px_rgba(16,185,129,0.4)] hover:scale-[1.02] active:scale-95 shadow-md group/btn"
>
  <span className="ml-2 transition-transform duration-300 group-hover/btn:-translate-x-1">←</span>
  <span>ابدأ التعلم الآن</span>
</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
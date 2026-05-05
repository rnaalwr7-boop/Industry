"use client";
import { useState } from "react";
import Link from "next/link";

const activitiesData = [
  {
    id: 1,
    title: "مستكشف الطاقة",
    question: "صنف (الطاقة الشمسية) حسب نوعها:",
    category: "متجددة",
    options: ["متجددة", "غير متجددة"],
    icon: "☀️",
    color: "from-amber-400 to-orange-500"
  },
  {
    id: 2,
    title: "خبير المعادن",
    question: "صنف (الفوسفات) حسب نوعه:",
    category: "لا فلزات",
    options: ["فلزات", "لا فلزات"],
    icon: "💎",
    color: "from-emerald-400 to-teal-600"
  },
  {
    id: 3,
    title: "مدير المصنع",
    question: "صنف (تكرير البترول) حسب نوع الصناعة:",
    category: "تحويلية",
    options: ["تحويلية", "استخراجية"],
    icon: "🛢️",
    color: "from-blue-500 to-indigo-700"
  },
  {
    id: 4,
    title: "حارس الموارد",
    question: "صنف (الغاز الطبيعي) حسب نوعه:",
    category: "غير متجددة",
    options: ["متجددة", "غير متجددة"],
    icon: "🔥",
    color: "from-cyan-500 to-blue-600"
  },
  {
    id: 5,
    title: "مهندس الحديد",
    question: "صنف (الحديد) حسب نوعه:",
    category: "فلزات",
    options: ["فلزات", "لا فلزات"],
    icon: "🏗️",
    color: "from-slate-500 to-slate-700"
  }
];

export default function GameActivitySection() {
  const [hasStarted, setHasStarted] = useState(false); // للتحكم في رسالة البداية
  const [activeStep, setActiveStep] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState("playing"); 

  const currentActivity = activitiesData[activeStep];

  const handleAction = (selected) => {
    if (selected === currentActivity.category) {
      setScore(prev => prev + 1);
      setGameState("correct");
    } else {
      setGameState("wrong");
    }

    setTimeout(() => {
      if (activeStep < activitiesData.length - 1) {
        setActiveStep(prev => prev + 1);
        setGameState("playing");
      } else {
        setGameState("finished");
      }
    }, 1000); 
  };

  // شاشة البداية المشجعة
  if (!hasStarted) {
    return (
      <section className="min-h-screen bg-[#f0f7ff] flex items-center justify-center p-6 text-center" style={{ direction: 'rtl' }}>
        <div className="max-w-2xl bg-white p-10 rounded-[3rem] shadow-2xl border-b-10 border-blue-600">
          <div className="text-7xl mb-6">🗺️</div>
          <h1 className="text-3xl font-black text-[#1e3a8a] mb-6">مستعد للمغامرة يا بطل؟</h1>
          <p className="text-xl text-slate-600 leading-relaxed font-bold mb-10">
            يا بطل المستقبل.. خريطة الكنوز بانتظارك! صنف الكروت بذكاء واجمع أوسمة التفوق لتثبت أنك خبير التعدين الأول. هل أنت مستعد للتحدي؟
          </p>
          <button 
            onClick={() => setHasStarted(true)}
            className="bg-blue-600 text-white px-16 py-5 rounded-2xl text-2xl font-black shadow-xl hover:bg-blue-700 hover:scale-105 transition-all animate-bounce"
          >
            انطلق الآن! 🚀
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f0f7ff] py-12 px-4 flex flex-col items-center justify-start" style={{ direction: 'rtl' }}>
      
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-[#1e3a8a] mb-2">ألعاب الأنشطة التفاعلية</h1>
        <p className="text-blue-600 font-bold">كل إجابة صحيحة تقربك من وسام التفوق! ✨</p>
      </div>

      <div className="max-w-4xl w-full">
        {/* شريط النتيجة والتقدم */}
        <div className="flex justify-between items-center mb-6 px-4">
          <div className="bg-white px-6 py-2 rounded-2xl shadow-sm border border-blue-100">
            <span className="font-black text-blue-600 text-lg">النقاط: {score}</span>
          </div>
          <div className="bg-blue-600 px-6 py-2 rounded-2xl shadow-sm text-white font-bold">
             المهمة {activeStep + 1} / {activitiesData.length}
          </div>
        </div>

        <div className="mb-10 bg-blue-100 h-4 rounded-full overflow-hidden flex border-2 border-white shadow-sm">
          <div 
            className="bg-linear-to-l from-blue-400 to-blue-700 transition-all duration-700 ease-out" 
            style={{ width: `${((activeStep + 1) / activitiesData.length) * 100}%` }}
          ></div>
        </div>

        {gameState !== "finished" ? (
          <div className="space-y-12">
            {/* كارت السؤال */}
            <div className={`
              relative mx-auto w-72 h-80 rounded-[3rem] shadow-2xl flex flex-col items-center justify-center p-8 transition-all duration-500 border-10 border-white
              ${gameState === "correct" ? "bg-green-500 scale-110 rotate-12" : ""}
              ${gameState === "wrong" ? "bg-red-500 animate-shake" : `bg-linear-to-br ${currentActivity.color}`}
            `}>
              <span className="text-7xl mb-4 drop-shadow-2xl">{currentActivity.icon}</span>
              <h3 className="text-2xl font-black text-white text-center leading-tight">
                {currentActivity.question}
              </h3>
            </div>

            {/* أزرار التصنيف */}
            <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
              {currentActivity.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAction(opt)}
                  disabled={gameState !== "playing"}
                  className="group relative bg-blue-50 border-4 border-white p-6 rounded-[2.5rem] shadow-lg hover:shadow-xl hover:bg-blue-100 transition-all active:scale-95"
                >
                  <span className="text-xl font-black text-[#1e3a8a]">{opt}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* شاشة النهاية */
          <div className="bg-white p-12 rounded-[4rem] text-center shadow-2xl border-b-12 border-blue-600 animate-in fade-in zoom-in duration-500">
            <div className="text-7xl mb-4">👑</div>
            <h2 className="text-3xl font-black text-slate-900 mb-2">أحسنتِ يا بطلة!</h2>
            <p className="text-lg text-slate-500 mb-8 font-bold">
               لقد أثبتِ كفاءتك وحصلتِ على {score} من {activitiesData.length} نقطة
            </p>
            <Link href="/quiz" className="inline-block bg-blue-600 text-white px-12 py-4 rounded-4*1 text-xl font-black shadow-xl hover:bg-blue-700 transition-all">
               إلى الاختبار النهائي 🏁
            </Link>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake { animation: shake 0.2s ease-in-out 0s 2; }
      `}</style>
    </section>
  );
}
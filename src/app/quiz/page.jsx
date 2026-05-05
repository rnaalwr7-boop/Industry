"use client";

import { useState } from "react";

const questions = [
  {
    question: "أي من الآتي من مصادر الطاقة غير المتجددة؟",
    options: ["الهيدروجين الأخضر", "البترول", "الشمس", "الرياح"],
    answer: "البترول",
  },
  {
    question: "أي من الآتي من مصادر الطاقة المتجددة؟",
    options: ["الغاز الطبيعي", "الفحم", "الطاقة الشمسية", "البترول"],
    answer: "الطاقة الشمسية",
  },
  {
    question: "يستخدم الذهب في:",
    options: ["صناعة المباني", "صناعة الحلي", "صناعة الأسمدة", "صناعة المبيدات فقط"],
    answer: "صناعة الحلي",
  },
  {
    question: "يستخدم الحديد في:",
    options: ["صناعة الغزل والنسيج", "الصناعات الثقيلة والكباري", "صناعة العطور", "صناعة الملابس فقط"],
    answer: "الصناعات الثقيلة والكباري",
  },
  {
    question: "الصناعة التحويلية تعني:",
    options: ["تحويل المواد الخام إلى منتجات", "استخراج الذهب فقط", "البحث عن الغاز فقط", "التنقيب عن المعادن"],
    answer: "تحويل المواد الخام إلى منتجات",
  },
];

export default function QuizPage() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // حساب نسبة التقدم
  const answeredCount = Object.keys(answers).length;
  const progressPercentage = (answeredCount / questions.length) * 100;

  function handleChange(index, value) {
    if (isSubmitted) return;
    setAnswers((prev) => ({ ...prev, [index]: value }));
  }

  function submitQuiz() {
    let total = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) total++;
    });
    setScore(total);
    setIsSubmitted(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }

  const getFeedback = () => {
    if (score === questions.length) return "أداء أسطوري! أنت عبقري التعدين 🏆";
    if (score >= 3) return "ممتاز جداً! معلوماتك قوية ومنظمة 🌟";
    return "بداية جيدة! راجع الدروس مرة أخرى لتتألق ✨";
  };

  return (
    <section className="min-h-screen py-12 px-4" style={{ direction: 'rtl' }}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header الاحترافي */}
        <div className="text-center mb-12 animate-in fade-in zoom-in duration-700">
          <span className="bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">
            🎯 المرحلة النهائية
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">
            اختبار التعدين والصناعة
          </h1>
          <p className="text-slate-600 text-lg max-w-xl mx-auto">
            اختبر مهاراتك الآن في رحلة مشوقة عبر ثروات وطننا العربي.
          </p>
        </div>

        {/* شريط التقدم التفاعلي */}
        <div className="mb-10 sticky top-24 z-20 bg-white/50 backdrop-blur-md p-4 rounded-2xl border border-white/40 shadow-sm">
          <div className="flex justify-between mb-2 px-2">
            <span className="text-sm font-bold text-slate-700">تقدمك في الاختبار</span>
            <span className="text-sm font-bold text-blue-600">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-linear-to-l from-blue-600 to-teal-400 h-full transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* قائمة الأسئلة */}
        <div className="space-y-8">
          {questions.map((q, index) => (
            <div 
              key={index} 
              className={`group glass-card p-8 rounded-[2.5rem] transition-all duration-500 border ${
                answers[index] ? 'border-blue-200 bg-white/60 shadow-md' : 'border-white/60 bg-white/40 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-4 mb-8">
                <span className="shrink-0 w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black shadow-lg">
                  {index + 1}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 pt-1">
                  {q.question}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {q.options.map((option) => {
                  const isSelected = answers[index] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isSubmitted}
                      onClick={() => handleChange(index, option)}
                      className={`
                        p-5 rounded-2xl border-2 text-right font-bold transition-all duration-300 transform
                        ${isSelected 
                          ? 'border-blue-600 bg-blue-600 text-white scale-[1.02] shadow-xl' 
                          : 'border-slate-100 bg-white/50 text-slate-600 hover:border-blue-300 hover:bg-white hover:-translate-y-1'
                        }
                        ${isSubmitted && isSelected && option !== q.answer ? 'bg-red-500 border-red-500' : ''}
                        ${isSubmitted && option === q.answer ? 'bg-emerald-500 border-emerald-500 text-white' : ''}
                      `}
                    >
                      <div className="flex justify-between items-center">
                        <span>{option}</span>
                        {isSelected && <span className="text-xl">✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* زر الإرسال */}
        {!isSubmitted && (
          <div className="flex justify-center mt-16">
            <button 
              onClick={submitQuiz}
              disabled={answeredCount < questions.length}
              className={`
                px-16 py-5 rounded-3xl text-xl font-black shadow-2xl transition-all duration-500 transform
                ${answeredCount < questions.length 
                  ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                  : 'bg-linear-to-r from-blue-700 to-blue-500 text-white hover:scale-110 hover:shadow-blue-200 active:scale-95'
                }
              `}
            >
              إنهاء الاختبار وعرض النتيجة
            </button>
          </div>
        )}

        {/* صندوق النتيجة المذهل */}
        {score !== null && (
          <div className="mt-16 text-center p-12 rounded-[3.5rem] bg-white/90 backdrop-blur-xl border-4 border-blue-50 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] animate-in slide-in-from-bottom-10 duration-700">
            <div className="inline-block p-6 rounded-full bg-blue-50 mb-6">
              <span className="text-6xl"> {score >= 3 ? '🎉' : '📚'} </span>
            </div>
            <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight">
              {getFeedback()}
            </h2>
            <div className="flex justify-center items-baseline gap-2 mb-8">
              <span className="text-8xl font-black text-blue-600">{score}</span>
              <span className="text-3xl font-bold text-slate-400">/ {questions.length}</span>
            </div>
            
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button 
                onClick={() => window.location.reload()}
                className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all"
              >
                إعادة المحاولة
              </button>
              <button 
                onClick={() => window.print()}
                className="bg-white border-2 border-slate-200 text-slate-700 px-10 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all"
              >
                طباعة النتيجة 🖨️
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
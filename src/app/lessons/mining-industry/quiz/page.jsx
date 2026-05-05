"use client";

import { useState } from "react";
import Link from "next/link";

const questions = [
  {
    question: "ما اسم الدرس؟",
    options: [
      "التعدين والصناعة في وطننا العربي",
      "الزراعة في الوطن العربي",
      "السياحة في الوطن العربي",
    ],
    answer: "التعدين والصناعة في وطننا العربي",
  },
  {
    question: "ما الدولة العربية الأولى في إنتاج البترول؟",
    options: ["السعودية", "المغرب", "موريتانيا"],
    answer: "السعودية",
  },
  {
    question: "ما الدولة العربية الأولى في إنتاج الغاز الطبيعي؟",
    options: ["قطر", "مصر", "السودان"],
    answer: "قطر",
  },
  {
    question: "فيما يستخدم الفوسفات؟",
    options: ["صناعة الأسمدة والمبيدات", "صناعة الحلي فقط", "بناء الكباري فقط"],
    answer: "صناعة الأسمدة والمبيدات",
  },
  {
    question: "ما المقصود بالصناعات الاستخراجية؟",
    options: [
      "استخراج المعادن ومصادر الطاقة",
      "تحويل المواد الخام إلى منتجات",
      "بيع المنتجات في الأسواق",
    ],
    answer: "استخراج المعادن ومصادر الطاقة",
  },
  {
    question: "من مقومات الصناعة:",
    options: ["المواد الخام", "الألعاب", "الكتب فقط"],
    answer: "المواد الخام",
  },
  {
    question: "من أهمية الصناعة:",
    options: ["توفر فرص عمل", "تمنع الإنتاج", "تقلل الدخل القومي"],
    answer: "توفر فرص عمل",
  },
  {
    question: "من مشكلات التعدين والصناعة:",
    options: [
      "استيراد الآلات والمعدات من الخارج",
      "كثرة إعادة التدوير",
      "زيادة الاعتماد على الطاقة النظيفة",
    ],
    answer: "استيراد الآلات والمعدات من الخارج",
  },
  {
    question: "من جهود الدول العربية لتنمية الصناعة:",
    options: [
      "استخدام التكنولوجيا الحديثة",
      "إهمال البحث العلمي",
      "تقليل البنية التحتية",
    ],
    answer: "استخدام التكنولوجيا الحديثة",
  },
  {
    question: "الصناعة الخضراء تهدف إلى:",
    options: [
      "تقليل التأثير السلبي على البيئة",
      "زيادة المخلفات",
      "إإهدار الموارد",
    ],
    answer: "تقليل التأثير السلبي على البيئة",
  },
];

export default function MiningQuizPage() {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function handleSelect(index, value) {
    setAnswers((prev) => ({
      ...prev,
      [index]: value,
    }));
  }

  function submitQuiz() {
    let total = 0;
    questions.forEach((q, index) => {
      if (answers[index] === q.answer) {
        total++;
      }
    });
    setScore(total);
  }

  return (
    <section className="section-padding bg-[#f8fafc] min-h-screen">
      <div className="page-container max-w-4xl mx-auto px-4">
        <div className="page-header text-center mb-12">
          <span className="page-kicker bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-bold">📝 اختبار الدرس</span>
          <h1 className="text-4xl font-black text-[#1e3a8a] mt-4 mb-2">اختبر معلوماتك</h1>
          <p className="text-slate-500 font-medium">
            اختر الإجابة الصحيحة لكل سؤال، ثم اضغط على زر عرض النتيجة.
          </p>
        </div>

        <div className="space-y-6">
          {questions.map((q, index) => (
            <div className="bg-white border-2 border-blue-50 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow" key={index}>
              <h3 className="text-xl font-bold text-[#1e3a8a] mb-6 flex items-start gap-3">
                <span className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-sm">{index + 1}</span>
                {q.question}
              </h3>

              {/* هنا عرض الاختيارات جنب بعض */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {q.options.map((option) => {
                  const isSelected = answers[index] === option;
                  return (
                    <button
                      key={option}
                      onClick={() => handleSelect(index, option)}
                      className={`p-4 rounded-2xl text-sm font-bold transition-all border-2 text-center
                        ${isSelected 
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg scale-[1.02]" 
                          : "bg-blue-50 border-transparent text-[#1e3a8a] hover:bg-blue-100"}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6">
          <button 
            type="button" 
            onClick={submitQuiz} 
            className="bg-[#0891b2] hover:bg-[#0e7490] text-white px-12 py-4 rounded-2xl font-black text-xl transition-all shadow-xl hover:-translate-y-1 w-full md:w-auto"
          >
            عرض النتيجة ✨
          </button>

          {score !== null && (
            <div className="bg-white border-4 border-green-100 p-8 rounded-[2.5rem] shadow-2xl text-center animate-bounce">
              <p className="text-slate-500 font-bold mb-1">لقد حصلت على</p>
              <h2 className="text-5xl font-black text-green-600">
                {score} <span className="text-2xl text-slate-400">/ {questions.length}</span>
              </h2>
            </div>
          )}

          <Link href="/lessons/mining-industry" className="text-blue-600 font-bold hover:underline py-4">
             الرجوع للدرس
          </Link>
        </div>
      </div>
    </section>
  );
}
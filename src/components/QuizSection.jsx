jsx
"use client";

import { useState } from "react";
import Link from "next/link";

const defaultQuestions = [
  {
    question: "أي من الآتي من مصادر الطاقة غير المتجددة؟",
    options: ["البترول", "الشمس", "الرياح"],
    answer: "البترول",
  },
  {
    question: "ما الدولة العربية الأولى في إنتاج الغاز الطبيعي؟",
    options: ["قطر", "المغرب", "موريتانيا"],
    answer: "قطر",
  },
  {
    question: "فيما يستخدم الفوسفات؟",
    options: ["صناعة الأسمدة والمبيدات", "صناعة الحلي فقط", "تشغيل السيارات"],
    answer: "صناعة الأسمدة والمبيدات",
  },
  {
    question: "ما المقصود بالصناعة التحويلية؟",
    options: [
      "تحويل المواد الخام إلى منتجات صالحة للاستخدام",
      "استخراج الذهب والبترول",
      "بيع المنتجات فقط",
    ],
    answer: "تحويل المواد الخام إلى منتجات صالحة للاستخدام",
  },
  {
    question: "من مقومات الصناعة في الوطن العربي:",
    options: ["المواد الخام", "الألعاب", "الرحلات"],
    answer: "المواد الخام",
  },
];

export default function QuizSection({
  title = "اختبار سريع",
  description = "اختر الإجابة الصحيحة، ثم اضغط على زر عرض النتيجة.",
  questions = defaultQuestions,
  showBackButton = true,
  backHref = "/lessons/mining-industry",
}) {
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  function handleChange(index, value) {
    setAnswers((prev) => ({
      ...prev,
      [index]: value,
    }));
  }

  function submitQuiz() {
    let total = 0;

    questions.forEach((question, index) => {
      if (answers[index] === question.answer) {
        total++;
      }
    });

    setScore(total);
  }

  function resetQuiz() {
    setAnswers({});
    setScore(null);
  }

  return (
    <section className="section-padding">
      <div className="page-container">
        <div className="page-header">
          <span className="page-kicker">📝 اختبار</span>

          <h1 className="page-title">{title}</h1>

          <p className="page-desc">{description}</p>
        </div>

        {questions.map((question, index) => (
          <div className="glass-card quiz-card" key={question.question}>
            <h3 className="quiz-question">
              {index + 1}. {question.question}
            </h3>

            <select
              className="form-control"
              value={answers[index] || ""}
              onChange={(e) => handleChange(index, e.target.value)}
              disabled={score !== null}
            >
              <option value="">اختر الإجابة</option>

              {question.options.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>

            {score !== null && (
              <p
                className="content-text"
                style={{
                  marginTop: "12px",
                  color:
                    answers[index] === question.answer
                      ? "var(--green)"
                      : "var(--danger)",
                  fontWeight: "900",
                }}
              >
                {answers[index] === question.answer
                  ? "إجابة صحيحة ✅"
                  : `إجابة غير صحيحة ❌ الإجابة الصحيحة: ${question.answer}`}
              </p>
            )}
          </div>
        ))}

        <div
          style={{
            display: "flex",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          <button type="button" onClick={submitQuiz} className="btn btn-primary">
            عرض النتيجة
          </button>

          <button type="button" onClick={resetQuiz} className="btn btn-outline">
            إعادة المحاولة
          </button>

          {showBackButton && (
            <Link href={backHref} className="btn btn-outline">
              الرجوع للدرس
            </Link>
          )}
        </div>

        {score !== null && (
          <div className="result-box">
            نتيجتك: {score} من {questions.length}
          </div>
        )}
      </div>
    </section>
  );
}


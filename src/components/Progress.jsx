jsx
"use client";

import { useEffect, useState } from "react";

const defaultSteps = [
  "مصادر الطاقة",
  "المعادن والمواد الخام",
  "أنواع الصناعة",
  "مقومات الصناعة",
  "أهمية الصناعة",
  "المشكلات",
  "جهود التنمية",
  "الصناعة الخضراء",
];

export default function Progress({
  title = "تقدمك في الدرس",
  steps = defaultSteps,
  storageKey = "mining-industry-progress",
}) {
  const [completed, setCompleted] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);

    if (saved) {
      setCompleted(JSON.parse(saved));
    }
  }, [storageKey]);

  function toggleStep(index) {
    let updatedSteps;

    if (completed.includes(index)) {
      updatedSteps = completed.filter((item) => item !== index);
    } else {
      updatedSteps = [...completed, index];
    }

    setCompleted(updatedSteps);
    localStorage.setItem(storageKey, JSON.stringify(updatedSteps));
  }

  function resetProgress() {
    setCompleted([]);
    localStorage.removeItem(storageKey);
  }

  const percent =
    steps.length > 0 ? Math.round((completed.length / steps.length) * 100) : 0;

  return (
    <div className="glass-card content-box">
      <h2 className="content-title">📊 {title}</h2>

      <p className="content-text">
        اضغط على الجزء بعد الانتهاء منه حتى تتابع تقدمك في دراسة الدرس.
      </p>

      <div
        style={{
          width: "100%",
          height: "18px",
          borderRadius: "999px",
          background: "rgba(148, 163, 184, 0.25)",
          overflow: "hidden",
          margin: "18px 0",
          border: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: "100%",
            borderRadius: "999px",
            background: "linear-gradient(135deg, var(--primary), var(--secondary))",
            transition: "0.3s ease",
          }}
        />
      </div>

      <div className="result-box" style={{ marginBottom: "18px" }}>
        نسبة التقدم: {percent}%
      </div>

      <div className="grid-2">
        {steps.map((step, index) => {
          const isDone = completed.includes(index);

          return (
            <button
              key={step}
              type="button"
              onClick={() => toggleStep(index)}
              className="option-btn"
              style={{
                background: isDone
                  ? "linear-gradient(135deg, var(--primary), var(--secondary))"
                  : "var(--card)",
                color: isDone ? "white" : "var(--text)",
              }}
            >
              {isDone ? "✅" : "⬜"} {step}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={resetProgress}
        className="btn btn-outline"
        style={{ marginTop: "20px" }}
      >
        إعادة ضبط التقدم
      </button>
    </div>
  );
}

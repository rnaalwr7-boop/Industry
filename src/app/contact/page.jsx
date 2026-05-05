"use client";

import { useState } from "react";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section className="section-padding">
      <div className="page-container">
        <div className="page-header">
          <span className="page-kicker">📩 تواصل معنا</span>
          <h1 className="page-title">أرسل رسالتك</h1>
          <p className="page-desc">
            يمكنك إرسال اقتراح أو سؤال عن الدرس من خلال النموذج التالي.
          </p>
        </div>

        <div className="grid-2">
          <div className="media-box">
            <img src={IMAGE_URL} alt="تواصل معنا" className="media-img" />

            <div className="video-note">
              يمكنك تغيير رابط الصورة من المتغير IMAGE_URL أعلى الصفحة.
            </div>
          </div>

          <div className="glass-card content-box">
            <h2 className="content-title">نموذج التواصل</h2>

            <form className="form" onSubmit={handleSubmit}>
              <input className="form-control" type="text" placeholder="الاسم" required />

              <input
                className="form-control"
                type="email"
                placeholder="البريد الإلكتروني"
                required
              />

              <textarea
                className="form-control"
                placeholder="اكتب رسالتك هنا"
                required
              ></textarea>

              <button type="submit" className="btn btn-primary">
                إرسال
              </button>
            </form>

            {sent && (
              <div className="result-box">
                تم إرسال الرسالة بنجاح ✅
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

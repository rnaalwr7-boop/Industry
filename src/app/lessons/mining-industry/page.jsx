import Link from "next/link";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1581093458791-9d15482442f6?auto=format&fit=crop&w=1200&q=80";

const VIDEO_URL = "https://www.youtube.com/embed/ysz5S6PUM-U";

const lessonParts = [
  {
    title: "مصادر الطاقة",
    text: "يتعرف الطالب على البترول والغاز الطبيعي ومصادر الطاقة المتجددة في الوطن العربي.",
    href: "/lessons/mining-industry/energy-resources",
    icon: "⚡",
  },
  {
    title: "المعادن والمواد الخام",
    text: "يتعرف الطالب على الذهب والفوسفات والحديد وأهم استخداماتها.",
    href: "/lessons/mining-industry/minerals",
    icon: "⛏️",
  },
  {
    title: "أنواع الصناعة",
    text: "يفرق الطالب بين الصناعات الاستخراجية والصناعات التحويلية.",
    href: "/lessons/mining-industry/industry-types",
    icon: "🏭",
  },
  {
    title: "مقومات الصناعة",
    text: "يتعرف الطالب على مقومات الصناعة مثل المواد الخام والطاقة ورأس المال والأسواق.",
    href: "/lessons/mining-industry/industry-components",
    icon: "🧩",
  },
  {
    title: "أهمية الصناعة",
    text: "يفهم الطالب دور الصناعة في الدخل القومي وتوفير فرص العمل.",
    href: "/lessons/mining-industry/importance",
    icon: "📈",
  },
  {
    title: "المشكلات",
    text: "يتعرف الطالب على المشكلات التي تواجه التعدين والصناعة في الوطن العربي.",
    href: "/lessons/mining-industry/challenges",
    icon: "⚠️",
  },
  {
    title: "جهود التنمية",
    text: "يتعرف الطالب على جهود الدول العربية في تنمية التعدين والصناعة.",
    href: "/lessons/mining-industry/development",
    icon: "🚀",
  },
  {
    title: "الصناعة الخضراء",
    text: "يتعرف الطالب على مفهوم الصناعة الخضراء وأهميتها للبيئة.",
    href: "/lessons/mining-industry/green-industry",
    icon: "♻️",
  },
];

export default function MiningIndustryLessonPage() {
  return (
    <section className="section-padding">
      <div className="page-container">
        <div className="page-header">
          <span className="page-kicker">📘 الدرس الثاني</span>

          <h1 className="page-title">التعدين والصناعة في وطننا العربي</h1>

          <p className="page-desc">
            درس تعليمي للصف السادس الابتدائي يوضح أهمية التعدين والصناعة في
            الوطن العربي ودورهما في دعم الاقتصاد وتحقيق التنمية.
          </p>
        </div>

        <div className="grid-2" style={{ marginBottom: "34px" }}>
          <div className="glass-card content-box">
            <h2 className="content-title">تمهيد الدرس</h2>

            <p className="content-text">
              يمثل التعدين والصناعة في الوطن العربي عمودًا فقريًا للاقتصادات
              الوطنية، حيث يساعدان على استغلال الموارد الطبيعية بشكل فعال،
              وزيادة الإنتاج، وتوفير فرص العمل، وتحقيق التنمية الشاملة.
            </p>

            <ul className="points-list" style={{ marginTop: "18px" }}>
              <li>الوطن العربي غني بمصادر الطاقة مثل البترول والغاز الطبيعي.</li>
              <li>يمتلك الوطن العربي معادن مهمة مثل الذهب والفوسفات والحديد.</li>
              <li>تتنوع الصناعات بين استخراجية وتحويلية.</li>
              <li>تساعد الصناعة في زيادة الدخل القومي وتوفير فرص العمل.</li>
            </ul>

            <div style={{ marginTop: "22px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link
                href="/lessons/mining-industry/energy-resources"
                className="btn btn-primary"
              >
                ابدأ من مصادر الطاقة
              </Link>

              <Link href="/lessons/mining-industry/quiz" className="btn btn-outline">
                اختبار الدرس
              </Link>
            </div>
          </div>

          <div className="media-box">
            <img
              src={HERO_IMAGE}
              alt="التعدين والصناعة في الوطن العربي"
              className="media-img"
            />

            <div className="video-note">
              صورة توضيحية للدرس. يمكنك تغيير رابط الصورة من المتغير
              HERO_IMAGE أعلى الصفحة.
            </div>
          </div>
        </div>

        <div className="glass-card content-box" style={{ marginBottom: "34px" }}>
          <h2 className="content-title">🎥 فيديو تمهيدي للدرس</h2>

          <iframe
            src={VIDEO_URL}
            title="فيديو تمهيدي عن التعدين والصناعة"
            className="video-frame"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          <p className="content-text" style={{ marginTop: "14px" }}>
            يمكنك تغيير رابط الفيديو من المتغير VIDEO_URL أعلى الصفحة. لو الفيديو
            من يوتيوب استخدمي رابط embed.
          </p>
        </div>

        <div className="page-header">
          <span className="page-kicker">🧭 أجزاء الدرس</span>
          <h2 className="page-title">اختر الجزء الذي تريد تعلمه</h2>
          <p className="page-desc">
            تم تقسيم الدرس إلى أجزاء صغيرة حتى يسهل على الطالب فهم المحتوى خطوة
            بخطوة.
          </p>
        </div>

        <div className="grid-4">
          {lessonParts.map((part) => (
            <article className="glass-card content-box center-text" key={part.title}>
              <h3 className="content-title">
                {part.icon} {part.title}
              </h3>

              <p className="content-text">{part.text}</p>

              <Link href={part.href} className="btn btn-outline">
                افتح الجزء
              </Link>
            </article>
          ))}
        </div>

        <div className="activity-box" style={{ marginTop: "34px" }}>
          <h2 className="content-title">نشاط سريع</h2>

          <p className="content-text">
            بعد دراسة الدرس، حاول أن تذكر ثلاثة أمثلة لمصادر الطاقة أو المعادن
            في الوطن العربي، ثم اشرح كيف تساعد الصناعة في دعم الاقتصاد.
          </p>

          <Link href="/activities" className="btn btn-primary">
            انتقل إلى الأنشطة
          </Link>
        </div>
      </div>
    </section>
  );
}

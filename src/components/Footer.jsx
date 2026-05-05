import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong>🏭 التعدين والصناعة في وطننا العربي</strong>
          <p style={{ margin: "8px 0 0" }}>
            موقع تعليمي للصف السادس الابتدائي عن الموارد والأنشطة الاقتصادية.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <Link href="/lessons" className="nav-link">
            الدروس
          </Link>

          <Link href="/activities" className="nav-link">
            الأنشطة
          </Link>

          <Link href="/quiz" className="nav-link">
            الاختبار
          </Link>
        </div>
      </div>
    </footer>
  );
}
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link href="/" className="logo-box">
          <span className="logo-mark">🏭</span>
          <span>التعدين والصناعة</span>
        </Link>

        <nav className="nav-links">
          <Link href="/" className="nav-link">
            الرئيسية
          </Link>

          <Link href="/lessons" className="nav-link">
            الدروس
          </Link>

          <Link href="/activities" className="nav-link">
            الأنشطة
          </Link>

          <Link href="/quiz" className="nav-link">
            الاختبار
          </Link>

          <Link href="/about" className="nav-link">
            عن الموقع
          </Link>

          <Link href="/contact" className="nav-link">
            تواصل معنا
          </Link>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

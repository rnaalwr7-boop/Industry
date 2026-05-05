import Link from "next/link";

const HERO_IMAGE = "https://i.pinimg.com/736x/cb/bf/ba/cbbfba0c8f9c1f59e3f945ee33bf2264.jpg";

export default function Hero() {
  return (
    <section className="hero" style={{ backgroundColor: "#f0f9f7", padding: "100px 0", minHeight: "80vh" }}>
      <div className="page-container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 20px" }}>
        <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: "2rem", direction: "rtl" }}>
          
          <div style={{ textAlign: "right" }}>
            <div className="hero-badge" style={{ backgroundColor: "#e0effe", color: "#1e40af", display: "inline-block", padding: "4px 12px", borderRadius: "20px", marginBottom: "1rem", fontWeight: "bold" }}>
              📘 الصف السادس الابتدائي
            </div>

            <h1 className="hero-title" style={{ color: "#1e293b", fontSize: "2.8rem", fontWeight: "bold", lineHeight: "1.2" }}>
              التعدين والصناعة
              <br />
              <span style={{ color: "#0891b2" }}>في وطننا العربي</span>
            </h1>

            <p className="hero-text" style={{ color: "#475569", lineHeight: "1.8", margin: "1.5rem 0", fontSize: "1.1rem" }}>
              موقع تعليمي تفاعلي يساعدك على فهم مصادر الطاقة والمعادن وأنواع
              الصناعة ومقوماتها وأهميتها، مع التعرف على جهود الدول العربية لتنميتها.
            </p>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "flex-start" }}>
              <Link href="/lessons/mining-industry" className="btn btn-primary" style={{ backgroundColor: "#0891b2", color: "white", padding: "12px 28px", borderRadius: "12px", textDecoration: "none", fontWeight: "bold" }}>
                ابدأ الدرس الآن
              </Link>

              <Link href="/quiz" className="btn btn-outline" style={{ border: "1px solid #cbd5e1", color: "#334155", padding: "12px 28px", borderRadius: "12px", textDecoration: "none", backgroundColor: "rgba(255,255,255,0.5)", fontWeight: "bold" }}>
                اختبر معلوماتك
              </Link>
            </div>
          </div>

          <div className="hero-image-wrap" style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ padding: "10px", backgroundColor: "white", borderRadius: "2.5rem", boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.05)" }}>
              <img
                src={HERO_IMAGE}
                alt="التعدين والصناعة"
                style={{ maxWidth: "100%", borderRadius: "2rem", display: "block" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
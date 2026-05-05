jsx
import Link from "next/link";

export default function LessonCard({
  title = "عنوان الدرس",
  description = "وصف مختصر للدرس.",
  imageUrl = "https://images.unsplash.com/photo-1581093458791-9d15482442f6?auto=format&fit=crop&w=1000&q=80",
  href = "/lessons",
  icon = "📘",
  buttonText = "ابدأ التعلم",
}) {
  return (
    <article className="glass-card lesson-card">
      <img src={imageUrl} alt={title} className="lesson-card-img" />

      <div className="lesson-card-body">
        <h3 className="lesson-card-title">
          {icon} {title}
        </h3>

        <p className="lesson-card-text">{description}</p>

        <Link href={href} className="btn btn-primary">
          {buttonText}
        </Link>
      </div>
    </article>
  );
}


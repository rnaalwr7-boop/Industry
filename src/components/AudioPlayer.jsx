"use client";

import { useRef, useState } from "react";

export default function AudioPlayer({
  title = "استمع إلى شرح الدرس",
  description = "يمكنك تشغيل الصوت لمراجعة محتوى الدرس بطريقة سهلة.",
  audioUrl = "",
}) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  function toggleAudio() {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  }

  function handleEnded() {
    setIsPlaying(false);
  }

  return (
    <div className="glass-card content-box">
      <h2 className="content-title">🎧 {title}</h2>

      <p className="content-text">{description}</p>

      {audioUrl ? (
        <>
          <audio ref={audioRef} src={audioUrl} onEnded={handleEnded} />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              flexWrap: "wrap",
              marginTop: "18px",
            }}
          >
            <button type="button" onClick={toggleAudio} className="btn btn-primary">
              {isPlaying ? "إيقاف الصوت ⏸️" : "تشغيل الصوت ▶️"}
            </button>

            <audio controls src={audioUrl} style={{ flex: "1", minWidth: "240px" }}>
              المتصفح لا يدعم تشغيل الصوت.
            </audio>
          </div>
        </>
      ) : (
        <div className="activity-box" style={{ marginTop: "18px" }}>
          <p className="content-text" style={{ margin: 0 }}>
            لم يتم إضافة رابط صوت بعد. ضعي رابط الصوت في خاصية{" "}
            <strong>audioUrl</strong>.
          </p>
        </div>
      )}
    </div>
  );
}

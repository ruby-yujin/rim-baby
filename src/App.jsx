import { useEffect, useRef, useState } from "react";
import "./App.css";

const particles = Array.from({ length: 24 }, (_, index) => {
  const angle = index * 2.4;
  const distance = 92 + (index % 7) * 21;
  return {
    "--x": `${Math.cos(angle) * distance}px`,
    "--y": `${Math.sin(angle) * distance}px`,
    "--rotation": `${index * 49}deg`,
    "--delay": `${(index % 5) * 22}ms`
  };
});

export default function App() {
  const [phase, setPhase] = useState("ready");
  const result = useRef(null);
  const revealed = phase === "revealed";

  useEffect(() => {
    if (phase !== "opening") return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const timer = window.setTimeout(
      () => setPhase("revealed"),
      reducedMotion ? 0 : 720
    );
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (revealed) result.current?.focus();
  }, [revealed]);

  return (
    <main className={`reveal-page ${revealed ? "is-revealed" : ""}`}>
      <section className="reveal-card" aria-label="만두의 젠더리빌">
        <span className="corner corner-top" aria-hidden="true">
          ✧
        </span>
        <span className="corner corner-bottom" aria-hidden="true">
          ✦
        </span>
        <p className="eyebrow">GENDER REVEAL</p>
        <h1>
          <span className="reveal-title-text">만두는</span><span>❤️</span>
        </h1>
        {!revealed && <p className="question">딸일까요, 아들일까요?</p>}

        <div className={`portrait-stage portrait-stage--${phase}`}>
          <span className="sparkle sparkle-left" aria-hidden="true">
            ✦
          </span>
          <span className="sparkle sparkle-right" aria-hidden="true">
            ✧
          </span>
          <div className="portrait-frame">
            {revealed ? (
              <img src="./result_princess.png" alt="왕관을 쓴 공주" width="640" height="640" />
            ) : (
              <div className="portrait-crossfade" role="img" aria-label="아기 왕자와 아기 공주">
                <img src="./baby_prince.png" alt="" width="640" height="640" />
                <img src="./baby_princess.png" alt="" width="640" height="640" />
              </div>
            )}
          </div>
          {revealed && (
            <div className="confetti" aria-hidden="true">
              {particles.map((style, index) => (
                <i key={index} style={style} />
              ))}
            </div>
          )}
        </div>

        {revealed ? (
          <h2 className="result" ref={result} tabIndex={-1}>
            딸 입니다<span>!</span>
          </h2>
        ) : (
          <button
            className="reveal-button"
            type="button"
            aria-disabled={phase === "opening"}
            onClick={() => {
              if (phase === "ready") setPhase("opening");
            }}
          >
            {phase === "opening" ? "두근두근…" : "결과 공개하기"}
            <span aria-hidden="true">✦</span>
          </button>
        )}
      </section>
      <footer className="footer">Copyright by YUJIN</footer>
    </main>
  );
}

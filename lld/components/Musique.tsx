"use client";
import { useEffect, useRef, useState } from "react";

export default function Musique() {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.volume = 0.4;
    const play = () => { if (el.paused) el.play().then(() => setOn(true)).catch(() => {}); };
    play();
    window.addEventListener("pointerdown", play);
    window.addEventListener("keydown", play);
    return () => {
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("keydown", play);
    };
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) { el.play(); setOn(true); } else { el.pause(); setOn(false); }
  };

  return (
    <>
      <audio ref={ref} src="/musique%20site%20internet.mp3" loop preload="auto" />
      <button className={`musique${on ? "" : " off"}`} onClick={toggle} aria-pressed={on} aria-label={on ? "Couper la musique" : "Activer la musique"}>♪</button>
    </>
  );
}

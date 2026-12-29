"use client";
import { useEffect, useRef, useState } from "react";

const VOL = 0.4;

export default function Musique() {
  const main = useRef<HTMLAudioElement>(null);
  const memo = useRef<HTMLAudioElement>(null);
  const memoZone = useRef(false);
  const enabled = useRef(false);
  const raf = useRef(new Map<HTMLAudioElement, number>());
  const [on, setOn] = useState(false);

  const current = () => (memoZone.current ? memo.current : main.current);

  const fade = (el: HTMLAudioElement, to: number) => {
    cancelAnimationFrame(raf.current.get(el) ?? 0);
    const from = el.volume, t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      el.volume = from + (to - from) * k;
      if (k < 1) raf.current.set(el, requestAnimationFrame(step));
      else if (to === 0) el.pause();
    };
    raf.current.set(el, requestAnimationFrame(step));
  };

  const transition = () => {
    const a = main.current, b = memo.current;
    if (!a || !b || !enabled.current) return;
    const [inEl, outEl] = memoZone.current ? [b, a] : [a, b];
    inEl.play().then(() => setOn(true)).catch(() => {});
    fade(inEl, VOL);
    fade(outEl, 0);
  };

  useEffect(() => {
    const a = main.current, b = memo.current;
    if (!a || !b) return;
    a.volume = b.volume = VOL;
    const play = () => {
      const el = current();
      if (el && el.paused) el.play().then(() => { setOn(true); enabled.current = true; }).catch(() => {});
    };
    play();
    window.addEventListener("pointerdown", play);
    window.addEventListener("keydown", play);
    const inZone = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting ? inZone.add(e.target) : inZone.delete(e.target));
      const was = memoZone.current;
      memoZone.current = inZone.size > 0;
      if (was !== memoZone.current) transition();
    }, { rootMargin: "-40% 0px -40% 0px" });
    document.querySelectorAll(".memo,.gal").forEach((el) => io.observe(el));
    return () => {
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("keydown", play);
      io.disconnect();
    };
  }, []);

  const toggle = () => {
    const el = current();
    if (!el) return;
    if (el.paused) { el.volume = VOL; el.play(); setOn(true); enabled.current = true; }
    else { main.current?.pause(); memo.current?.pause(); setOn(false); enabled.current = false; }
  };

  return (
    <>
      <audio ref={main} src="/musique%20site%20internet.mp3" loop preload="auto" />
      <audio ref={memo} src="/musique%20souvenir%20section.mp3" loop preload="auto" />
      <button className={`musique${on ? "" : " off"}`} onClick={toggle} aria-pressed={on} aria-label={on ? "Couper la musique" : "Activer la musique"}>♪</button>
    </>
  );
}

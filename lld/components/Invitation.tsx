"use client";
import { useEffect, useRef, useState } from "react";

export default function Invitation() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const el: HTMLDivElement = scene;
    const flap = scene.querySelector<HTMLElement>("#flap")!;
    const seal = scene.querySelector<HTMLButtonElement>("#seal")!;
    const closed = scene.querySelector<HTMLElement>("#closedstage")!;
    const card = scene.querySelector<HTMLElement>(".card")!;
    const stages = Array.from(scene.querySelectorAll<HTMLElement>(".stage"));

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
    const smooth = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
    const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

    let isOpen = false, raf = 0;
    const model = { w: 0, h: 0, s: 1, x: 0, y: 0, t: 0 };

    function resize() {
      const w = el.clientWidth, h = el.clientHeight;
      const s = Math.max(w, h) / 1254;
      const x = (w - 1254 * s) / 2, y = (h - 1254 * s) / 2;
      Object.assign(model, { w, h, s, x, y });
      for (const layer of stages) layer.style.transform = `translate(${x}px,${y}px) scale(${s})`;
      seal.style.left = x + 543 * s + "px";
      seal.style.top = y + 583 * s + "px";
      seal.style.width = 165 * s + "px";
      seal.style.height = 222 * s + "px";
      render(model.t);
    }

    function render(t: number) {
      model.t = t;
      const folding = seg(t, 0.65, 2.25);
      const fade = seg(t, 0.65, 0.82);
      const emergence = seg(t, 1.75, 3.55);
      closed.style.opacity = String(1 - fade);
      flap.style.transform = `rotateX(${folding * 176}deg)`;
      flap.style.opacity = String(1 - seg(t, 2.0, 2.3));
      card.style.top = model.h * (0.78 - 0.92 * emergence) + "px";
      card.style.opacity = String(seg(t, 1.4, 1.9));
      seal.disabled = t > 0.35;
    }

    function openEnv() {
      if (isOpen) return;
      isOpen = true;
      cancelAnimationFrame(raf);
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { render(5.2); setOpen(true); return; }
      const start = performance.now();
      const tick = (now: number) => {
        const t = 0.55 + (now - start) / 1000;
        render(Math.min(t, 5.2));
        if (t < 5.2) raf = requestAnimationFrame(tick);
        else setOpen(true);
      };
      raf = requestAnimationFrame(tick);
    }

    (window as unknown as { openEnvelope?: () => void }).openEnvelope = openEnv;
    seal.addEventListener("click", openEnv);
    addEventListener("resize", resize);
    resize();
    return () => {
      cancelAnimationFrame(raf);
      seal.removeEventListener("click", openEnv);
      removeEventListener("resize", resize);
      delete (window as unknown as { openEnvelope?: () => void }).openEnvelope;
    };
  }, []);

  return (
    <div className={`invite${open ? " open" : ""}`} aria-hidden={open}>
      <div className="env-wrap">
        <p className="hello">On se marie&nbsp;!</p>
        <div className="envbox">
          <div className="scene" ref={sceneRef} aria-label="Enveloppe d’invitation">
            <div className="lining" />
            <div className="card" aria-hidden="true"><div className="card-in"><b>Vous êtes invité·e·s<br />à notre mariage</b><span>26 . 06 . 2027</span></div></div>
            <div className="stage" id="pocket"><div className="pocket-fabric" /><div className="photo pocket-original" /></div>
            <div className="stage" id="flapstage"><div id="flap"><div className="face front" /><div className="face back" /></div></div>
            <div className="stage" id="closedstage"><div className="photo" /></div>
            <button id="seal" type="button" aria-label="Ouvrir l’enveloppe" />
          </div>
        </div>
        <button className="cta" onClick={() => (window as unknown as { openEnvelope?: () => void }).openEnvelope?.()}>Cliquez ici</button>
      </div>
    </div>
  );
}

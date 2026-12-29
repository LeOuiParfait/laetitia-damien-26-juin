"use client";
import { useEffect, useState } from "react";

const TARGET = new Date("2027-06-26T14:00:00+02:00").getTime();

export default function Countdown() {
  const [s, setS] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setS(Math.max(0, Math.floor((TARGET - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  const v = s === null ? [] : [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  return (
    <section className="cd" aria-label="Compte à rebours">
      {["jours", "heures", "minutes", "secondes"].map((u, i) => (
        <div key={u}><b>{v[i] ?? "–"}</b>{u}</div>
      ))}
    </section>
  );
}

"use client";
import { useState } from "react";

const LINKS = [["story", "Notre histoire"], ["prog", "Le jour J"], ["lieu", "Le lieu"], ["info", "Infos pratiques"], ["gal", "Galerie"], ["rsvp", "Répondre"]];

export default function Menu() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="menu">
      <a href="#top" className="brand" onClick={() => setOpen(false)}>
        <img src="/img/triskele.png" width={1024} height={1024} alt="Accueil" />
      </a>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
      <ul className={open ? "open" : ""}>
        {LINKS.map(([id, label]) => (
          <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
        ))}
      </ul>
    </nav>
  );
}

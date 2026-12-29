"use client";
import { FormEvent, useState } from "react";

const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export default function RsvpForm() {
  const [msg, setMsg] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!ENDPOINT) return setMsg("Aperçu : la réponse n’est pas encore envoyée (formulaire à connecter).");
    try {
      const r = await fetch(ENDPOINT, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw new Error();
      form.reset();
      setMsg("Nous avons bien reçu votre réponse, merci du fond du cœur !");
    } catch {
      setMsg("L’envoi a échoué. Réessayez ou contactez Laetitia ou Damien.");
    }
  }
  return (
    <form onSubmit={send}>
      <label>Nom et prénom de chacun<input name="noms" type="text" required /></label><label>E-mail<input name="mail" type="email" required /></label><label>Présence<select name="presence"><option>Oui, avec joie</option><option>Non, à regret</option></select></label><label>Nombre d’adultes<input name="a" type="number" min={0} /></label><label>Enfants (nombre et âges)<input name="e" type="text" /></label><label>Régimes et allergies<input name="r" type="text" /></label><label>Besoin d’un hébergement ?<select name="hebergement"><option>Non</option><option>Oui</option></select></label><label>Un mot pour nous<textarea name="message" rows={3}></textarea></label><button className="btn">Envoyer ma réponse</button><output>{msg}</output>
    </form>
  );
}

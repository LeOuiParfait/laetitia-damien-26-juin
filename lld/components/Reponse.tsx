import RsvpForm from "./RsvpForm";

export default function Reponse() {
  return (
    <section className="rsvp" id="rsvp"><img className="embleme" src="/img/embleme.jpg" width={1024} height={1024} alt="Monogramme L&D entouré d’une moto, de roses, d’alliances et d’un ruban rouge" /><h2>Serez-vous des nôtres ?</h2><p>Réponse souhaitée avant le 15 avril 2027, une par foyer.</p><RsvpForm /></section>
  );
}

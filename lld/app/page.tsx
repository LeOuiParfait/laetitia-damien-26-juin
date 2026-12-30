import Menu from "../components/Menu";
import Hero from "../components/Hero";
import Countdown from "../components/Countdown";
import Bienvenue from "../components/Bienvenue";
import JourJ from "../components/JourJ";
import FilRouge from "../components/FilRouge";
import Souvenirs from "../components/Souvenirs";
import Galerie from "../components/Galerie";
import Domaine from "../components/Domaine";
import Acces from "../components/Acces";
import Reponse from "../components/Reponse";
import Questions from "../components/Questions";
import Footer from "../components/Footer";
import Musique from "../components/Musique";
import Invitation from "../components/Invitation";

export default function Page() {
  return (
    <main className="tc" id="top">
      <Menu />
      <Hero />
      <Countdown />
      <Bienvenue />
      <JourJ />
      <FilRouge />
      <Souvenirs />
      <Galerie />
      <Domaine />
      <Acces />
      <Reponse />
      <Questions />
      <Footer />
      <Musique />
      <Invitation />
    </main>
  );
}

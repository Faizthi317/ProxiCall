import CardEngin from "../../components/cardEngin/CardEngin";
import CardEffectif from "../../components/cardEffectif/CardEffectif";
import Roadmap from "../../components/roadmap/Roadmap";
import FunctionalityHome from "../../components/functionalityHome/FunctionalityHome";
import JoinSquad from "../../components/joinSquad/JoinSquad";

export default function Home() {
  return (
    <>
      <CardEngin />
      <CardEffectif />
      <FunctionalityHome />
      <Roadmap />
      <JoinSquad />
    </>
  );
}
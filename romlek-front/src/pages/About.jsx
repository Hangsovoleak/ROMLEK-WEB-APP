import PurposeSection from "../components/Purposesection";
import MissionSection from "../components/MissionSection";
import ObjectiveCard from "../components/ObjectiveCard";
import AboutUsHero from "../components/AboutUsHero";
import TeamSection from "../components/TeamSection";

export default function About() {
  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        background: "var(--bg)",
      }}
    >
      <AboutUsHero />
      <PurposeSection />
      <MissionSection />
      <ObjectiveCard />
      <TeamSection />
    </div>
  );
}

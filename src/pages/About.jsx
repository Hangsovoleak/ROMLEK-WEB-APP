import PurposeSection from "../components/aboutUs/Purposesection";
import MissionSection from "../components/aboutUs/MissionSection";
import ObjectiveCard from "../components/aboutUs/ObjectiveCard";
import AboutUsHero from "../components/aboutUs/AboutUsHero";
import TeamSection from "../components/aboutUs/TeamSection"
import MissionAndPurposeSection from "../components/aboutUs/MissionAndPurposeSection";

export default function About() {
  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{
        background: "var(--bg)",
      }}
    >
      <AboutUsHero />
      <MissionAndPurposeSection/>
      {/* <PurposeSection />
      <MissionSection /> */}
      <ObjectiveCard />
      <TeamSection />
    </div>
  );
}
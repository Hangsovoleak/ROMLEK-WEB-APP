import PurposeSection from "../components/Purposesection";
import MissionSection from "../components/MissionSection";
import ObjectiveCard from "../components/ObjectiveCard";
import AboutUsHero from "../components/AboutUsHero";
// import TeamSection from "../components/TeamSection"
export default function About(){

  return (
    <div className="bg-[#F3F1EC] min-h-screen">
      <AboutUsHero/>
      <PurposeSection />
      <MissionSection />
      <ObjectiveCard />
      {/* <TeamSection/> */}
    </div>
  );


}
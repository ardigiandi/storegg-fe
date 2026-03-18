import Cardgames from "./components/Cardgames";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import LandingHero from "./components/LandingHero";
import StatsSection from "./components/StatsSection";

const Homepage = () => {
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <HowItWorks />
      <div id="games">
        <Cardgames />
      </div>
      <StatsSection />
      <LandingHero />
    </>
  );
};

export default Homepage;

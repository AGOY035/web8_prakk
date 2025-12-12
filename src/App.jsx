import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PillarsSection from "./components/PillarsSection";
import ScheduleSection from "./components/ScheduleSection";
import ProjectShowcase from "./components/ProjectShowcase";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />      <HeroSection />
      <PillarsSection />
      <ScheduleSection />
      <ProjectShowcase />
      <Footer />
    </div>
  );
}

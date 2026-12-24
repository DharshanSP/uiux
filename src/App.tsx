import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FeatureStrip } from "./components/FeatureStrip";
import { WhyChoose } from "./components/WhyChoose";
import { Solutions } from "./components/Solutions";
import { GrowTogether } from "./components/GrowTogether";
import { CtaBanner } from "./components/CtaBanner";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="page">
      <Navbar />
      <main>
        <Hero />
        <div className="site-container feature-strip-wrap">
          <FeatureStrip />
        </div>
        <WhyChoose />
        <Solutions />
        <GrowTogether />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}

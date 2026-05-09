import Background from "./components/Background";
import CursorGlow from "./components/CursorGlow";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LiveDemo from "./components/LiveDemo";
import Marquee from "./components/Marquee";
import Navbar from "./components/Navbar";
import Pipeline from "./components/Pipeline";
import Stats from "./components/Stats";
import Waitlist from "./components/Waitlist";

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-ink-950 text-white">
      <Background />
      <CursorGlow />
      <Navbar />

      <main className="relative">
        <Hero />
        <Marquee />
        <Pipeline />
        <LiveDemo />
        <Stats />
        <Waitlist />
      </main>

      <Footer />
    </div>
  );
}

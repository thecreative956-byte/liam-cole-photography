import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Marquee from "@/components/sections/Marquee";
import Testimonials from "@/components/sections/Testimonials";
import CtaBand from "@/components/sections/CtaBand";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-white overflow-x-hidden">
      {/* Preloader mounted at top-level so it covers the full viewport */}
      <Preloader />

      {/* Navigation */}
      <Navbar />

      {/* Page sections in order */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Marquee />
        <Testimonials />
        <CtaBand />
        <Footer />
      </main>
    </div>
  );
}

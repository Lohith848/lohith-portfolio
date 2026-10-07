import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import VibeCoder from "@/components/sections/VibeCoder";
import Skills from "@/components/sections/Skills";
import AIToolsBelt from "@/components/sections/AIToolsBelt";
import Projects from "@/components/sections/Projects";
import Freelance from "@/components/sections/Freelance";
import Certifications from "@/components/sections/Certifications";
import Finance from "@/components/sections/Finance";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function App() {
  return (
    <div className="portfolio-root selection:bg-primary/20 selection:text-primary">
      <TooltipProvider>
        <svg aria-hidden="true" width="0" height="0" className="absolute">
          <filter id="ink">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
            <feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" />
            <feGaussianBlur stdDeviation="0.2" />
          </filter>
          <filter id="rough-edge">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="7" result="t" />
            <feDisplacementMap in="SourceGraphic" in2="t" scale="2.2" />
          </filter>
        </svg>
        <Navbar />
        
        <main>
          <Hero />
          <About />
          <VibeCoder />
          <Skills />
          <AIToolsBelt />
          <Projects />
          <Freelance />
          <Certifications />
          <Finance />
          <Contact />
        </main>

        <Footer />
      </TooltipProvider>
    </div>
  );
}

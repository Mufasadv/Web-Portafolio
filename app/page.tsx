import { Navbar } from "@/components/navbar";
import { InfoBanner } from "@/components/info-banner";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <InfoBanner />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      
      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        <p>&copy; 2026 Matias Castro. Todos los derechos reservados.</p>
      </footer>
    </main>
  );
}

import { Navbar } from "@/components/navbar";
import { InfoBanner } from "@/components/info-banner";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Education } from "@/components/education";
import { Contact } from "@/components/contact";
import { getDictionary, getLocale } from "@/lib/i18n/get-dictionary";
import { htmlLang } from "@/lib/i18n/config";

export default async function Home() {
  const dict = await getDictionary();
  const locale = await getLocale();

  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <InfoBanner banner={dict.banner} locale={htmlLang[locale]} />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />

      <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
        <p>{dict.footer}</p>
      </footer>
    </main>
  );
}

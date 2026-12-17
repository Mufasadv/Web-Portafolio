import { GraduationCap } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';
import { getDictionary } from '@/lib/i18n/get-dictionary';

export const Education = async () => {
  const { education } = await getDictionary();

  return (
    <section id="educacion" className="mx-auto max-w-5xl px-6 py-24 bg-neutral-950/50">
      <div className="flex items-center gap-3 mb-12">
        <GraduationCap className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">{education.title}</h2>
      </div>

      <AnimateOnScroll>
        <div className="grid gap-6 md:grid-cols-2">
          {education.items.map((edu, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-accent/30 hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold text-white mb-1">{edu.degree}</h3>
              <p className="text-accent text-sm mb-2">{edu.institution}</p>
              <p className="text-sm text-gray-400 mb-2">{edu.period}</p>
              {edu.details && (
                <p className="text-sm text-gray-500">{edu.details}</p>
              )}
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
};

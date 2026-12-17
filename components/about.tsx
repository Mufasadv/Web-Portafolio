import { User } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';
import { getDictionary } from '@/lib/i18n/get-dictionary';
import type { RichSegment } from '@/lib/i18n/types';

const Rich = ({ parts }: { parts: RichSegment[] }) => (
  <>
    {parts.map((part, i) => {
      if (part.em === 'strong') {
        return (
          <span key={i} className="text-white font-semibold">
            {part.text}
          </span>
        );
      }
      if (part.em === 'accent') {
        return (
          <span key={i} className="text-accent">
            {part.text}
          </span>
        );
      }
      return <span key={i}>{part.text}</span>;
    })}
  </>
);

export const About = async () => {
  const { about } = await getDictionary();
  const columns = [about.paragraphs.slice(0, 2), about.paragraphs.slice(2)];

  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex items-center gap-3 mb-12">
        <User className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">{about.title}</h2>
      </div>
      
      <AnimateOnScroll>
        <div className="grid gap-8 md:grid-cols-2">
          {columns.map((paragraphs, column) => (
            <div key={column} className="space-y-6 text-gray-400">
              {paragraphs.map((paragraph, i) => (
                <p key={i}>
                  <Rich parts={paragraph} />
                </p>
              ))}
            </div>
          ))}
        </div>
      </AnimateOnScroll>
    </section>
  );
};

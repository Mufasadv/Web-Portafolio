import { Mail, MessageCircle } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';
import { getDictionary } from '@/lib/i18n/get-dictionary';

export const Contact = async () => {
  const { contact } = await getDictionary();

  const email = "pumpfiesta15@gmail.com";
  const phone = "56961396907";

  const emailSubject = encodeURIComponent(contact.emailSubject);
  const emailBody = encodeURIComponent(contact.emailBody);
  const whatsappText = encodeURIComponent(contact.whatsappText);

  return (
    <section id="contacto" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <AnimateOnScroll>
        <div className="flex justify-center mb-6">
          <MessageCircle className="h-10 w-10 text-accent" />
        </div>
        <h2 className="text-3xl font-bold text-white md:text-4xl mb-4">{contact.title}</h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          {contact.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
            className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-lg font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] bg-accent text-black hover:bg-accent-hover"
          >
            <Mail className="h-5 w-5" />
            {contact.emailButton}
          </a>
          <a
            href={`https://wa.me/${phone}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-lg font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] border border-accent text-accent hover:bg-accent hover:text-black"
          >
            <MessageCircle className="h-5 w-5" />
            {contact.whatsappButton}
          </a>
        </div>
        
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          {contact.note}
        </p>
      </AnimateOnScroll>
    </section>
  );
};

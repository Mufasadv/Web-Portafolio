import { Mail, MessageCircle } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';

export const Contact = () => {
  const email = "pumpfiesta15@gmail.com";
  const phone = "56961396907";

  const emailSubject = encodeURIComponent("Contacto desde tu portafolio");
  const emailBody = encodeURIComponent("Hola Matias, soy de la empresa [Nombre de la empresa]. Me gustaría contactarte para compartirte un resumen de nuestra oferta: [Detalles de la oferta].");
  
  const whatsappText = encodeURIComponent("Hola Matias, soy de la empresa [Nombre de la empresa]. Nos estamos tratando de contactar contigo y me gustaría compartirte un resumen de nuestra oferta: [Detalles de la oferta].");

  return (
    <section id="contacto" className="mx-auto max-w-3xl px-6 py-24 text-center">
      <AnimateOnScroll>
        <div className="flex justify-center mb-6">
          <MessageCircle className="h-10 w-10 text-accent" />
        </div>
        <h2 className="text-3xl font-bold text-white md:text-4xl mb-4">Hablemos</h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Estoy disponible para nuevos desafíos y proyectos. Si buscas a alguien que pueda conectar tus sistemas y optimizar tus flujos de datos, no dudes en contactarme.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <a
            href={`mailto:${email}?subject=${emailSubject}&body=${emailBody}`}
            className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-lg font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] bg-accent text-black hover:bg-accent-hover"
          >
            <Mail className="h-5 w-5" />
            Enviar Correo
          </a>
          <a
            href={`https://wa.me/${phone}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md px-8 py-4 text-lg font-medium transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] border border-accent text-accent hover:bg-accent hover:text-black"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </a>
        </div>
        
        <p className="text-sm text-gray-500 max-w-md mx-auto">
          Al hacer clic, se abrirá tu aplicación de correo o WhatsApp con un mensaje predefinido. Por favor, completa los detalles de tu empresa y oferta.
        </p>
      </AnimateOnScroll>
    </section>
  );
};

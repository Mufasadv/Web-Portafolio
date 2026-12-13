import { User } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';

export const About = () => {
  return (
    <section id="sobre-mi" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex items-center gap-3 mb-12">
        <User className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">Sobre mí</h2>
      </div>
      
      <AnimateOnScroll>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-6 text-gray-400">
            <p>
              Soy <span className="text-white font-semibold">Ingeniero en Computación e Informática</span> con más de 5 años de experiencia en el sector tecnológico. Mi especialidad es el desarrollo de <span className="text-accent">APIs REST</span> y la integración de ecosistemas de e-commerce, conectando sistemas internos con plataformas como Shopify, Vtex, Multivende y Jumpseller.
            </p>
            <p>
              A lo largo de mi carrera he evolucionado desde el soporte técnico hasta el desarrollo backend, lo que me ha dado una visión integral de la infraestructura tecnológica. Me enfoco en crear soluciones escalables, automatizar flujos de datos y optimizar la gestión de bases de datos críticas.
            </p>
          </div>
          <div className="space-y-6 text-gray-400">
            <p>
              Mi enfoque combina <span className="text-white">pensamiento crítico</span> con <span className="text-white">adaptabilidad tecnológica</span>, lo que me permite resolver problemas complejos y colaborar eficazmente en equipos multidisciplinarios.
            </p>
            <p>
              Actualmente busco aplicar mi experiencia en proyectos desafiantes donde pueda aportar valor desde el diseño de arquitecturas robustas hasta la implementación de integraciones que marquen la diferencia.
            </p>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

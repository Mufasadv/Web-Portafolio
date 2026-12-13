import { Briefcase, Calendar } from 'lucide-react';
import { AnimateOnScroll } from './animate-on-scroll';

const experiences = [
  {
    role: 'Desarrollador API-REST',
    company: 'VICSA SAFETY COMERCIAL LIMITADA',
    period: 'Mayo 2022 - Julio 2026',
    description: [
      'Diseño y desarrollo de implementaciones e integraciones de API utilizando Node.js mediante librerías como Request y Axios.',
      'Integración y automatización de flujos de datos entre sistemas internos y plataformas principales de e-commerce y administración como Shopify, Multivende, Jumpseller y Vtex.',
      'Manejo, optimización y administración de bases de datos relacionales estructuradas utilizando MySQL y SSMS (SQL Server Management Studio).',
    ],
  },
  {
    role: 'Soporte TI',
    company: 'GEA CHILE',
    period: 'Enero 2021 - Mayo 2022',
    description: [
      'Diagnóstico, reparación y configuración de equipamiento tecnológico (Windows y iOS) en modalidades presencial y teletrabajo.',
      'Administración básica de servidores y soporte técnico de software mediante flujos organizados bajo sistemas de tickets.',
    ],
  },
  {
    role: 'Asistente de Informática',
    company: 'FH ENGEL',
    period: 'Noviembre 2020 - Diciembre 2020',
    description: [
      'Soporte técnico directo enfocado en la estabilidad de la plataforma interna de la organización.',
      'Gestión, levantamiento informático y carga masiva de transacciones de ventas dentro del sistema SAP.',
      'Reparación física y configuración lógica de equipos de red, módems y puntos de acceso (Access Point).',
    ],
  },
  {
    role: 'Agente Mesa de Ayuda Informática',
    company: 'INVENTA S.A',
    period: 'Marzo 2018 - Diciembre 2019',
    description: [
      'Mantenimiento continuo, organización logística y auditorías periódicas del inventario de hardware empresarial.',
      'Atención y desbloqueo de cuentas corporativas junto a la resolución ágil de incidencias mediante plataformas de tickets.',
      'Aprovisionamiento, instalación y configuración remota y en terreno de terminales de telefonía IP apoyado en herramientas de control como TeamViewer.',
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-6 py-24 bg-neutral-950/50">
      <div className="flex items-center gap-3 mb-12">
        <Briefcase className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">Experiencia Profesional</h2>
      </div>

      <div className="relative border-l border-white/10 ml-4 md:ml-6 space-y-12">
        {experiences.map((exp, index) => (
          <AnimateOnScroll key={index} delay={index * 100}>
            <div className="relative pl-8 md:pl-12 group">
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-black transition-transform duration-300 group-hover:scale-125" />
              
              <div className="flex flex-col gap-1 mb-3">
                <h3 className="text-xl font-semibold text-white group-hover:text-accent transition-colors duration-300">{exp.role}</h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-400">
                  <span className="font-medium text-accent">{exp.company}</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </span>
                </div>
              </div>
              
              <ul className="space-y-2 text-gray-400">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gray-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateOnScroll>
        ))}
      </div>
    </section>
  );
};

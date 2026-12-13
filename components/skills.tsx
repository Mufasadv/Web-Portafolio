import { Code2, Database, ShoppingCart, Server, Shield, Users, Bot, Wifi, Phone, Lightbulb, MessageSquare, Brain, RefreshCw, Clock, Cloud, FileText, Sparkles, Globe } from 'lucide-react';
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript, SiVercel, SiNodedotjs, SiAxios, SiMysql, SiShopify, SiVtex, SiFacebook, SiSap, SiKaspersky, SiDocker, SiJsonwebtokens, SiGit } from 'react-icons/si';
import { AnimateOnScroll } from './animate-on-scroll';

const skillCategories = [
  {
    title: 'Desarrollo Backend',
    icon: Code2,
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'API-REST', icon: Code2, color: '#85CED1' },
      { name: 'Axios', icon: SiAxios, color: '#5A29E4' },
      { name: 'Request', icon: Code2, color: '#9CA3AF' },
      { name: 'Scrapping', icon: Globe, color: '#85CED1' },
      { name: 'Azure Services + IA', icon: Cloud, color: '#0078D4' },
    ],
  },
  {
    title: 'Bases de Datos',
    icon: Database,
    skills: [
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'SSMS (SQL Server)', icon: Database, color: '#CC292B' },
    ],
  },
  {
    title: 'Integraciones E-commerce',
    icon: ShoppingCart,
    skills: [
      { name: 'Shopify', icon: SiShopify, color: '#7AB55C' },
      { name: 'Multivende', icon: ShoppingCart, color: '#85CED1' },
      { name: 'Jumpseller', icon: ShoppingCart, color: '#85CED1' },
      { name: 'Vtex', icon: SiVtex, color: '#F71963' },
      { name: 'Facebook', icon: SiFacebook, color: '#1877F2' },
    ],
  },
  {
    title: 'Cloud y DevOps',
    icon: Cloud,
    skills: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'AWS', icon: Cloud, color: '#FF9900' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'Vibe Coding', icon: Sparkles, color: '#85CED1' },
    ],
  },
  {
    title: 'Sistemas ERP y Gestión',
    icon: Server,
    skills: [
      { name: 'SAP', icon: SiSap, color: '#0FAAFF' },
      { name: 'Office 365', icon: FileText, color: '#D83B01' },
    ],
  },
  {
    title: 'Seguridad y Redes',
    icon: Shield,
    skills: [
      { name: 'Forticlient', icon: Shield, color: '#85CED1' },
      { name: 'Kaspersky', icon: SiKaspersky, color: '#006D5B' },
      { name: 'JWT', icon: SiJsonwebtokens, color: '#D63AFF' },
      { name: 'Access Points', icon: Wifi, color: '#85CED1' },
      { name: 'Telefonía IP', icon: Phone, color: '#85CED1' },
    ],
  },
  {
    title: 'Habilidades Blandas',
    icon: Users,
    skills: [
      { name: 'Resolución de problemas', icon: Lightbulb, color: '#85CED1' },
      { name: 'Trabajo en equipo', icon: Users, color: '#85CED1' },
      { name: 'Comunicación efectiva', icon: MessageSquare, color: '#85CED1' },
      { name: 'Pensamiento crítico', icon: Brain, color: '#85CED1' },
      { name: 'Adaptabilidad', icon: RefreshCw, color: '#85CED1' },
      { name: 'Gestión del tiempo', icon: Clock, color: '#85CED1' },
    ],
  },
];

export const Skills = () => {
  return (
    <section id="habilidades" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex items-center gap-3 mb-12">
        <Code2 className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">Habilidades Técnicas</h2>
      </div>

      <AnimateOnScroll>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-accent/30 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3 mb-4">
                <category.icon className="h-5 w-5 text-accent" />
                <h3 className="font-semibold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 rounded-md bg-black/50 px-3 py-1.5 border border-white/5 transition-colors hover:border-accent/50 hover:bg-black/80"
                  >
                    <skill.icon className="h-3.5 w-3.5 shrink-0" style={{ color: skill.color }} />
                    <span className="text-xs font-medium text-gray-300">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AnimateOnScroll>

      {/* Stack Section */}
      <AnimateOnScroll delay={200}>
        <div className="mt-16 rounded-xl border border-accent/20 bg-accent/5 p-8">
          <div className="flex items-center gap-3 mb-4">
            <Bot className="h-6 w-6 text-accent" />
            <h3 className="text-xl font-semibold text-white">Stack de este Portafolio</h3>
          </div>
          <p className="text-gray-400 mb-6 text-sm max-w-3xl">
            Este sitio fue construido utilizando las siguientes tecnologías, con la asistencia de un agente de programación IA para el diseño, desarrollo e integración:
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <SiNextdotjs className="h-4 w-4 text-white" />
              <span className="text-sm text-gray-300">Next.js 16</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <SiReact className="h-4 w-4 text-[#61DAFB]" />
              <span className="text-sm text-gray-300">React 19</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <SiTailwindcss className="h-4 w-4 text-[#06B6D4]" />
              <span className="text-sm text-gray-300">Tailwind CSS 4</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <SiTypescript className="h-4 w-4 text-[#3178C6]" />
              <span className="text-sm text-gray-300">TypeScript</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <SiVercel className="h-4 w-4 text-white" />
              <span className="text-sm text-gray-300">Vercel</span>
            </div>
            <div className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5">
              <Bot className="h-4 w-4 text-accent" />
              <span className="text-sm text-gray-300">Agente de Programación IA</span>
            </div>
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

import type { ComponentType, CSSProperties } from 'react';
import { Code2, Database, ShoppingCart, Server, Shield, Users, Bot, Wifi, Phone, Lightbulb, MessageSquare, Brain, RefreshCw, Clock, Cloud, FileText, Sparkles, Globe } from 'lucide-react';
import { SiNextdotjs, SiReact, SiTailwindcss, SiTypescript, SiVercel, SiNodedotjs, SiAxios, SiMysql, SiShopify, SiVtex, SiFacebook, SiSap, SiKaspersky, SiDocker, SiJsonwebtokens, SiGit } from 'react-icons/si';
import { AnimateOnScroll } from './animate-on-scroll';
import { getDictionary } from '@/lib/i18n/get-dictionary';

type Icon = ComponentType<{ className?: string; style?: CSSProperties }>;

const visuals: Record<string, { icon: Icon; color: string }> = {
  node: { icon: SiNodedotjs, color: '#339933' },
  'api-rest': { icon: Code2, color: '#85CED1' },
  axios: { icon: SiAxios, color: '#5A29E4' },
  request: { icon: Code2, color: '#9CA3AF' },
  scraping: { icon: Globe, color: '#85CED1' },
  azure: { icon: Cloud, color: '#0078D4' },
  mysql: { icon: SiMysql, color: '#4479A1' },
  ssms: { icon: Database, color: '#CC292B' },
  shopify: { icon: SiShopify, color: '#7AB55C' },
  multivende: { icon: ShoppingCart, color: '#85CED1' },
  jumpseller: { icon: ShoppingCart, color: '#85CED1' },
  vtex: { icon: SiVtex, color: '#F71963' },
  facebook: { icon: SiFacebook, color: '#1877F2' },
  docker: { icon: SiDocker, color: '#2496ED' },
  aws: { icon: Cloud, color: '#FF9900' },
  git: { icon: SiGit, color: '#F05032' },
  'vibe-coding': { icon: Sparkles, color: '#85CED1' },
  sap: { icon: SiSap, color: '#0FAAFF' },
  'office-365': { icon: FileText, color: '#D83B01' },
  forticlient: { icon: Shield, color: '#85CED1' },
  kaspersky: { icon: SiKaspersky, color: '#006D5B' },
  jwt: { icon: SiJsonwebtokens, color: '#D63AFF' },
  'access-points': { icon: Wifi, color: '#85CED1' },
  'ip-telephony': { icon: Phone, color: '#85CED1' },
  'problem-solving': { icon: Lightbulb, color: '#85CED1' },
  teamwork: { icon: Users, color: '#85CED1' },
  communication: { icon: MessageSquare, color: '#85CED1' },
  'critical-thinking': { icon: Brain, color: '#85CED1' },
  adaptability: { icon: RefreshCw, color: '#85CED1' },
  'time-management': { icon: Clock, color: '#85CED1' },
};

const categoryIcons: Icon[] = [Code2, Database, ShoppingCart, Cloud, Server, Shield, Users];

const stackVisuals: { icon: Icon; className: string }[] = [
  { icon: SiNextdotjs, className: 'text-white' },
  { icon: SiReact, className: 'text-[#61DAFB]' },
  { icon: SiTailwindcss, className: 'text-[#06B6D4]' },
  { icon: SiTypescript, className: 'text-[#3178C6]' },
  { icon: SiVercel, className: 'text-white' },
  { icon: Bot, className: 'text-accent' },
];

export const Skills = async () => {
  const { skills } = await getDictionary();

  return (
    <section id="habilidades" className="mx-auto max-w-5xl px-6 py-24">
      <div className="flex items-center gap-3 mb-12">
        <Code2 className="h-8 w-8 text-accent" />
        <h2 className="text-3xl font-bold text-white md:text-4xl">{skills.title}</h2>
      </div>

      <AnimateOnScroll>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.categories.map((category, index) => {
            const CategoryIcon = categoryIcons[index] ?? Code2;
            return (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-accent/30 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-4">
                  <CategoryIcon className="h-5 w-5 text-accent" />
                  <h3 className="font-semibold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const visual = visuals[skill.id] ?? { icon: Code2, color: '#85CED1' };
                    const SkillIcon = visual.icon;
                    return (
                      <div
                        key={skill.id}
                        className="flex items-center gap-2 rounded-md bg-black/50 px-3 py-1.5 border border-white/5 transition-colors hover:border-accent/50 hover:bg-black/80"
                      >
                        <SkillIcon className="h-3.5 w-3.5 shrink-0" style={{ color: visual.color }} />
                        <span className="text-xs font-medium text-gray-300">{skill.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </AnimateOnScroll>

      {/* Stack Section */}
      <AnimateOnScroll delay={200}>
        <div className="mt-16 rounded-xl border border-accent/20 bg-accent/5 p-8">
          <div className="flex items-center gap-3 mb-4">
            <Bot className="h-6 w-6 text-accent" />
            <h3 className="text-xl font-semibold text-white">{skills.stack.title}</h3>
          </div>
          <p className="text-gray-400 mb-6 text-sm max-w-3xl">
            {skills.stack.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {skills.stack.items.map((item, index) => {
              const visual = stackVisuals[index] ?? { icon: Bot, className: 'text-accent' };
              const StackIcon = visual.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-md bg-black/50 px-4 py-2 border border-white/5"
                >
                  <StackIcon className={`h-4 w-4 ${visual.className}`} />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      </AnimateOnScroll>
    </section>
  );
};

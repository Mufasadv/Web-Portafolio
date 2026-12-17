import type { Dictionary } from "../types";

const pt: Dictionary = {
  meta: {
    title: "Matias Castro | Desenvolvedor API-REST e Integrações de E-commerce",
    description:
      "Portfólio profissional de Matias Castro, Engenheiro em Computação especializado em APIs REST, Node.js e integrações de e-commerce (Shopify, Vtex, Multivende).",
    keywords: [
      "Desenvolvedor API REST Chile",
      "Integrador Shopify Chile",
      "Desenvolvedor Node.js Santiago",
      "Integrações de e-commerce",
      "Engenheiro em Computação",
      "Automação de fluxos de dados",
    ],
    jobTitle: "Desenvolvedor API-REST e Integrações de E-commerce",
  },
  nav: {
    about: "Sobre mim",
    experience: "Experiência",
    skills: "Habilidades",
    education: "Formação",
    contact: "Contato",
  },
  hero: {
    title: "Engenheiro em Computação |",
    titleAccent: "Especialista em Integrações API-REST",
    description:
      "Conectando ecossistemas de e-commerce com infraestrutura robusta e escalável. Especialista em Node.js, automação de fluxos de dados e gestão de bancos de dados críticos.",
    ctaExperience: "Ver Experiência",
    ctaContact: "Falar comigo",
    imageAlt: "Matias Castro",
  },
  about: {
    title: "Sobre mim",
    paragraphs: [
      [
        { text: "Sou " },
        { text: "Engenheiro em Computação e Informática", em: "strong" },
        { text: " com mais de 5 anos de experiência no setor de tecnologia. Minha especialidade é o desenvolvimento de " },
        { text: "APIs REST", em: "accent" },
        {
          text: " e a integração de ecossistemas de e-commerce, conectando sistemas internos com plataformas como Shopify, Vtex, Multivende e Jumpseller.",
        },
      ],
      [
        {
          text: "Ao longo da minha carreira evoluí do suporte técnico para o desenvolvimento backend, o que me deu uma visão completa da infraestrutura de tecnologia. Foco em criar soluções escaláveis, automatizar fluxos de dados e otimizar a gestão de bancos de dados críticos.",
        },
      ],
      [
        { text: "Minha abordagem combina " },
        { text: "pensamento crítico", em: "strong" },
        { text: " com " },
        { text: "adaptabilidade tecnológica", em: "strong" },
        {
          text: ", o que me permite resolver problemas complexos e colaborar com eficácia em equipes multidisciplinares.",
        },
      ],
      [
        {
          text: "Atualmente busco aplicar minha experiência em projetos desafiadores, contribuindo desde o desenho de arquiteturas robustas até a implementação de integrações que fazem a diferença.",
        },
      ],
    ],
  },
  experience: {
    title: "Experiência Profissional",
    items: [
      {
        role: "Desenvolvedor API-REST",
        company: "VICSA SAFETY COMERCIAL LIMITADA",
        period: "Maio 2022 - Julho 2026",
        description: [
          "Desenho e desenvolvimento de implementações e integrações de API com Node.js usando bibliotecas como Request e Axios.",
          "Integração e automação de fluxos de dados entre sistemas internos e as principais plataformas de e-commerce e gestão, como Shopify, Multivende, Jumpseller e Vtex.",
          "Gestão, otimização e administração de bancos de dados relacionais estruturados usando MySQL e SSMS (SQL Server Management Studio).",
        ],
      },
      {
        role: "Suporte de TI",
        company: "GEA CHILE",
        period: "Janeiro 2021 - Maio 2022",
        description: [
          "Diagnóstico, reparo e configuração de equipamentos de tecnologia (Windows e iOS) de forma presencial e remota.",
          "Administração básica de servidores e suporte técnico de software por meio de fluxos organizados em sistemas de tickets.",
        ],
      },
      {
        role: "Assistente de Informática",
        company: "FH ENGEL",
        period: "Novembro 2020 - Dezembro 2020",
        description: [
          "Suporte técnico direto focado na estabilidade da plataforma interna da organização.",
          "Gestão, levantamento de inventário de TI e carga massiva de transações de vendas no sistema SAP.",
          "Reparo físico e configuração lógica de equipamentos de rede, modems e pontos de acesso.",
        ],
      },
      {
        role: "Agente de Help Desk de TI",
        company: "INVENTA S.A",
        period: "Março 2018 - Dezembro 2019",
        description: [
          "Manutenção contínua, organização logística e auditorias periódicas do inventário de hardware da empresa.",
          "Atendimento e desbloqueio de contas corporativas, além da resolução ágil de incidentes por plataformas de tickets.",
          "Provisionamento, instalação e configuração de terminais de telefonia IP de forma remota e presencial, apoiado em ferramentas de controle como TeamViewer.",
        ],
      },
    ],
  },
  skills: {
    title: "Habilidades Técnicas",
    categories: [
      {
        title: "Desenvolvimento Backend",
        skills: [
          { id: "node", label: "Node.js" },
          { id: "api-rest", label: "API-REST" },
          { id: "axios", label: "Axios" },
          { id: "request", label: "Request" },
          { id: "scraping", label: "Scraping" },
          { id: "azure", label: "Azure Services + IA" },
        ],
      },
      {
        title: "Bancos de Dados",
        skills: [
          { id: "mysql", label: "MySQL" },
          { id: "ssms", label: "SSMS (SQL Server)" },
        ],
      },
      {
        title: "Integrações de E-commerce",
        skills: [
          { id: "shopify", label: "Shopify" },
          { id: "multivende", label: "Multivende" },
          { id: "jumpseller", label: "Jumpseller" },
          { id: "vtex", label: "Vtex" },
          { id: "facebook", label: "Facebook" },
        ],
      },
      {
        title: "Cloud e DevOps",
        skills: [
          { id: "docker", label: "Docker" },
          { id: "aws", label: "AWS" },
          { id: "git", label: "Git" },
          { id: "vibe-coding", label: "Vibe Coding" },
        ],
      },
      {
        title: "Sistemas ERP e Gestão",
        skills: [
          { id: "sap", label: "SAP" },
          { id: "office-365", label: "Office 365" },
        ],
      },
      {
        title: "Segurança e Redes",
        skills: [
          { id: "forticlient", label: "Forticlient" },
          { id: "kaspersky", label: "Kaspersky" },
          { id: "jwt", label: "JWT" },
          { id: "access-points", label: "Access Points" },
          { id: "ip-telephony", label: "Telefonia IP" },
        ],
      },
      {
        title: "Habilidades Interpessoais",
        skills: [
          { id: "problem-solving", label: "Resolução de problemas" },
          { id: "teamwork", label: "Trabalho em equipe" },
          { id: "communication", label: "Comunicação eficaz" },
          { id: "critical-thinking", label: "Pensamento crítico" },
          { id: "adaptability", label: "Adaptabilidade" },
          { id: "time-management", label: "Gestão do tempo" },
        ],
      },
    ],
    stack: {
      title: "Stack deste Portfólio",
      description:
        "Este site foi construído com as seguintes tecnologias, com o auxílio de um agente de programação de IA para design, desenvolvimento e integração:",
      items: [
        "Next.js 16",
        "React 19",
        "Tailwind CSS 4",
        "TypeScript",
        "Vercel",
        "Agente de Programação IA",
      ],
    },
  },
  education: {
    title: "Formação",
    items: [
      {
        degree: "Engenharia Civil em Computação e Informática",
        institution: "Universidad Mayor Manuel Montt – Santiago, Chile",
        period: "2019",
        details:
          "5 anos cursados, incluindo a transição do regime diurno para o noturno. (Incompleto)",
      },
      {
        degree: "Ensino Fundamental e Médio Completo",
        institution: "Liceo Polivalente Santa Juliana Recoleta – Santiago, Chile",
        period: "2010 - 2014",
        details: "",
      },
    ],
  },
  contact: {
    title: "Vamos conversar",
    description:
      "Estou disponível para novos desafios e projetos. Se você procura alguém que possa conectar seus sistemas e otimizar seus fluxos de dados, não hesite em entrar em contato.",
    emailButton: "Enviar E-mail",
    whatsappButton: "WhatsApp",
    note: "Ao clicar, seu aplicativo de e-mail ou WhatsApp abrirá com uma mensagem predefinida. Por favor, complete os dados da sua empresa e da oferta.",
    emailSubject: "Contato pelo seu portfólio",
    emailBody:
      "Olá Matias, sou da empresa [Nome da empresa]. Gostaria de entrar em contato para compartilhar um resumo da nossa oferta: [Detalhes da oferta].",
    whatsappText:
      "Olá Matias, sou da empresa [Nome da empresa]. Gostaria de entrar em contato e compartilhar um resumo da nossa oferta: [Detalhes da oferta].",
  },
  banner: {
    facts: [
      "Você sabia que a cor deste site é a Cor do Ano de 2027: Aqua Splash (Pantone 14-4812)?",
      "Este site é construído com Next.js 16, React 19 e Tailwind CSS 4, com o auxílio de um agente de IA.",
      "Dado de comércio: a integração de e-commerce permite que as empresas sincronizem estoques em tempo real.",
    ],
    timeLabel: "Hora atual no Chile",
    ufLabel: "UF hoje",
    dollarLabel: "Dólar hoje",
    euroLabel: "Euro hoje",
    source: "Fonte: mindicador.cl",
    close: "Fechar banner",
  },
  footer: "© 2026 Matias Castro. Todos os direitos reservados.",
};

export default pt;

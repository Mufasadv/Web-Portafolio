import type { Dictionary } from "../types";

const es: Dictionary = {
  meta: {
    title: "Matias Castro | Desarrollador API-REST & Integraciones E-commerce",
    description:
      "Portafolio profesional de Matias Castro, Ingeniero en Computación especializado en APIs REST, Node.js e integraciones de e-commerce (Shopify, Vtex, Multivende).",
    keywords: [
      "Desarrollador API REST Chile",
      "Integrador Shopify Chile",
      "Desarrollador Node.js Santiago",
      "Integraciones e-commerce",
      "Ingeniero en Computación",
      "Automatización de flujos de datos",
    ],
    jobTitle: "Desarrollador API-REST e Integraciones E-commerce",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    skills: "Habilidades",
    education: "Educación",
    contact: "Contacto",
  },
  hero: {
    title: "Ingeniero en Computación |",
    titleAccent: "Especialista en Integraciones API-REST",
    description:
      "Conectando ecosistemas de e-commerce con infraestructura robusta y escalable. Experto en Node.js, automatización de flujos de datos y gestión de bases de datos críticas.",
    ctaExperience: "Ver Experiencia",
    ctaContact: "Contactar",
    imageAlt: "Matias Castro",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      [
        { text: "Soy " },
        { text: "Ingeniero en Computación e Informática", em: "strong" },
        {
          text: " con más de 5 años de experiencia en el sector tecnológico. Mi especialidad es el desarrollo de ",
        },
        { text: "APIs REST", em: "accent" },
        {
          text: " y la integración de ecosistemas de e-commerce, conectando sistemas internos con plataformas como Shopify, Vtex, Multivende y Jumpseller.",
        },
      ],
      [
        {
          text: "A lo largo de mi carrera he evolucionado desde el soporte técnico hasta el desarrollo backend, lo que me ha dado una visión integral de la infraestructura tecnológica. Me enfoco en crear soluciones escalables, automatizar flujos de datos y optimizar la gestión de bases de datos críticas.",
        },
      ],
      [
        { text: "Mi enfoque combina " },
        { text: "pensamiento crítico", em: "strong" },
        { text: " con " },
        { text: "adaptabilidad tecnológica", em: "strong" },
        {
          text: ", lo que me permite resolver problemas complejos y colaborar eficazmente en equipos multidisciplinarios.",
        },
      ],
      [
        {
          text: "Actualmente busco aplicar mi experiencia en proyectos desafiantes donde pueda aportar valor desde el diseño de arquitecturas robustas hasta la implementación de integraciones que marquen la diferencia.",
        },
      ],
    ],
  },
  experience: {
    title: "Experiencia Profesional",
    items: [
      {
        role: "Desarrollador API-REST",
        company: "VICSA SAFETY COMERCIAL LIMITADA",
        period: "Mayo 2022 - Julio 2026",
        description: [
          "Diseño y desarrollo de implementaciones e integraciones de API utilizando Node.js mediante librerías como Request y Axios.",
          "Integración y automatización de flujos de datos entre sistemas internos y plataformas principales de e-commerce y administración como Shopify, Multivende, Jumpseller y Vtex.",
          "Manejo, optimización y administración de bases de datos relacionales estructuradas utilizando MySQL y SSMS (SQL Server Management Studio).",
        ],
      },
      {
        role: "Soporte TI",
        company: "GEA CHILE",
        period: "Enero 2021 - Mayo 2022",
        description: [
          "Diagnóstico, reparación y configuración de equipamiento tecnológico (Windows y iOS) en modalidades presencial y teletrabajo.",
          "Administración básica de servidores y soporte técnico de software mediante flujos organizados bajo sistemas de tickets.",
        ],
      },
      {
        role: "Asistente de Informática",
        company: "FH ENGEL",
        period: "Noviembre 2020 - Diciembre 2020",
        description: [
          "Soporte técnico directo enfocado en la estabilidad de la plataforma interna de la organización.",
          "Gestión, levantamiento informático y carga masiva de transacciones de ventas dentro del sistema SAP.",
          "Reparación física y configuración lógica de equipos de red, módems y puntos de acceso (Access Point).",
        ],
      },
      {
        role: "Agente Mesa de Ayuda Informática",
        company: "INVENTA S.A",
        period: "Marzo 2018 - Diciembre 2019",
        description: [
          "Mantenimiento continuo, organización logística y auditorías periódicas del inventario de hardware empresarial.",
          "Atención y desbloqueo de cuentas corporativas junto a la resolución ágil de incidencias mediante plataformas de tickets.",
          "Aprovisionamiento, instalación y configuración remota y en terreno de terminales de telefonía IP apoyado en herramientas de control como TeamViewer.",
        ],
      },
    ],
  },
  skills: {
    title: "Habilidades Técnicas",
    categories: [
      {
        title: "Desarrollo Backend",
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
        title: "Bases de Datos",
        skills: [
          { id: "mysql", label: "MySQL" },
          { id: "ssms", label: "SSMS (SQL Server)" },
        ],
      },
      {
        title: "Integraciones E-commerce",
        skills: [
          { id: "shopify", label: "Shopify" },
          { id: "multivende", label: "Multivende" },
          { id: "jumpseller", label: "Jumpseller" },
          { id: "vtex", label: "Vtex" },
          { id: "facebook", label: "Facebook" },
        ],
      },
      {
        title: "Cloud y DevOps",
        skills: [
          { id: "docker", label: "Docker" },
          { id: "aws", label: "AWS" },
          { id: "git", label: "Git" },
          { id: "vibe-coding", label: "Vibe Coding" },
        ],
      },
      {
        title: "Sistemas ERP y Gestión",
        skills: [
          { id: "sap", label: "SAP" },
          { id: "office-365", label: "Office 365" },
        ],
      },
      {
        title: "Seguridad y Redes",
        skills: [
          { id: "forticlient", label: "Forticlient" },
          { id: "kaspersky", label: "Kaspersky" },
          { id: "jwt", label: "JWT" },
          { id: "access-points", label: "Access Points" },
          { id: "ip-telephony", label: "Telefonía IP" },
        ],
      },
      {
        title: "Habilidades Blandas",
        skills: [
          { id: "problem-solving", label: "Resolución de problemas" },
          { id: "teamwork", label: "Trabajo en equipo" },
          { id: "communication", label: "Comunicación efectiva" },
          { id: "critical-thinking", label: "Pensamiento crítico" },
          { id: "adaptability", label: "Adaptabilidad" },
          { id: "time-management", label: "Gestión del tiempo" },
        ],
      },
    ],
    stack: {
      title: "Stack de este Portafolio",
      description:
        "Este sitio fue construido utilizando las siguientes tecnologías, con la asistencia de un agente de programación IA para el diseño, desarrollo e integración:",
      items: [
        "Next.js 16",
        "React 19",
        "Tailwind CSS 4",
        "TypeScript",
        "Vercel",
        "Agente de Programación IA",
      ],
    },
  },
  education: {
    title: "Educación",
    items: [
      {
        degree: "Ingeniería Civil en Computación e Informática",
        institution: "Universidad Mayor Manuel Montt – Santiago, Chile",
        period: "2019",
        details:
          "5 años cursados, completando la transición de régimen diurno a vespertino. (Incompleto)",
      },
      {
        degree: "Educación Básica y Media Completa",
        institution: "Liceo Polivalente Santa Juliana Recoleta – Santiago, Chile",
        period: "2010 - 2014",
        details: "",
      },
    ],
  },
  contact: {
    title: "Hablemos",
    description:
      "Estoy disponible para nuevos desafíos y proyectos. Si buscas a alguien que pueda conectar tus sistemas y optimizar tus flujos de datos, no dudes en contactarme.",
    emailButton: "Enviar Correo",
    whatsappButton: "WhatsApp",
    note: "Al hacer clic, se abrirá tu aplicación de correo o WhatsApp con un mensaje predefinido. Por favor, completa los detalles de tu empresa y oferta.",
    emailSubject: "Contacto desde tu portafolio",
    emailBody:
      "Hola Matias, soy de la empresa [Nombre de la empresa]. Me gustaría contactarte para compartirte un resumen de nuestra oferta: [Detalles de la oferta].",
    whatsappText:
      "Hola Matias, soy de la empresa [Nombre de la empresa]. Me gustaría contactarte y compartirte un resumen de nuestra oferta: [Detalles de la oferta].",
  },
  banner: {
    facts: [
      "Sabías que el color de este sitio es el Color del Año 2027: Aqua Splash (Pantone 14-4812).",
      "Este sitio está construido con Next.js 16, React 19 y Tailwind CSS 4, con asistencia de un agente de IA.",
      "Dato Comercio: La integración de e-commerce permite a las empresas sincronizar inventarios en tiempo real.",
    ],
    timeLabel: "Hora actual en Chile",
    ufLabel: "UF hoy",
    dollarLabel: "Dólar hoy",
    euroLabel: "Euro hoy",
    source: "Fuente: mindicador.cl",
    close: "Cerrar banner",
  },
  footer: "© 2026 Matias Castro. Todos los derechos reservados.",
};

export default es;

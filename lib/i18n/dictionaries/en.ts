import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title: "Matias Castro | API-REST Developer & E-commerce Integrations",
    description:
      "Professional portfolio of Matias Castro, Computer Science Engineer specialized in REST APIs, Node.js and e-commerce integrations (Shopify, Vtex, Multivende).",
    keywords: [
      "API REST developer Chile",
      "Shopify integration developer Chile",
      "Node.js developer Santiago",
      "E-commerce integrations",
      "Computer Science Engineer",
      "Data workflow automation",
    ],
    jobTitle: "API-REST Developer & E-commerce Integrations",
  },
  nav: {
    about: "About",
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
  },
  hero: {
    title: "Computer Science Engineer |",
    titleAccent: "API-REST Integration Specialist",
    description:
      "Connecting e-commerce ecosystems with robust, scalable infrastructure. Expert in Node.js, data workflow automation and critical database management.",
    ctaExperience: "View Experience",
    ctaContact: "Get in touch",
    imageAlt: "Matias Castro",
  },
  about: {
    title: "About me",
    paragraphs: [
      [
        { text: "I am a " },
        { text: "Computer Science Engineer", em: "strong" },
        { text: " with over 5 years of experience in the tech industry. I specialize in " },
        { text: "REST APIs", em: "accent" },
        {
          text: " and e-commerce ecosystem integration, connecting internal systems with platforms such as Shopify, Vtex, Multivende and Jumpseller.",
        },
      ],
      [
        {
          text: "Throughout my career I have grown from technical support into backend development, which gives me a complete view of technology infrastructure. I focus on building scalable solutions, automating data workflows and optimizing critical database management.",
        },
      ],
      [
        { text: "My approach combines " },
        { text: "critical thinking", em: "strong" },
        { text: " with " },
        { text: "technical adaptability", em: "strong" },
        {
          text: ", which lets me solve complex problems and collaborate effectively in multidisciplinary teams.",
        },
      ],
      [
        {
          text: "I am currently looking to apply my experience to challenging projects, contributing from robust architecture design to the implementation of integrations that make a difference.",
        },
      ],
    ],
  },
  experience: {
    title: "Professional Experience",
    items: [
      {
        role: "API-REST Developer",
        company: "VICSA SAFETY COMERCIAL LIMITADA",
        period: "May 2022 - July 2026",
        description: [
          "Design and development of API implementations and integrations with Node.js using libraries such as Request and Axios.",
          "Integration and automation of data workflows between internal systems and major e-commerce and management platforms such as Shopify, Multivende, Jumpseller and Vtex.",
          "Management, optimization and administration of structured relational databases using MySQL and SSMS (SQL Server Management Studio).",
        ],
      },
      {
        role: "IT Support",
        company: "GEA CHILE",
        period: "January 2021 - May 2022",
        description: [
          "Diagnosis, repair and configuration of technology equipment (Windows and iOS) both on site and remotely.",
          "Basic server administration and software support through workflows organized around ticketing systems.",
        ],
      },
      {
        role: "IT Assistant",
        company: "FH ENGEL",
        period: "November 2020 - December 2020",
        description: [
          "Direct technical support focused on the stability of the organization's internal platform.",
          "Management, IT inventory and bulk loading of sales transactions into the SAP system.",
          "Physical repair and logical configuration of network equipment, modems and access points.",
        ],
      },
      {
        role: "IT Help Desk Agent",
        company: "INVENTA S.A",
        period: "March 2018 - December 2019",
        description: [
          "Ongoing maintenance, logistics organization and periodic audits of the company's hardware inventory.",
          "Corporate account support and unlocking, plus fast incident resolution through ticketing platforms.",
          "Provisioning, installation and configuration of IP telephony terminals on site and remotely, supported by control tools such as TeamViewer.",
        ],
      },
    ],
  },
  skills: {
    title: "Technical Skills",
    categories: [
      {
        title: "Backend Development",
        skills: [
          { id: "node", label: "Node.js" },
          { id: "api-rest", label: "API-REST" },
          { id: "axios", label: "Axios" },
          { id: "request", label: "Request" },
          { id: "scraping", label: "Scraping" },
          { id: "azure", label: "Azure Services + AI" },
        ],
      },
      {
        title: "Databases",
        skills: [
          { id: "mysql", label: "MySQL" },
          { id: "ssms", label: "SSMS (SQL Server)" },
        ],
      },
      {
        title: "E-commerce Integrations",
        skills: [
          { id: "shopify", label: "Shopify" },
          { id: "multivende", label: "Multivende" },
          { id: "jumpseller", label: "Jumpseller" },
          { id: "vtex", label: "Vtex" },
          { id: "facebook", label: "Facebook" },
        ],
      },
      {
        title: "Cloud & DevOps",
        skills: [
          { id: "docker", label: "Docker" },
          { id: "aws", label: "AWS" },
          { id: "git", label: "Git" },
          { id: "vibe-coding", label: "Vibe Coding" },
        ],
      },
      {
        title: "ERP & Management Systems",
        skills: [
          { id: "sap", label: "SAP" },
          { id: "office-365", label: "Office 365" },
        ],
      },
      {
        title: "Security & Networking",
        skills: [
          { id: "forticlient", label: "Forticlient" },
          { id: "kaspersky", label: "Kaspersky" },
          { id: "jwt", label: "JWT" },
          { id: "access-points", label: "Access Points" },
          { id: "ip-telephony", label: "IP Telephony" },
        ],
      },
      {
        title: "Soft Skills",
        skills: [
          { id: "problem-solving", label: "Problem solving" },
          { id: "teamwork", label: "Teamwork" },
          { id: "communication", label: "Effective communication" },
          { id: "critical-thinking", label: "Critical thinking" },
          { id: "adaptability", label: "Adaptability" },
          { id: "time-management", label: "Time management" },
        ],
      },
    ],
    stack: {
      title: "This Portfolio's Stack",
      description:
        "This site was built with the following technologies, with the assistance of an AI coding agent for design, development and integration:",
      items: [
        "Next.js 16",
        "React 19",
        "Tailwind CSS 4",
        "TypeScript",
        "Vercel",
        "AI Coding Agent",
      ],
    },
  },
  education: {
    title: "Education",
    items: [
      {
        degree: "Civil Engineering in Computer Science",
        institution: "Universidad Mayor Manuel Montt – Santiago, Chile",
        period: "2019",
        details:
          "5 years completed, including the transition from daytime to evening classes. (Incomplete)",
      },
      {
        degree: "Complete Primary and Secondary Education",
        institution: "Liceo Polivalente Santa Juliana Recoleta – Santiago, Chile",
        period: "2010 - 2014",
        details: "",
      },
    ],
  },
  contact: {
    title: "Let's talk",
    description:
      "I am available for new challenges and projects. If you are looking for someone who can connect your systems and optimize your data workflows, feel free to reach out.",
    emailButton: "Send Email",
    whatsappButton: "WhatsApp",
    note: "Clicking will open your email app or WhatsApp with a pre-filled message. Please complete your company details and offer.",
    emailSubject: "Contact from your portfolio",
    emailBody:
      "Hi Matias, I am from [Company name]. I would like to contact you and share a summary of our offer: [Offer details].",
    whatsappText:
      "Hi Matias, I am from [Company name]. I would like to contact you and share a summary of our offer: [Offer details].",
  },
  banner: {
    facts: [
      "Did you know the color of this site is the 2027 Color of the Year: Aqua Splash (Pantone 14-4812)?",
      "This site is built with Next.js 16, React 19 and Tailwind CSS 4, with the help of an AI agent.",
      "Commerce fact: e-commerce integration lets companies sync inventory in real time.",
    ],
    timeLabel: "Current time in Chile",
    ufLabel: "UF today",
    dollarLabel: "Dollar today",
    euroLabel: "Euro today",
    source: "Source: mindicador.cl",
    close: "Close banner",
  },
  footer: "© 2026 Matias Castro. All rights reserved.",
};

export default en;

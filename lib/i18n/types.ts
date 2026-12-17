export type RichSegment = {
  text: string;
  /** strong = blanco y negrita, accent = Aqua Splash. */
  em?: "strong" | "accent";
};

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    jobTitle: string;
  };
  nav: {
    about: string;
    experience: string;
    skills: string;
    education: string;
    contact: string;
  };
  hero: {
    title: string;
    titleAccent: string;
    description: string;
    ctaExperience: string;
    ctaContact: string;
    imageAlt: string;
  };
  about: {
    title: string;
    paragraphs: RichSegment[][];
  };
  experience: {
    title: string;
    items: {
      role: string;
      company: string;
      period: string;
      description: string[];
    }[];
  };
  skills: {
    title: string;
    categories: {
      title: string;
      skills: { id: string; label: string }[];
    }[];
    stack: {
      title: string;
      description: string;
      items: string[];
    };
  };
  education: {
    title: string;
    items: {
      degree: string;
      institution: string;
      period: string;
      details: string;
    }[];
  };
  contact: {
    title: string;
    description: string;
    emailButton: string;
    whatsappButton: string;
    note: string;
    emailSubject: string;
    emailBody: string;
    whatsappText: string;
  };
  banner: {
    facts: string[];
    timeLabel: string;
    ufLabel: string;
    dollarLabel: string;
    euroLabel: string;
    source: string;
    close: string;
  };
  footer: string;
}

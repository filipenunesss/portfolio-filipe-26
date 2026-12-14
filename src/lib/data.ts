export type Locale = "en" | "pt";

export type Accent = { index: number; color: string };

export type LinkCard = {
  type: "link";
  label: string;
  area: string;
  href: string;
  accent?: Accent;
};

export type ActionCard = {
  type: "action";
  label: string;
  area: string;
  action: "work" | "about";
  accent?: Accent;
};

export type Card = LinkCard | ActionCard;

export type Section = { title: string; items: string[] };

export type Content = {
  locale: Locale;
  htmlLang: string;
  path: string;
  cards: Card[];
  skills: string[];
  availability: string;
  letsTalk: string;
  availabilityAria: string;
  close: string;
  spotifyOpen: string;
  spotifyClose: string;
  meta: { title: string; description: string; ogLocale: string; role: string };
  work: { company: string; period: string; role: string; sections: Section[] };
  about: Section[];
};

export const SITE_URL = "https://filipedev.com.br";
export const EMAIL = "filipeandrenunesramos2@gmail.com";
export const SPOTIFY_PLAYLIST_ID = "2pOmqh61c6eol1k4bSkagw";

export const LINKS = {
  github: "https://github.com/filipenunesss",
  instagram: "https://www.instagram.com/filipenunesss",
  linkedin: "https://www.linkedin.com/in/filipenuness/",
  piex: "https://www.piexagency.com.br",
  entramigos: "https://www.entramigos.com.br",
};

export const SAME_AS = [LINKS.github, LINKS.linkedin, LINKS.instagram, LINKS.piex];

function cards(work: string, about: string, contact: string): Card[] {
  return [
    { type: "action", label: work,         area: "work",       action: "work" },
    { type: "action", label: about,        area: "about",      action: "about" },
    { type: "link",   label: "Piex Agency", area: "piex",      href: LINKS.piex },
    { type: "link",   label: "Entramigos", area: "entramigos", href: LINKS.entramigos, accent: { index: 4, color: "#ff2d55" } },
    { type: "link",   label: contact,      area: "contact",    href: `mailto:${EMAIL}` },
    { type: "link",   label: "LinkedIn",   area: "linkedin",   href: LINKS.linkedin },
    { type: "link",   label: "Github",     area: "github",     href: LINKS.github },
    { type: "link",   label: "Instagram",  area: "instagram",  href: LINKS.instagram },
  ];
}

const EN: Content = {
  locale: "en",
  htmlLang: "en",
  path: "/",
  cards: cards("Work", "About", "Contact"),
  skills: [
    "NEXT.JS ENTHUSIAST",
    "CREATIVE DEVELOPER",
    "WEB DESIGN",
    "UI/UX",
    "MOTION DESIGN",
    "TYPESCRIPT",
    "REACT",
    "AI DESIGN WITH MCP",
    "PAPER & FIGMA",
    "REST APIS",
    "C# & ASP.NET CORE",
  ],
  availability: "Open to work",
  letsTalk: "Let's talk",
  availabilityAria: "Open to work. Message me on LinkedIn",
  close: "Close",
  spotifyOpen: "Open Spotify player",
  spotifyClose: "Close Spotify player",
  meta: {
    title: "Filipe Nunes — Front-end Developer & UX Designer",
    description:
      "Front-end Developer and UX Designer from Brazil. React, Next.js, TypeScript and AI-assisted design with MCP in Paper and Figma. Founder of Piex Agency. Open to work.",
    ogLocale: "en_US",
    role: "Front-end Developer & UX Designer",
  },
  work: {
    company: "Libellus System",
    period: "Sep 2023 - Jan 2026",
    role: "Front-end Developer and UX Designer",
    sections: [
      {
        title: "Web Development",
        items: [
          "Scalable, component-based React applications using Hooks, Context API, and modular architecture for maintainability and reusability.",
          "Performance optimization through efficient rendering, state management, and API consumption (Axios) for fast, stable user experiences.",
        ],
      },
      {
        title: "Design & Collaboration",
        items: [
          "Translating Figma and Miro wireframes into high-fidelity, pixel-accurate interfaces aligned with the design vision.",
          "Cross-functional collaboration with product and design teams to ensure seamless design-to-development handoff.",
        ],
      },
      {
        title: "Mobile Development",
        items: [
          "Native and hybrid mobile applications with Flutter (Dart) and Android Studio (Kotlin/Java), applying clean architecture and reactive state management.",
        ],
      },
      {
        title: "AI-Augmented Development",
        items: [
          "Leveraging LLMs and AI-assisted tooling to accelerate architecture decisions, automate repetitive workflows, and validate implementation approaches.",
        ],
      },
      {
        title: "DevOps & Workflow",
        items: [
          "Git workflows with branching strategies, pull requests, and CI/CD pipelines ensuring code quality, traceability, and team efficiency.",
        ],
      },
    ],
  },
  about: [
    {
      title: "About Me",
      items: [
        "My name is Filipe, I'm 24 years old and I'm from Uberlândia, Minas Gerais, Brazil. I have a degree in Computer Science and I'm passionate about the intersection of UX/UI and development.",
        "Today I'm the founder of Piex Agency, a studio that designs and builds fast, high-converting websites for brands. I also build my own products, like Entramigos, a game giveaway platform for entertainment.",
        "I'm open to Front-end and Design Engineer roles, remote or hybrid.",
      ],
    },
    {
      title: "Skills",
      items: [
        "I have hands-on experience with React, Next.js, TypeScript, and Tailwind CSS in creating responsive, high-performance web applications, with a strong focus on writing clean and maintainable code.",
        "On the back end, I build and consume REST APIs and have working experience with C# and ASP.NET Core. It's not my main focus, but it lets me understand the full flow and work closely with back-end teams.",
        "Experience with mobile development using Flutter and Android Studio, exploring the creation of functional applications with a good user experience.",
        "I have a solid understanding of web development best practices, including version control with Git, testing methodologies, and deployment processes, with a commitment to building scalable and efficient digital products.",
        "I design interfaces end to end in Figma and Framer, from wireframes and design systems to interactive prototypes, and ship them in code.",
        "I use MCP (Model Context Protocol) to design with AI directly in Paper and Figma, letting agents read and write on the canvas to speed up exploration, keep design systems consistent, and shorten the path from design to code.",
      ],
    },
  ],
};

const PT: Content = {
  locale: "pt",
  htmlLang: "pt-BR",
  path: "/pt",
  cards: cards("Experiência", "Sobre", "Contato"),
  skills: [
    "ENTUSIASTA DE NEXT.JS",
    "DESENVOLVEDOR CRIATIVO",
    "WEB DESIGN",
    "UI/UX",
    "MOTION DESIGN",
    "TYPESCRIPT",
    "REACT",
    "DESIGN COM IA VIA MCP",
    "PAPER & FIGMA",
    "APIS REST",
    "C# & ASP.NET CORE",
  ],
  availability: "Aberto a vagas",
  letsTalk: "Vamos conversar",
  availabilityAria: "Aberto a vagas. Fale comigo no LinkedIn",
  close: "Fechar",
  spotifyOpen: "Abrir player do Spotify",
  spotifyClose: "Fechar player do Spotify",
  meta: {
    title: "Filipe Nunes — Desenvolvedor Front-end & UX Designer",
    description:
      "Desenvolvedor Front-end e UX Designer de Uberlândia. React, Next.js, TypeScript e design com IA via MCP no Paper e no Figma. Fundador da Piex Agency. Aberto a vagas.",
    ogLocale: "pt_BR",
    role: "Desenvolvedor Front-end & UX Designer",
  },
  work: {
    company: "Libellus System",
    period: "Set 2023 - Jan 2026",
    role: "Desenvolvedor Front-end e UX Designer",
    sections: [
      {
        title: "Desenvolvimento Web",
        items: [
          "Aplicações React escaláveis e baseadas em componentes, com Hooks, Context API e arquitetura modular para facilitar manutenção e reuso.",
          "Otimização de performance com renderização eficiente, gestão de estado e consumo de APIs (Axios) para experiências rápidas e estáveis.",
        ],
      },
      {
        title: "Design & Colaboração",
        items: [
          "Transformo wireframes do Figma e do Miro em interfaces de alta fidelidade, fiéis ao pixel e alinhadas à visão de design.",
          "Colaboração com times de produto e design para uma passagem de design para desenvolvimento sem atritos.",
        ],
      },
      {
        title: "Desenvolvimento Mobile",
        items: [
          "Aplicativos nativos e híbridos com Flutter (Dart) e Android Studio (Kotlin/Java), aplicando arquitetura limpa e gestão de estado reativa.",
        ],
      },
      {
        title: "Desenvolvimento com IA",
        items: [
          "Uso de LLMs e ferramentas de IA para acelerar decisões de arquitetura, automatizar tarefas repetitivas e validar abordagens de implementação.",
        ],
      },
      {
        title: "DevOps & Fluxo de Trabalho",
        items: [
          "Fluxos de Git com estratégias de branch, pull requests e pipelines de CI/CD, garantindo qualidade de código, rastreabilidade e eficiência do time.",
        ],
      },
    ],
  },
  about: [
    {
      title: "Sobre mim",
      items: [
        "Meu nome é Filipe, tenho 24 anos e sou de Uberlândia, Minas Gerais. Sou formado em Ciência da Computação e apaixonado pelo encontro entre UX/UI e desenvolvimento.",
        "Hoje sou fundador da Piex Agency, um estúdio que cria sites rápidos e que convertem para marcas. Também crio meus próprios produtos, como o Entramigos, uma plataforma de sorteio de games para entretenimento.",
        "Estou aberto a vagas de Front-end e Design Engineer, remotas ou híbridas.",
      ],
    },
    {
      title: "Habilidades",
      items: [
        "Tenho experiência prática com React, Next.js, TypeScript e Tailwind CSS na criação de aplicações web responsivas e de alta performance, com foco em código limpo e fácil de manter.",
        "No back-end, crio e consumo APIs REST e tenho experiência prática com C# e ASP.NET Core. Não é meu foco principal, mas me permite entender o fluxo completo e trabalhar junto com times de back-end.",
        "Experiência com desenvolvimento mobile usando Flutter e Android Studio, criando aplicativos funcionais com boa experiência de uso.",
        "Conheço bem as boas práticas de desenvolvimento web, incluindo versionamento com Git, testes e processos de deploy, sempre buscando produtos digitais escaláveis e eficientes.",
        "Desenho interfaces de ponta a ponta no Figma e no Framer, de wireframes e design systems a protótipos interativos, e levo tudo para o código.",
        "Uso MCP (Model Context Protocol) para fazer design com IA direto no Paper e no Figma, com agentes que leem e escrevem no canvas para acelerar a exploração, manter o design system consistente e encurtar o caminho do design ao código.",
      ],
    },
  ],
};

export const CONTENT: Record<Locale, Content> = { en: EN, pt: PT };

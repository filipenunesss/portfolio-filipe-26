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
  action: "work" | "about" | "projects";
  accent?: Accent;
};

export type Card = LinkCard | ActionCard;

export type Section = { title: string; items: string[] };

export type Media = { type: "image" | "video"; src: string; alt: string; poster?: string; caption?: string };

export type Project = {
  slug: string;
  name: string;
  accent?: Accent;
  logo?: { src: string; width: number; height: number };
  year: string;
  stack: string[];
  summary: string;
  href: string;
  cover?: Media;
  gallery?: Media[];
  context: string;
  problem: string;
  solution: string[];
  results: string[];
  learned?: string;
};

export type ProjectsUI = {
  title: string;
  open: string;
  back: string;
  visit: string;
  stack: string;
  context: string;
  problem: string;
  solution: string;
  results: string;
  learned: string;
};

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
  projectsUI: ProjectsUI;
  projects: Project[];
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

function cards(work: string, about: string, projects: string, contact: string): Card[] {
  return [
    { type: "action", label: work,         area: "work",       action: "work" },
    { type: "action", label: about,        area: "about",      action: "about" },
    { type: "action", label: projects,     area: "projects",   action: "projects" },
    { type: "link",   label: "Piex Agency", area: "piex",      href: LINKS.piex },
    { type: "link",   label: contact,      area: "contact",    href: `mailto:${EMAIL}` },
    { type: "link",   label: "LinkedIn",   area: "linkedin",   href: LINKS.linkedin },
    { type: "link",   label: "Github",     area: "github",     href: LINKS.github },
    { type: "link",   label: "Instagram",  area: "instagram",  href: LINKS.instagram },
  ];
}

const ENTRAMIGOS_MEDIA = "/projects/entramigos";

const ENTRAMIGOS_BASE = {
  slug: "entramigos",
  name: "Entramigos",
  accent: { index: 4, color: "#ff2d55" },
  logo: { src: "/projects/entramigos/logo.webp", width: 498, height: 120 },
  year: "2026",
  stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase", "Vercel"],
  href: LINKS.entramigos,
};

const ENTRAMIGOS_EN: Project = {
  ...ENTRAMIGOS_BASE,
  summary: "A web platform for Secret Santa and group games, with no sign-up and no app.",
  cover: { type: "image", src: `${ENTRAMIGOS_MEDIA}/cover-games.webp`, alt: "Entramigos: five phones showing Secret Santa, Color Friend, Amigo da Onça, the game wheel and the food wheel" },
  gallery: [
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/secret.mp4`, poster: `${ENTRAMIGOS_MEDIA}/secret.webp`, alt: "Secret Santa: each person reveals who they drew on their own phone", caption: "Secret Santa: each person sees who they drew, only on their own phone." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/colors.mp4`, poster: `${ENTRAMIGOS_MEDIA}/colors.webp`, alt: "Color Friend: each person draws a color", caption: "Color Friend: draw a color and bring a gift in that color." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/onca.mp4`, poster: `${ENTRAMIGOS_MEDIA}/onca.webp`, alt: "Amigo da Onça: each person draws their turn in the gift line", caption: "Amigo da Onça: draw your turn, then open or steal a gift." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/wheel.mp4`, poster: `${ENTRAMIGOS_MEDIA}/wheel.webp`, alt: "Game wheel spinning to pick what the group will play", caption: "Game wheel: add the group's ideas and let luck decide, live for everyone." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/food.mp4`, poster: `${ENTRAMIGOS_MEDIA}/food.webp`, alt: "Food wheel spinning to pick what to eat", caption: "Bonus, food wheel: nobody can decide what to eat? The wheel picks." },
  ],
  context:
    "I built Entramigos for the Secret Santa at my girlfriend's company. The first group ran its draw one day after the first commit and, with strong adoption, it became a product open to any group.",
  problem:
    "Paper draws often fail, and existing apps require everyone to sign up, with confusing flows and dated interfaces. Drawing on my UX/UI and front-end experience, the goal was to do it better: a fair, secret draw, accessed through a WhatsApp link, with support for exclusion rules and a simple, carefully designed interface.",
  solution: [
    "Architecture: React 19 and TypeScript SPA (Vite), with lazy routes and Zod validation. Supabase (Postgres) back end and serverless functions on Vercel.",
    "Database-side draw: a security definer RPC shuffles participants with gen_random_uuid() and builds a single cycle, retrying up to 2,000 times to satisfy exclusion rules. Nobody draws themselves and there are no closed pairs.",
    "Security without login: access through UUID tokens, every read and write through RPCs, row level security on all tables with no direct access, rate limiting per IP (stored as a hash) and per invite, strict CSP and HSTS.",
    "Sharing: dynamic per-group Open Graph images with @vercel/og, served to crawlers by user agent with a static fallback. Result card rendered on canvas with a QR code, plus an .ics event.",
    "Real time: wheel synced through Supabase Realtime (broadcast on a private channel), with the client loaded on demand to keep the bundle small.",
    "Operations and quality: data cleanup with pg_cron, keep-alive with Vercel Cron, 33 versioned migrations, and tests with Playwright (e2e) and Vitest.",
  ],
  results: [
    "In production in 5 days, on its own domain.",
    "68 participants in 9 groups in the first two weeks, with no paid media.",
    "76% of participants opened their result.",
    "Zero infrastructure cost and automatic data deletion after 30 to 45 days.",
  ],
};

const ENTRAMIGOS_PT: Project = {
  ...ENTRAMIGOS_BASE,
  summary: "Plataforma web para amigo secreto e brincadeiras em grupo, sem cadastro e sem app.",
  cover: { type: "image", src: `${ENTRAMIGOS_MEDIA}/cover-games.webp`, alt: "Entramigos: cinco celulares mostrando amigo secreto, amigo das cores, amigo da onça, roleta de jogos e roleta da comida" },
  gallery: [
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/secret.mp4`, poster: `${ENTRAMIGOS_MEDIA}/secret.webp`, alt: "Amigo secreto: cada pessoa revela quem tirou no próprio celular", caption: "Amigo secreto: cada um descobre quem tirou, só no próprio celular." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/colors.mp4`, poster: `${ENTRAMIGOS_MEDIA}/colors.webp`, alt: "Amigo das cores: cada pessoa tira uma cor", caption: "Amigo das cores: cada um tira uma cor e leva um presente dessa cor." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/onca.mp4`, poster: `${ENTRAMIGOS_MEDIA}/onca.webp`, alt: "Amigo da onça: cada pessoa tira sua vez na fila da troca", caption: "Amigo da onça: tire sua vez na fila e, na hora, abra ou roube um presente." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/wheel.mp4`, poster: `${ENTRAMIGOS_MEDIA}/wheel.webp`, alt: "Roleta de jogos girando para escolher o que a turma vai jogar", caption: "Roleta de jogos: coloque as ideias da turma e deixe a sorte escolher, ao vivo para todos." },
    { type: "video", src: `${ENTRAMIGOS_MEDIA}/food.mp4`, poster: `${ENTRAMIGOS_MEDIA}/food.webp`, alt: "Roleta da comida girando para escolher o que comer", caption: "Bônus, roleta da comida: bateu a fome e ninguém decide? A roleta escolhe." },
  ],
  context:
    "Criei o Entramigos para o amigo secreto da empresa da minha namorada. O primeiro grupo sorteou um dia após o primeiro commit e, com a boa adesão, o projeto virou um produto aberto a qualquer grupo.",
  problem:
    "Sorteios em papel falham com frequência, e os apps existentes exigem cadastro de todos, têm fluxos confusos e visual datado. Com minha experiência em UX/UI e front-end, a proposta foi fazer melhor: um sorteio justo e secreto, acessado por um link no WhatsApp, com suporte a restrições entre participantes e uma interface simples e bem cuidada.",
  solution: [
    "Arquitetura: SPA em React 19 e TypeScript (Vite), com rotas lazy e validação com Zod. Back-end no Supabase (Postgres) e funções serverless na Vercel.",
    "Sorteio no banco: uma função RPC security definer embaralha os participantes com gen_random_uuid() e forma um ciclo único, com até 2.000 tentativas para atender às restrições. Ninguém tira a si mesmo e não há pares fechados.",
    "Segurança sem login: acesso por tokens UUID, toda leitura e escrita via RPC, RLS em todas as tabelas sem acesso direto, rate limit por IP (armazenado como hash) e por convite, CSP restritiva e HSTS.",
    "Compartilhamento: imagem Open Graph dinâmica por grupo com @vercel/og, servida a crawlers por user-agent e com fallback estático. Cartão do resultado gerado em canvas com QR code e evento .ics.",
    "Tempo real: roleta sincronizada via Supabase Realtime (broadcast em canal privado), com o cliente carregado sob demanda para não pesar no bundle.",
    "Operação e qualidade: limpeza de dados com pg_cron, keep-alive com Vercel Cron, 33 migrations versionadas e testes com Playwright (e2e) e Vitest.",
  ],
  results: [
    "Em produção em 5 dias, com domínio próprio.",
    "68 participantes em 9 grupos nas duas primeiras semanas, sem mídia paga.",
    "76% dos participantes acessaram o resultado.",
    "Custo de infraestrutura zero e exclusão automática dos dados entre 30 e 45 dias.",
  ],
};

const EN: Content = {
  locale: "en",
  htmlLang: "en",
  path: "/",
  cards: cards("Work", "About", "Projects", "Contact"),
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
        "Today I'm the founder of Piex Agency, a studio that designs and builds fast, high-converting websites for brands. I also build my own products, like Entramigos, a platform for groups to run Secret Santa and other party games.",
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
  projectsUI: {
    title: "Projects",
    open: "Read case",
    back: "All projects",
    visit: "Visit site",
    stack: "Stack",
    context: "Context",
    problem: "Problem",
    solution: "What I did",
    results: "Results",
    learned: "What I learned",
  },
  projects: [ENTRAMIGOS_EN],
};

const PT: Content = {
  locale: "pt",
  htmlLang: "pt-BR",
  path: "/pt",
  cards: cards("Experiência", "Sobre", "Projetos", "Contato"),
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
        "Hoje sou fundador da Piex Agency, um estúdio que cria sites rápidos e que convertem para marcas. Também crio meus próprios produtos, como o Entramigos, uma plataforma para grupos sortearem amigo secreto e outras brincadeiras.",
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
  projectsUI: {
    title: "Projetos",
    open: "Ver case",
    back: "Todos os projetos",
    visit: "Visitar site",
    stack: "Stack",
    context: "Contexto",
    problem: "Problema",
    solution: "O que fiz",
    results: "Resultados",
    learned: "Aprendizado",
  },
  projects: [ENTRAMIGOS_PT],
};

export const CONTENT: Record<Locale, Content> = { en: EN, pt: PT };

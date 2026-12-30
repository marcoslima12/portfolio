import type { FigureName } from "@/components/Figures";

export const links = {
  email: "marcos.ant.vital@gmail.com",
  phone: "(81) 99349-4960",
  whatsapp: "https://wa.me/5581993494960",
  linkedin: "https://www.linkedin.com/in/marcos-antonio-vital-lima/",
  github: "https://github.com/marcoslima12",
  resume: "/Curriculo-Marcos-Antonio.pdf",
};

export const navigation = [
  { label: "Trabalho", href: "/#trabalho" },
  { label: "Experiência", href: "/#experiencia" },
  { label: "Competências", href: "/#competencias" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Contato", href: "/#contato" },
];

export interface Work {
  title: string;
  description: string;
  stack: string[];
  figure: FigureName;
  /** Page with the full case study, when there is one. */
  href?: string;
}

export const works: Work[] = [
  {
    title: "Agentes de IA em produção",
    description:
      "Construí um agente de carreira que conversa com o colaborador e decide, a cada etapa, onde buscar os dados para responder conforme o contexto de cada pessoa. Cuidei também da segurança, do custo e da avaliação automática das recomendações feitas por IA.",
    stack: ["Tool calling", "RAG", "Guardrails", "Evals"],
    figure: "agent",
    href: "/trabalho/agente-de-carreira",
  },
  {
    title: "Produto de IA para cliente enterprise",
    description:
      "Ajudei a construir, do zero, um assistente feito para reduzir o tempo operacional de quem lida com muitas mensagens por dia. Fui responsável pelo pipeline que transforma mensagens em dados estruturados e prioridades.",
    stack: ["Python", "LLM", "Dados estruturados"],
    figure: "triage",
    href: "/trabalho/assistente-de-mensagens",
  },
  {
    title: "Controle de acesso por papéis",
    description:
      "Implementei o RBAC de ponta a ponta, do modelo de dados às telas, para que cada um veja e faça apenas o que o seu papel permite.",
    stack: ["Backend", "Frontend", "RBAC"],
    figure: "access",
  },
  {
    title: "Migração de design system",
    description:
      "Protagonizei a migração do design system de um dos produtos principais, com uma base visual única e temas claro e escuro.",
    stack: ["React", "Tailwind", "Design tokens"],
    figure: "themes",
  },
];

export interface Experience {
  company: string;
  link?: string;
  role: string;
  period: string;
  description: string[];
  stack: string[];
}

export const experiences: Experience[] = [
  {
    company: "acaso",
    role: "Desenvolvedor Full Stack Jr",
    period: "out. 2024 – hoje",
    description: [
      "Startup de talent intelligence que usa IA para mapear habilidades e apoiar o desenvolvimento de carreira em grandes empresas.",
      "Em apoio à minha liderança direta, durante a sua ausência, respondi pelo banco de dados, pelo painel administrativo e pelos ambientes de staging e produção.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Django",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "LangChain",
      "LangGraph",
      "Langfuse",
    ],
  },
  {
    company: "LIVE",
    link: "https://portal.cin.ufpe.br/pessoas-e-grupos/grupos-e-associacoes/live/",
    role: "Desenvolvedor Frontend e Scrum Master",
    period: "abr. 2024 – out. 2024",
    description: [
      "Desenvolvi o frontend dos projetos em React e participei das decisões de stack e arquitetura, do levantamento de requisitos e dos testes de usabilidade com stakeholders. Como Scrum Master, conduzi planning, daily e retrospectiva e fiz gestão do backlog.",
    ],
    stack: ["React", "TypeScript", "Scrum"],
  },
  {
    company: "Projeto de educação",
    role: "Desenvolvedor Frontend freelancer",
    period: "dez. 2023 – ago. 2024",
    description: [
      "Desenvolvi uma aplicação web que conecta estudantes, professores, escolas e comunidades, com gestão de cursos e acompanhamento do desempenho dos estudantes. Contribuí também com um gerador de questões por assunto usando o Gemini.",
    ],
    stack: ["React", "TypeScript", "React Query", "Chakra UI", "Firebase"],
  },
  {
    company: "CITi UFPE",
    link: "https://citi.org.br/",
    role: "Gerente de Software",
    period: "dez. 2022 – dez. 2023",
    description: [
      "Montei o backlog, acompanhei squads com Scrum e Kanban e negociei escopo e prazo com os clientes. Também fui o ponto de apoio técnico do time.",
    ],
    stack: ["Scrum", "Kanban", "Gestão de projetos"],
  },
  {
    company: "CITi UFPE",
    link: "https://citi.org.br/",
    role: "Desenvolvedor Web",
    period: "jun. 2022 – dez. 2022",
    description: [
      "Construí sistemas web, no frontend e no backend, com React, Next.js, TypeScript, Node.js, Prisma e Docker.",
    ],
    stack: ["React", "Next.js", "Node.js", "Prisma", "Docker"],
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "shadcn/Radix", "Zod", "i18n", "Design systems"],
  },
  {
    title: "Backend",
    skills: ["Python", "Django", "FastAPI", "Node.js", "REST", "PostgreSQL", "MongoDB"],
  },
  {
    title: "IA e LLM",
    skills: ["Vercel AI SDK", "Tool calling", "RAG", "Streaming", "Evals", "LLM-as-judge", "Guardrails"],
  },
  {
    title: "Qualidade e produto",
    skills: ["pytest", "Sentry", "Amplitude", "Unleash", "Specs e RFCs", "Scrum e Kanban"],
  },
  {
    title: "Em aprofundamento, já usados em produção",
    skills: ["Docker", "GitHub Actions", "AWS", "GCP"],
  },
];

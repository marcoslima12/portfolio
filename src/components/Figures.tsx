/** Simplified drawings of each work. They illustrate the idea, not the real product. */

const AgentFigure = () => (
  <div className="flex w-full max-w-sm flex-col items-center text-sm font-medium">
    <span className="rounded-full border border-line px-4 py-2">Pergunta</span>
    <span className="h-5 w-px bg-line" />
    <span className="rounded-lg bg-content px-5 py-3 font-semibold text-page">
      Agente decide onde buscar
    </span>
    <span className="h-5 w-px bg-line" />
    <div className="grid w-full grid-cols-3 gap-2 text-center text-xs sm:text-sm">
      <span className="rounded-lg border border-line px-2 py-3">Contexto</span>
      <span className="rounded-lg bg-coral px-2 py-3 text-ink">Dados</span>
      <span className="rounded-lg border border-line px-2 py-3">Documentos</span>
    </div>
    <span className="h-5 w-px bg-line" />
    <span className="rounded-full border border-line px-4 py-2">Resposta</span>
  </div>
);

const messages = [
  { priority: "Alta", width: "w-4/5", color: "bg-coral text-ink" },
  { priority: "Alta", width: "w-3/5", color: "bg-coral text-ink" },
  { priority: "Média", width: "w-2/3", color: "bg-content text-page" },
  { priority: "Baixa", width: "w-1/2", color: "border border-line" },
];

const TriageFigure = () => (
  <div className="w-full max-w-sm space-y-2">
    {messages.map(({ priority, width, color }, index) => (
      <div key={index} className="flex items-center gap-4 rounded-lg border border-line p-3">
        <span className="flex-1 space-y-2">
          <span className={`block h-2 rounded-full bg-current opacity-60 ${width}`} />
          <span className="block h-2 w-1/3 rounded-full bg-current opacity-20" />
        </span>
        <span className={`w-16 rounded-full py-1 text-center text-xs font-semibold ${color}`}>
          {priority}
        </span>
      </div>
    ))}
  </div>
);

const roles = [
  { name: "Pessoa", permissions: [true, false, false] },
  { name: "Gestão", permissions: [true, true, false] },
  { name: "Admin", permissions: [true, true, true] },
];

const AccessFigure = () => (
  <div className="grid w-full max-w-sm grid-cols-4 items-center gap-2 text-center text-sm">
    <span />
    {["Ver", "Editar", "Gerir"].map((action) => (
      <span key={action} className="font-medium">
        {action}
      </span>
    ))}
    {roles.map(({ name, permissions }) => (
      <div key={name} className="contents">
        <span className="text-left font-medium">{name}</span>
        {permissions.map((isAllowed, index) => (
          <span
            key={index}
            className={`grid h-12 place-items-center rounded-lg ${
              isAllowed ? "bg-content text-page" : "border border-dashed border-line"
            }`}
          >
            {isAllowed && (
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="m3 8 3.5 3.5L13 5" fill="none" stroke="currentColor" strokeWidth="2.5" />
              </svg>
            )}
          </span>
        ))}
      </div>
    ))}
  </div>
);

const ThemePanel = ({ className }: { className: string }) => (
  <div className={`flex-1 space-y-3 p-5 ${className}`}>
    <span className="block h-8 w-8 rounded-full bg-coral" />
    <span className="block h-2.5 w-4/5 rounded-full bg-current" />
    <span className="block h-2 w-full rounded-full bg-current opacity-30" />
    <span className="block h-2 w-2/3 rounded-full bg-current opacity-30" />
    <span className="!mt-6 block h-8 w-20 rounded-full bg-coral" />
  </div>
);

const ThemesFigure = () => (
  <div className="flex w-full max-w-sm overflow-hidden rounded-xl border border-line">
    <ThemePanel className="bg-white text-ink" />
    <ThemePanel className="bg-ink text-white" />
  </div>
);

const figures = {
  agent: AgentFigure,
  triage: TriageFigure,
  access: AccessFigure,
  themes: ThemesFigure,
};

export type FigureName = keyof typeof figures;

export const Figure = ({ name }: { name: FigureName }) => {
  const Drawing = figures[name];

  return (
    <div
      aria-hidden="true"
      className="flex min-h-[20rem] items-center justify-center rounded-2xl bg-surface p-6 sm:p-10"
    >
      <Drawing />
    </div>
  );
};

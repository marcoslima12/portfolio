export const About = () => (
  <div className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-16">
    <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-muted">
      <p className="text-2xl font-semibold leading-snug text-content lg:text-3xl">
        Gosto de entender o porquê de cada entrega.
      </p>
      <p>
        Escrevo a proposta, discuto o caminho com os times envolvidos e acompanho até a validação. Trabalho bem com qualquer time, técnico ou
        não.
      </p>
      <p>
        Esse cuidado vem também da minha experiência com gestão de software e Scrum, em que
        organizei backlog, conduzi o time e negociei escopo e prazo com clientes.
      </p>
    </div>
    <dl className="space-y-6">
      <div>
        <dt className="font-bold">Formação</dt>
        <dd className="mt-1 text-muted">
          Sistemas de Informação, Centro de Informática da UFPE, 2022 a 2026
        </dd>
      </div>
      <div>
        <dt className="font-bold">Idiomas</dt>
        <dd className="mt-1 text-muted">
          Português nativo e inglês fluente, com intercâmbio de 5 meses no Canadá
        </dd>
      </div>
      <div>
        <dt className="font-bold">Localização</dt>
        <dd className="mt-1 text-muted">Recife, PE. Aberto a trabalho remoto</dd>
      </div>
    </dl>
  </div>
);

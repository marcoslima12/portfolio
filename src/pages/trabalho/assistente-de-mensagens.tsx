import { CaseStudy, type CaseStudySection } from "@/components/CaseStudy";

const description =
  "Estudo de caso de um assistente de IA que organiza demandas e explica o que é prioridade.";

const sections: CaseStudySection[] = [
  {
    title: "O problema",
    paragraphs: [
      "Pessoas que deveriam cuidar de demandas táticas e estratégicas passavam boa parte do dia respondendo a pedidos operacionais. A caixa de entrada também tomava tempo, porque tudo chegava misturado e não dava para saber o que era mais urgente.",
      "O assistente organiza essas mensagens em uma fila única, separa pedidos de avisos e explica por que cada item é ou não prioridade.",
    ],
  },
  {
    title: "A decisão difícil",
    paragraphs: [
      "O assistente poderia responder às mensagens sozinho desde o início. Decidimos que ele só sugere, e a pessoa revisa e envia.",
      "Uma resposta errada enviada em nome de alguém é difícil de desfazer. Nesta primeira fase, o assistente reúne informações e aprende os padrões de cada pessoa. A ideia é dar mais autonomia a ele só quando houver dados suficientes para responder com segurança.",
    ],
  },
  {
    title: "O que deu errado",
    paragraphs: [
      "A primeira experiência de uso não ficou boa. O formato não se encaixava na rotina das pessoas, e usar o assistente virava uma etapa a mais.",
      "Aprendi que organizar bem as mensagens não bastava. Era preciso entender melhor quem usaria o assistente, e em que momento do dia, para chegar a um formato melhor.",
    ],
  },
  {
    title: "O resultado",
    paragraphs: [
      "Com a fila organizada, a pessoa vê o que é prioridade, o que pode esperar e o que é ruído. Isso acelerou a ação no que importava e adiantou processos repetitivos.",
    ],
  },
];

export default function MessageAssistantCaseStudy() {
  return (
    <CaseStudy
      title="Um assistente que mostra"
      highlight="o&nbsp;que é prioridade"
      description={description}
      figure="triage"
      sections={sections}
    />
  );
}

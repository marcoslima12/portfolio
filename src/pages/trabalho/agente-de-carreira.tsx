import { CaseStudy, type CaseStudySection } from "@/components/CaseStudy";

const description =
  "Estudo de caso de um agente de IA que ajuda o colaborador a montar seu plano de desenvolvimento individual.";

const sections: CaseStudySection[] = [
  {
    title: "O problema",
    paragraphs: [
      "Definir um objetivo de carreira e saber como chegar até ele é difícil. A resposta depende do momento de cada pessoa: experiências, pontos fortes, pontos a melhorar e feedbacks recebidos.",
      "O agente conversa com o colaborador e usa como contexto todo o conjunto de dados que a empresa tem sobre ele. Com isso, ajuda a montar o plano de desenvolvimento individual (PDI).",
    ],
  },
  {
    title: "A decisão difícil",
    paragraphs: [
      "No início, o modelo de IA recebia todo o contexto da pessoa de uma vez. Com tanta informação junta, ele podia ler só uma parte ou tirar conclusões que os dados não sustentavam.",
      "Mudamos para um agente que recebe o básico e consulta o resto quando precisa. Assim, dá para saber de qual consulta saiu cada afirmação. Em troca, cada resposta exige mais chamadas ao modelo e pode demorar mais. Para compensar, implementei o reaproveitamento de consultas e passei a mostrar o progresso enquanto a pessoa espera.",
    ],
  },
  {
    title: "O que deu errado",
    paragraphs: [
      "O agente chegou a inventar links de cursos e livros. Em um plano de carreira, uma recomendação falsa custa a confiança da pessoa.",
      "Avaliamos montar uma lista fixa de conteúdos aprovados e também formas de verificar cada página. Ficamos com a verificação. Criei uma camada que confere se o link existe e se o conteúdo corresponde ao que o agente recomendou. Quando a checagem falha, ele tenta de novo.",
    ],
  },
  {
    title: "O resultado",
    paragraphs: [
      "O colaborador consegue montar, em uma conversa, um PDI ligado ao seu contexto, com objetivos definidos e recomendações verificadas.",
    ],
  },
];

export default function CareerAgentCaseStudy() {
  return (
    <CaseStudy
      title="Um agente de carreira que"
      highlight="consulta antes de responder"
      description={description}
      figure="agent"
      sections={sections}
    />
  );
}

import Head from "next/head";
import { Contact } from "@/components/Contact";
import { Figure } from "@/components/Figures";
import { Header } from "@/components/Header";

const title = "Um agente de carreira que consulta antes de responder";
const description =
  "Estudo de caso de um agente de IA que ajuda o colaborador a montar seu plano de desenvolvimento individual.";

const sections = [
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
    <>
      <Head>
        <title>{`${title} | marcante`}</title>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <meta name="theme-color" content="#FF8A5C" />
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="pt_BR" />
      </Head>
      <Header />
      <main id="inicio" className="container py-12 lg:py-20">
        <h1 className="heading max-w-4xl text-[2.25rem] leading-[1.2] sm:text-[3rem] lg:text-[3.75rem]">
          Um agente de carreira que <span className="marker">consulta antes de responder</span>
        </h1>
        <p className="mt-6 text-lg text-muted">Desenvolvedor full stack na Acaso</p>
        <div className="mt-12 lg:mt-16">
          <Figure name="agent" />
        </div>
        {sections.map(({ title: heading, paragraphs }) => (
          <section key={heading} className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="heading text-2xl lg:text-3xl">{heading}</h2>
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </main>
      <Contact />
    </>
  );
}

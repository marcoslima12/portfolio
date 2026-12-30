import Head from "next/head";
import { Contact } from "@/components/Contact";
import { Figure, type FigureName } from "@/components/Figures";
import { Header } from "@/components/Header";

export interface CaseStudySection {
  title: string;
  paragraphs: string[];
}

interface CaseStudyProps {
  title: string;
  /** End of the title, drawn with the highlighter stroke. */
  highlight: string;
  description: string;
  figure: FigureName;
  sections: CaseStudySection[];
}

export const CaseStudy = ({ title, highlight, description, figure, sections }: CaseStudyProps) => {
  const fullTitle = `${title} ${highlight}`;

  return (
    <>
      <Head>
        <title>{`${fullTitle} | marcante`}</title>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <meta name="theme-color" content="#FF8A5C" />
        <meta name="description" content={description} />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:locale" content="pt_BR" />
      </Head>
      <Header />
      <main id="inicio" className="container py-12 lg:py-20">
        <h1 className="heading max-w-4xl text-[2.25rem] leading-[1.2] sm:text-[3rem] lg:text-[3.75rem]">
          {title} <span className="marker">{highlight}</span>
        </h1>
        <p className="mt-6 text-lg text-muted">Desenvolvedor full stack na Acaso</p>
        <div className="mt-12 lg:mt-16">
          <Figure name={figure} />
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
};

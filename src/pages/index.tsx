import Head from "next/head";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { ExperienceList } from "@/components/ExperienceList";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { QualityStatement } from "@/components/QualityStatement";
import { Section } from "@/components/Section";
import { SkillTable } from "@/components/SkillTable";
import { WorkList } from "@/components/WorkList";

const title = "marcante | Marcos Antonio, Engenheiro de Software Full Stack";
const description =
  "Engenheiro de software full stack com foco em produto e IA aplicada. React, Next.js, TypeScript e Python.";

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <meta name="theme-color" content="#FF8A5C" />
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
      </Head>
      <Header />
      <main>
        <Hero />
        <Section id="trabalho" title="Trabalho em destaque">
          <WorkList />
        </Section>
        <QualityStatement />
        <Section id="experiencia" title="Experiência">
          <ExperienceList />
        </Section>
        <Section id="competencias" title="Competências">
          <SkillTable />
        </Section>
        <Section id="sobre" title="Sobre">
          <About />
        </Section>
      </main>
      <Contact />
    </>
  );
}

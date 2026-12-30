import Image from "next/image";
import photo from "@/assets/marcos.jpeg";
import { links } from "@/data/profile";

export const Hero = () => (
  <section id="inicio" className="border-b border-line">
    <div className="container grid items-end gap-12 pt-12 lg:grid-cols-[1.45fr_1fr] lg:gap-16 lg:pt-16">
      <div className="lg:pb-20">
        <h1 className="heading text-[2.5rem] leading-[1.14] sm:text-[3.75rem] xl:text-[4.25rem]">
          Engenheiro de software que{" "}
          <span className="marker">começa antes do código</span>
        </h1>
        <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted">
          Sou <strong className="text-content">Marcos Antonio</strong>, mas pode me chamar de
          Marcante. Trabalho como desenvolvedor full stack, com foco em produto e IA aplicada. Tenho 4 anos de
          experiência em produtos web, os últimos 2 em uma startup de IA.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 sm:gap-x-8">
          <a href={links.resume} download className="button button-primary">
            Baixar currículo
          </a>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link py-2">
            LinkedIn
          </a>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link py-2">
            GitHub
          </a>
        </div>
      </div>
      <Image
        src={photo}
        alt="Marcos Antonio trabalhando no notebook"
        priority
        sizes="(min-width: 1024px) 480px, 100vw"
        className="aspect-[4/3] w-full rounded-t-2xl object-cover object-[35%_30%] lg:aspect-[4/5]"
      />
    </div>
  </section>
);

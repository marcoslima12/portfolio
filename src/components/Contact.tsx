import { Logo } from "@/components/Logo";
import { links } from "@/data/profile";

export const Contact = () => (
  <footer id="contato" className="bg-ink text-white">
    <div className="container py-20 lg:py-28">
      <Logo className="mb-10 text-3xl" />
      <h2 className="heading max-w-4xl text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
        Quer trocar uma ideia sobre produto, IA ou desenvolvimento?
      </h2>
      <a href={`mailto:${links.email}`} className="button button-accent mt-10 max-w-full break-all">
        {links.email}
      </a>
      <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 pt-6">
        <li>
          <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
            WhatsApp {links.phone}
          </a>
        </li>
        <li>
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
            LinkedIn
          </a>
        </li>
        <li>
          <a href={links.github} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">
            GitHub
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

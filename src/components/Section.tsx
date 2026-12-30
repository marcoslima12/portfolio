import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export const Section = ({ id, title, children }: SectionProps) => (
  <section id={id} aria-labelledby={`${id}-title`} className="container py-20 lg:py-28">
    <h2 id={`${id}-title`} className="heading text-3xl lg:text-5xl">
      {title}
    </h2>
    <div className="mt-10 lg:mt-16">{children}</div>
  </section>
);

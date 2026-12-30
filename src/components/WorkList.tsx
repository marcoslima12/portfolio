import Link from "next/link";
import { Figure } from "@/components/Figures";
import { works } from "@/data/profile";

export const WorkList = () => (
  <div className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-16 lg:gap-y-24">
    {works.map(({ title, description, stack, figure, href }) => (
      <article key={title}>
        <Figure name={figure} />
        <h3 className="mt-6 text-2xl font-bold">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{description}</p>
        <p className="mt-4 text-sm font-semibold">{stack.join(", ")}</p>
        {href && (
          <Link href={href} className="link mt-4 inline-block py-2">
            Ler o estudo de caso<span className="sr-only">: {title}</span>
          </Link>
        )}
      </article>
    ))}
  </div>
);

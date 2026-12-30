import { experiences } from "@/data/profile";

export const ExperienceList = () => (
  <ol className="border-b border-line">
    {experiences.map(({ company, link, role, period, description, stack }) => (
      <li
        key={`${company}-${role}`}
        className="grid gap-4 border-t border-line py-8 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-10"
      >
        <div>
          <h3 className="text-xl font-bold">
            {link ? (
              <a href={link} target="_blank" rel="noopener noreferrer" className="link">
                {company}
              </a>
            ) : (
              company
            )}
          </h3>
          <p className="mt-1 font-medium">{role}</p>
          <p className="mt-1 text-sm text-muted">{period}</p>
        </div>
        <div className="max-w-2xl">
          <div className="space-y-3 leading-relaxed text-muted">
            {description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-4 text-sm font-semibold">{stack.join(", ")}</p>
        </div>
      </li>
    ))}
  </ol>
);

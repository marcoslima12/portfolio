import { skillGroups } from "@/data/profile";

export const SkillTable = () => (
  <dl className="border-b border-line">
    {skillGroups.map(({ title, skills }) => (
      <div
        key={title}
        className="grid gap-2 border-t border-line py-6 lg:grid-cols-[1fr_2fr] lg:gap-16"
      >
        <dt className="font-bold">{title}</dt>
        <dd className="text-lg leading-relaxed text-muted">{skills.join(", ")}</dd>
      </div>
    ))}
  </dl>
);

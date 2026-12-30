interface LogoProps {
  className?: string;
}

/** The code comment slashes, drawn as two highlighter strokes. Scales with the font size. */
export const Logo = ({ className = "" }: LogoProps) => (
  <span
    className={`inline-flex items-center whitespace-nowrap font-extrabold leading-none tracking-[-0.04em] [font-stretch:112%] ${className}`}
  >
    <svg viewBox="0 0 62 86" aria-hidden="true" className="mr-[0.2em] h-[0.86em] w-[0.62em] fill-coral">
      <path d="M19 1 31 4 14 85 1 82zM48 1 61 4 44 85 31 82z" />
    </svg>
    marcante
  </span>
);

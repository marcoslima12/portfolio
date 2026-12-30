import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/Logo";
import { navigation } from "@/data/profile";
import { useThemeToggle } from "@/hooks/useTheme";

const ThemeToggle = () => {
  const toggleTheme = useThemeToggle();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Alternar entre tema claro e escuro"
      className="grid h-11 w-11 place-items-center rounded-full hover:bg-surface"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M10 2a8 8 0 0 1 0 16z" fill="currentColor" />
      </svg>
    </button>
  );
};

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-page">
      <div className="container flex h-16 items-center justify-between lg:h-20">
        <Link href="/#inicio" aria-label="marcante, início" className="flex">
          <Logo className="text-2xl lg:text-[1.75rem]" />
        </Link>

        <div className="flex items-center gap-2">
          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex">
              {navigation.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="px-4 py-3 text-sm font-medium decoration-coral decoration-2 underline-offset-8 hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="menu-mobile"
            onClick={() => setIsOpen((open) => !open)}
            className="h-11 px-2 text-sm font-semibold lg:hidden"
          >
            {isOpen ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      <nav
        id="menu-mobile"
        aria-label="Menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto bg-page lg:hidden"
      >
        <ul className="container py-4">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} onClick={() => setIsOpen(false)} className="block py-4 text-2xl font-semibold">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

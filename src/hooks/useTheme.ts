import { useCallback } from "react";

/** The initial theme is set by the inline script in _document, before first paint. */
export const useThemeToggle = () =>
  useCallback(() => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, []);

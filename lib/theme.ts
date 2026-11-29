export type ThemeMode = "dark" | "system" | "light";
export type ResolvedTheme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

export function isThemeMode(value: string | null): value is ThemeMode {
  return value === "dark" || value === "system" || value === "light";
}

/**
 * Inline pre-hydration script that applies the saved or system theme before paint
 * to prevent a light-mode flash on load.
 */
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

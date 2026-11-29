import { useTheme } from "../context/ThemeContext";

// Aucune prop : le thème est lu directement dans le contexte
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      {theme === "light" ? "Mode sombre" : "Mode clair"}
    </button>
  );
}

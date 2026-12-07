import { Icon } from './Icon';

// Cambia entre modo claro y oscuro y recuerda la elección
export function toggleTheme() {
  const dark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch (e) {
    // el navegador no permite guardar la preferencia: no pasa nada
  }
}

export function ThemeToggle({ className = '' }) {
  return (
    <button
      type="button"
      id="theme-toggle"
      onClick={toggleTheme}
      aria-label="Cambiar entre modo claro y oscuro"
      title="Modo claro / oscuro"
      className={`p-space-xs rounded-xl hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors ${className}`}
    >
      <Icon name="dark_mode" className="text-[22px] dark:hidden" />
      <Icon name="light_mode" className="text-[22px] hidden dark:inline" />
    </button>
  );
}

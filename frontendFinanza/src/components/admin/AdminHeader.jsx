import { Button, Icon, ThemeToggle } from '../ui';

// Barra superior del panel de administración
export default function AdminHeader({ email, onLogout }) {
  return (
    <header className="h-16 bg-surface-container-lowest shadow-[0_1px_8px_rgba(0,0,0,0.04)] flex items-center justify-between px-space-lg">
      <div className="flex items-center gap-space-sm">
        <img alt="logo" className="h-9 w-auto object-contain" src="/logo.png" />
        <div>
          <p className="font-label-lg text-label-lg text-on-surface">Panel de administración</p>
          <p className="font-label-sm text-label-sm text-on-surface-variant">Modo administrador</p>
        </div>
      </div>
      <div className="flex items-center gap-space-sm">
        <span className="hidden md:block font-label-md text-label-md text-on-surface-variant">{email}</span>
        <ThemeToggle />
        <Button variant="soft" onClick={onLogout}>
          <Icon name="logout" className="text-[18px]" />
          Salir
        </Button>
      </div>
    </header>
  );
}

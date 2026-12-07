// Contenedor estándar de las pantallas privadas
export function Page({ children }) {
  return <div className="flex flex-col w-full pb-space-xl">{children}</div>;
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <header className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-space-md mb-space-lg">
      <div>
        <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">{title}</h1>
        {subtitle && <p className="font-body-md text-body-md text-on-surface-variant mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-space-sm">{children}</div>}
    </header>
  );
}

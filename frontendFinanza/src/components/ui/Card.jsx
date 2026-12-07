import { IconBadge, Icon } from './Icon';

export function Card({ className = '', children }) {
  return <div className={`bg-surface-container-lowest rounded-2xl p-space-lg shadow-sm ${className}`}>{children}</div>;
}

// Tarjeta con título (y un icono o una acción opcionales a la derecha)
export function SectionCard({ title, icon, action, className = '', children }) {
  return (
    <Card className={className}>
      <div className="flex flex-wrap items-center justify-between gap-space-sm mb-space-md">
        <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-space-xs">
          {icon && <Icon name={icon} />}
          {title}
        </h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

// Tarjeta de indicador: etiqueta, valor grande y una línea de apoyo.
// Con `icon` muestra el icono en una esquina (estilo del dashboard). `children` va debajo (p. ej. una barra).
export function StatCard({ label, value, hint, valueClass = 'text-on-surface', size = 'lg', icon, iconTone, children }) {
  const valueSize = size === 'lg' ? 'font-headline-lg text-headline-lg' : 'font-headline-md text-headline-md';
  const labelClass = 'font-label-md text-label-md text-on-surface-variant uppercase tracking-wider';

  return (
    <Card className="flex flex-col justify-between">
      {icon ? (
        <div className="flex items-center justify-between mb-space-sm">
          <span className={labelClass}>{label}</span>
          <IconBadge icon={icon} tone={iconTone} size="sm" />
        </div>
      ) : (
        <p className={labelClass}>{label}</p>
      )}
      <div className={`${valueSize} font-extrabold tracking-tight mt-1 ${valueClass}`}>{value}</div>
      {hint && <div className="font-label-sm text-label-sm text-on-surface-variant mt-1">{hint}</div>}
      {children}
    </Card>
  );
}

const STAT_COLUMNS = 'grid-cols-1 sm:grid-cols-3';

// Fila de StatCard. `columns` son las clases de columnas de Tailwind.
export function StatGrid({ columns = STAT_COLUMNS, children }) {
  return <section className={`grid ${columns} gap-space-md mb-space-lg`}>{children}</section>;
}

// Cuadrícula de tarjetas de lista (cuentas, presupuestos, metas)
export function CardGrid({ children }) {
  return <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-space-md">{children}</section>;
}

// Tarjeta de un elemento: insignia + título/subtítulo a la izquierda, `aside` a la derecha y el contenido debajo
export function EntityCard({ badge, title, subtitle, aside, children }) {
  return (
    <Card className="flex flex-col gap-space-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-space-sm min-w-0">
          {badge}
          <div className="min-w-0">
            <p className="font-label-lg text-label-lg text-on-surface truncate">{title}</p>
            {subtitle && <p className="font-label-sm text-label-sm text-on-surface-variant">{subtitle}</p>}
          </div>
        </div>
        {aside}
      </div>
      {children}
    </Card>
  );
}

import { Button } from './Button';

// Pestañas para filtrar una lista. tabs = [[valor, texto], ...]
export function FilterTabs({ tabs, value, onChange, size = 'md', className = '' }) {
  const padding = size === 'sm' ? 'py-1' : 'py-1.5';
  return (
    <div className={`flex flex-wrap gap-space-xs ${className}`}>
      {tabs.map(([tabValue, text]) => (
        <button
          key={tabValue}
          type="button"
          onClick={() => onChange(tabValue)}
          className={`px-space-md ${padding} rounded-xl font-label-md text-label-md transition-all ${
            value === tabValue ? 'bg-primary text-on-primary' : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

// Pie de paginación. `meta` es el objeto de paginación de la API; `noun` el nombre de lo que se lista.
export function Pagination({ meta, onPage, noun = 'registros' }) {
  return (
    <div className="flex items-center justify-between mt-space-md">
      <span className="font-label-md text-label-md text-on-surface-variant">
        Página {meta.current_page} de {meta.last_page} · {meta.total} {noun}
      </span>
      <div className="flex gap-space-xs">
        <Button variant="soft" disabled={meta.current_page <= 1} onClick={() => onPage(meta.current_page - 1)}>
          Anterior
        </Button>
        <Button variant="soft" disabled={meta.current_page >= meta.last_page} onClick={() => onPage(meta.current_page + 1)}>
          Siguiente
        </Button>
      </div>
    </div>
  );
}

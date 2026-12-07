import CategoryBadge from '../categories/CategoryBadge';

// Lista de categorías globales
export default function CategoryList({ categories }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-space-sm">
      {categories.map((c) => (
        <li key={c.id} className="flex items-center gap-space-sm bg-surface-container-low rounded-xl p-space-sm">
          <CategoryBadge category={c} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="font-label-lg text-label-lg text-on-surface truncate">{c.name}</p>
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              {c.type === 'expense' ? 'Gasto' : 'Ingreso'} · {c.transactions_count} transacciones
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

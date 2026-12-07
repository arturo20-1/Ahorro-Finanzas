import { money, percent, shortDate } from '../../lib/format';
import { Button, EntityCard, Icon, ProgressSummary } from '../ui';
import CategoryBadge from '../categories/CategoryBadge';

const STATUS = {
  ok: { text: 'Saludable', chip: 'bg-primary-fixed text-on-primary-fixed' },
  warning: { text: 'En precaución', chip: 'bg-tertiary-fixed text-on-tertiary-fixed' },
  exceeded: { text: 'Excedido', chip: 'bg-error-container text-on-error-container' },
};

// Tarjeta de un presupuesto: cuánto se ha gastado de su límite
export default function BudgetCard({ budget: b, onEdit, onDelete }) {
  const status = STATUS[b.status];
  const caption = b.remaining >= 0 ? `Te quedan ${money(b.remaining)} (${percent(b.percent)} usado)` : `Te pasaste por ${money(Math.abs(b.remaining))}`;

  return (
    <EntityCard
      badge={<CategoryBadge category={b.category} />}
      title={b.category.name}
      subtitle={`${shortDate(b.start_date)} - ${shortDate(b.end_date)}`}
      aside={<span className={`px-2 py-0.5 rounded-full font-label-sm text-label-sm font-bold whitespace-nowrap ${status.chip}`}>{status.text}</span>}
    >
      <ProgressSummary amount={b.spent} total={b.amount_limit} percent={b.percent} tone={b.status} caption={caption} />

      <div className="flex justify-end gap-space-xs">
        <Button variant="soft" onClick={onEdit}>
          <Icon name="tune" className="text-[18px]" />
          Ajustar
        </Button>
        <Button variant="ghost" onClick={onDelete} aria-label="Eliminar presupuesto">
          <Icon name="delete" className="text-[18px]" />
        </Button>
      </div>
    </EntityCard>
  );
}

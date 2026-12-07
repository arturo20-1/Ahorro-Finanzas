import { shortDate, money } from '../../lib/format';
import { EntityCard, IconBadge, IconButton } from '../ui';

// Tarjeta de una cuenta con su saldo y el movimiento del mes
export default function AccountCard({ account: a, busy, onEdit, onDelete }) {
  return (
    <EntityCard
      badge={<IconBadge icon={a.icon} tone="bg-secondary-container text-on-secondary-container" />}
      title={a.name}
      subtitle={a.type_label}
      aside={
        <div className="flex items-center">
          <IconButton icon="edit" label="Editar cuenta" onClick={onEdit} />
          <IconButton icon="delete" tone="danger" label="Eliminar cuenta" disabled={busy} onClick={onDelete} />
        </div>
      }
    >
      <p className={`font-headline-md text-headline-md font-extrabold ${a.balance < 0 ? 'text-error' : 'text-on-surface'}`}>
        {money(a.balance)} <span className="font-label-md text-label-md text-on-surface-variant font-normal">{a.currency}</span>
      </p>

      <div className="grid grid-cols-2 gap-space-sm font-label-md text-label-md">
        <span className="text-primary">+{money(a.month_income)} este mes</span>
        <span className="text-error">-{money(a.month_expenses)} este mes</span>
      </div>

      <p className="font-label-sm text-label-sm text-on-surface-variant">
        {a.transactions_count} movimientos · {a.last_movement ? `último: ${shortDate(a.last_movement)}` : 'sin movimientos'}
      </p>
    </EntityCard>
  );
}

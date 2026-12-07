import { money, percent, shortDate } from '../../lib/format';
import { Button, EntityCard, Icon, IconBadge, IconButton, ProgressSummary } from '../ui';

// Una meta está cumplida cuando su progreso llega al 100 %
export const isGoalDone = (goal) => goal.progress >= 100;

// Tarjeta de una meta de ahorro con su avance y las acciones de editar/abonar/eliminar
export default function GoalCard({ goal: g, onEdit, onContribute, onDelete }) {
  const done = isGoalDone(g);

  return (
    <EntityCard
      badge={<IconBadge icon={done ? 'task_alt' : 'savings'} tone="bg-tertiary-fixed text-on-tertiary-fixed" />}
      title={g.name}
      subtitle={g.target_date ? `Meta: ${shortDate(g.target_date)}` : 'Sin fecha límite'}
      aside={<IconButton icon="delete" tone="danger" label="Eliminar meta" onClick={onDelete} />}
    >
      <ProgressSummary
        amount={g.current_amount}
        total={g.target_amount}
        percent={g.progress}
        caption={done ? '¡Meta cumplida!' : `${percent(g.progress)} completado · faltan ${money(g.target_amount - g.current_amount)}`}
      />

      <div className="flex justify-end gap-space-xs">
        <Button variant="soft" onClick={onEdit}>
          <Icon name="tune" className="text-[18px]" />
          Editar
        </Button>
        <Button onClick={onContribute}>
          <Icon name="add" className="text-[18px]" />
          Abonar
        </Button>
      </div>
    </EntityCard>
  );
}

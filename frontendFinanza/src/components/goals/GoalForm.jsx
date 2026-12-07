import { useEntityForm } from '../../lib/hooks';
import { Form, FormActions, TextField } from '../ui';

// Formulario para crear o editar una meta de ahorro
export default function GoalForm({ goal, onClose, onSaved }) {
  const f = useEntityForm({
    endpoint: '/goals',
    item: goal,
    onSaved,
    initial: {
      name: goal ? goal.name : '',
      target_amount: goal ? goal.target_amount : '',
      current_amount: goal ? goal.current_amount : 0,
      target_date: goal && goal.target_date ? goal.target_date : '',
    },
  });

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <TextField label="Nombre de la meta" placeholder="Ej: Fondo de emergencia" {...f.field('name')} />

      <div className="grid grid-cols-2 gap-space-md">
        <TextField label="Monto objetivo" type="number" step="0.01" min="0" {...f.field('target_amount')} />
        <TextField label="Ya ahorrado" type="number" step="0.01" min="0" {...f.field('current_amount')} />
      </div>

      <TextField label="Fecha límite (opcional)" type="date" {...f.field('target_date')} />

      <FormActions onCancel={onClose} saving={f.saving} submitText={goal ? 'Guardar cambios' : 'Crear meta'} />
    </Form>
  );
}

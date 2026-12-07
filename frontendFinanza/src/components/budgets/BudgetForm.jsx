import { useEntityForm } from '../../lib/hooks';
import { monthEnd, monthStart } from '../../lib/format';
import { Form, FormActions, SelectField, TextField } from '../ui';

// Formulario para crear o editar un presupuesto
export default function BudgetForm({ budget, categories, onClose, onSaved }) {
  const f = useEntityForm({
    endpoint: '/budgets',
    item: budget,
    onSaved,
    initial: {
      category_id: budget ? budget.category.id : '',
      amount_limit: budget ? budget.amount_limit : '',
      start_date: budget ? budget.start_date : monthStart(),
      end_date: budget ? budget.end_date : monthEnd(),
    },
  });

  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <SelectField label="Categoría de gasto" options={categoryOptions} placeholder="Elige…" {...f.field('category_id')} />
      <TextField label="Límite" type="number" step="0.01" min="0" placeholder="0.00" {...f.field('amount_limit')} />

      <div className="grid grid-cols-2 gap-space-md">
        <TextField label="Desde" type="date" {...f.field('start_date')} />
        <TextField label="Hasta" type="date" {...f.field('end_date')} />
      </div>

      <FormActions onCancel={onClose} saving={f.saving} submitText={budget ? 'Guardar cambios' : 'Crear presupuesto'} />
    </Form>
  );
}

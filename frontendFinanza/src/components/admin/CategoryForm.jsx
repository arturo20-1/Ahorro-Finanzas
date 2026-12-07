import { useEntityForm } from '../../lib/hooks';
import { Button, Field, Form, SelectField, TextField, inputClass } from '../ui';

const TYPES = [
  { value: 'expense', label: 'Gasto' },
  { value: 'income', label: 'Ingreso' },
];

// Formulario para crear una categoría global
export default function CategoryForm({ onSaved }) {
  const f = useEntityForm({
    endpoint: '/admin/categories',
    onSaved,
    resetOnSave: true,
    transform: (data) => ({ ...data, icon: data.icon || null }),
    initial: { type: 'expense', name: '', color: '#3b82f6', icon: '' },
  });
  const color = f.field('color');

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <div className="grid grid-cols-2 gap-space-md">
        <SelectField label="Tipo" options={TYPES} {...f.field('type')} />
        <Field label="Color" error={color.error}>
          <input className={`${inputClass} h-[42px] p-1`} type="color" value={color.value} onChange={color.onChange} />
        </Field>
      </div>

      <TextField label="Nombre" placeholder="Ej: Mascotas" {...f.field('name')} />
      <TextField label="Icono (opcional)" hint="Nombre de Material Symbols, por ejemplo: pets" placeholder="pets" {...f.field('icon')} />

      <Button type="submit" loading={f.saving}>
        Crear categoría
      </Button>
    </Form>
  );
}

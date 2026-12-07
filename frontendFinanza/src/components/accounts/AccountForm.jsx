import { useEntityForm } from '../../lib/hooks';
import { Form, FormActions, SelectField, TextField } from '../ui';

// Formulario para crear o editar una cuenta
export default function AccountForm({ account, options, onClose, onSaved }) {
  const f = useEntityForm({
    endpoint: '/accounts',
    item: account,
    onSaved,
    initial: {
      name: account ? account.name : '',
      type: account ? account.type : options.types[0].value,
      balance: account ? account.balance : 0,
      currency: account ? account.currency : 'USD',
    },
  });

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <TextField label="Nombre de la cuenta" placeholder="Ej: Banco Principal" {...f.field('name')} />

      <div className="grid grid-cols-2 gap-space-md">
        <SelectField label="Tipo" options={options.types} {...f.field('type')} />
        <SelectField label="Moneda" options={options.currencies} {...f.field('currency')} />
      </div>

      <TextField label="Saldo actual" type="number" step="0.01" {...f.field('balance')} />

      <FormActions onCancel={onClose} saving={f.saving} submitText={account ? 'Guardar cambios' : 'Crear cuenta'} />
    </Form>
  );
}

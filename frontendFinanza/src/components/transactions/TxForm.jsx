import { Link } from 'react-router-dom';
import { useEntityForm } from '../../lib/hooks';
import { today } from '../../lib/format';
import { Empty, Form, FormActions, SelectField, TextField } from '../ui';

const TYPES = [
  ['expense', 'Gasto'],
  ['income', 'Ingreso'],
];

// Formulario para registrar un ingreso o un gasto
export default function TxForm({ accounts, categories, onClose, onSaved }) {
  const f = useEntityForm({
    endpoint: '/transactions',
    onSaved,
    initial: {
      type: 'expense',
      amount: '',
      description: '',
      category_id: '',
      account_id: accounts[0] ? accounts[0].id : '',
      transaction_date: today(),
    },
  });

  // Al cambiar entre gasto e ingreso se limpia la categoría (cada tipo tiene las suyas)
  const setType = (type) => f.setForm((v) => ({ ...v, type, category_id: '' }));
  const categoryOptions = categories.filter((c) => c.type === f.form.type).map((c) => ({ value: c.id, label: c.name }));
  const accountOptions = accounts.map((a) => ({ value: a.id, label: a.name }));

  if (accounts.length === 0) {
    return (
      <Empty icon="account_balance" title="Primero crea una cuenta">
        <Link to="/cuentas" className="text-primary hover:underline">
          Ir a Cuentas
        </Link>
      </Empty>
    );
  }

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <div className="flex bg-surface-container p-1 rounded-xl">
        {TYPES.map(([value, text]) => (
          <button
            key={value}
            type="button"
            onClick={() => setType(value)}
            className={`flex-1 py-2 rounded-lg font-label-lg text-label-lg transition-all ${
              f.form.type === value ? 'bg-surface-container-lowest text-primary shadow-sm' : 'text-on-surface-variant'
            }`}
          >
            {text}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-space-md">
        <TextField label="Importe" type="number" step="0.01" min="0" placeholder="0.00" {...f.field('amount')} />
        <TextField label="Fecha" type="date" max={today()} {...f.field('transaction_date')} />
      </div>

      <TextField label="Concepto o establecimiento" placeholder="Ej: Supermercado" {...f.field('description')} />

      <div className="grid grid-cols-2 gap-space-md">
        <SelectField label="Categoría" options={categoryOptions} placeholder="Elige…" {...f.field('category_id')} />
        <SelectField label="Cuenta" options={accountOptions} {...f.field('account_id')} />
      </div>

      <FormActions onCancel={onClose} saving={f.saving} submitText="Guardar transacción" />
    </Form>
  );
}

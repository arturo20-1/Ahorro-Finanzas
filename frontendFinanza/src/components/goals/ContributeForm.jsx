import { Link } from 'react-router-dom';
import { api } from '../../api';
import { useForm } from '../../lib/hooks';
import { money } from '../../lib/format';
import { Empty, Form, FormActions, SelectField, TextField } from '../ui';

// Formulario "Abonar fondos": el dinero sale de una cuenta y se suma a la meta
export default function ContributeForm({ goal, accounts, onClose, onSaved }) {
  const f = useForm({ amount: '', account_id: accounts[0] ? accounts[0].id : '' });

  const account = accounts.find((a) => String(a.id) === String(f.form.account_id));
  const value = Number(f.form.amount) || 0;
  // Las tarjetas de crédito pueden quedar en negativo; las demás cuentas necesitan saldo
  const notEnough = Boolean(account) && account.group !== 'credit' && value > account.balance;

  const onSubmit = f.submit(async (data) => {
    await api(`/goals/${goal.id}/contribute`, { method: 'POST', body: data });
    onSaved();
  });

  if (accounts.length === 0) {
    return (
      <Empty icon="account_balance" title="Primero crea una cuenta">
        Necesitas una cuenta de la que salga el dinero.{' '}
        <Link to="/cuentas" className="text-primary hover:underline">
          Ir a Cuentas
        </Link>
      </Empty>
    );
  }

  const accountOptions = accounts.map((a) => ({ value: a.id, label: `${a.name} · ${money(a.balance)} ${a.currency}` }));

  return (
    <Form onSubmit={onSubmit} error={f.error}>
      <p className="font-body-md text-body-md text-on-surface-variant">
        Llevas {money(goal.current_amount)} de {money(goal.target_amount)}.
      </p>

      <SelectField label="Cuenta de origen" options={accountOptions} {...f.field('account_id')} />
      <TextField label="Monto a abonar" type="number" step="0.01" min="0" placeholder="0.00" {...f.field('amount')} />

      {account && (
        <p className={`font-label-md text-label-md ${notEnough ? 'text-error' : 'text-on-surface-variant'}`}>
          {notEnough
            ? `Saldo insuficiente: ${account.name} tiene ${money(account.balance)}.`
            : value > 0
              ? `${account.name} quedará con ${money(account.balance - value)}.`
              : `Saldo disponible en ${account.name}: ${money(account.balance)}.`}
        </p>
      )}

      <FormActions onCancel={onClose} saving={f.saving} submitText="Abonar" disabled={notEnough} />
    </Form>
  );
}

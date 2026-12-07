import { useEditor, useDelete, useFetch } from '../lib/hooks';
import { Alert, AddButton, Card, CardGrid, EditorModal, Empty, ErrorBox, Loading, Page, PageHeader, StatCard, StatGrid } from '../components/ui';
import AccountCard from '../components/accounts/AccountCard';
import AccountForm from '../components/accounts/AccountForm';
import { money } from '../lib/format';

export default function Accounts() {
  const { data, error, loading, reload } = useFetch('/accounts');
  const editor = useEditor();
  const del = useDelete(reload);

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const accounts = data.data;
  const s = data.summary;

  const saved = () => {
    editor.close();
    reload();
  };

  const remove = (a) =>
    del.remove({
      id: a.id,
      path: `/accounts/${a.id}`,
      confirm: `¿Eliminar la cuenta "${a.name}"? También se borrarán sus ${a.transactions_count} transacciones.`,
    });

  const typesText = [
    s.bank_count > 0 ? `${s.bank_count} bancaria${s.bank_count === 1 ? '' : 's'}` : null,
    s.credit_count > 0 ? `${s.credit_count} tarjeta${s.credit_count === 1 ? '' : 's'}` : null,
    s.cash_count > 0 ? `${s.cash_count} de efectivo` : null,
  ]
    .filter(Boolean)
    .join(' • ');

  return (
    <Page>
      <PageHeader title="Cuentas Bancarias" subtitle="Administra tus cuentas, tarjetas y efectivo, y mira su movimiento del mes.">
        <AddButton onClick={editor.openNew}>Nueva cuenta</AddButton>
      </PageHeader>

      {del.error && <Alert className="mb-space-md">{del.error}</Alert>}

      <StatGrid>
        <StatCard label="Patrimonio neto" value={money(s.net_worth)} hint={typesText || 'Aún sin cuentas'} />
        <StatCard
          label="Flujo del mes"
          value={`${s.month_flow >= 0 ? '+' : ''}${money(s.month_flow)}`}
          valueClass={s.month_flow >= 0 ? 'text-primary' : 'text-error'}
          hint="ingresos menos gastos"
        />
        <StatCard label="Movimientos del mes" value={s.month_transactions} hint={`${s.accounts_count} cuentas en total`} />
      </StatGrid>

      {accounts.length === 0 ? (
        <Card>
          <Empty icon="account_balance" title="Todavía no tienes cuentas">
            Crea tu primera cuenta para empezar a registrar transacciones.
          </Empty>
        </Card>
      ) : (
        <CardGrid>
          {accounts.map((a) => (
            <AccountCard key={a.id} account={a} busy={del.busyId === a.id} onEdit={() => editor.edit(a)} onDelete={() => remove(a)} />
          ))}
        </CardGrid>
      )}

      <EditorModal editor={editor} newTitle="Nueva cuenta" editTitle="Editar cuenta">
        <AccountForm account={editor.item} options={data.options} onClose={editor.close} onSaved={saved} />
      </EditorModal>
    </Page>
  );
}

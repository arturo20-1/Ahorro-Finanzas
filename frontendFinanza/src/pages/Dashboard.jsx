import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { useFetch } from '../lib/hooks';
import { ButtonLink, Empty, ErrorBox, Icon, Loading, Page, PageHeader, SectionCard, StatCard, StatGrid } from '../components/ui';
import TxList from '../components/transactions/TxList';
import { changeText, money, percent } from '../lib/format';

export default function Dashboard() {
  const { user } = useAuth();
  const { data, error, loading, reload } = useFetch('/dashboard');

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const d = data.data;
  const firstName = user && user.name ? user.name.split(' ')[0] : '';
  const positive = d.net >= 0;

  return (
    <Page>
      <PageHeader title={`¡Hola, ${firstName}!`} subtitle="Aquí está el balance y rendimiento financiero de tu patrimonio en tiempo real.">
        <ButtonLink to="/metas" variant="soft">
          <Icon name="flag" className="text-[18px] text-tertiary" />
          Metas
        </ButtonLink>
        <ButtonLink to="/transacciones?nueva=1">
          <Icon name="add_circle" className="text-[20px]" />
          Registrar transacción
        </ButtonLink>
      </PageHeader>

      <StatGrid columns="grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Balance total"
          icon="account_balance_wallet"
          iconTone="bg-secondary-container text-on-secondary-container"
          value={money(d.balance)}
          hint={`${d.accounts_count} ${d.accounts_count === 1 ? 'cuenta registrada' : 'cuentas registradas'}`}
        />
        <StatCard
          label="Ingresos del mes"
          icon="arrow_downward"
          iconTone="bg-primary-fixed text-on-primary-fixed"
          value={money(d.income)}
          valueClass="text-primary"
          hint={`${changeText(d.income_change)} vs. mes anterior · ${d.income_count} mov.`}
        />
        <StatCard
          label="Gastos del mes"
          icon="arrow_upward"
          iconTone="bg-error-container text-on-error-container"
          value={money(d.expenses)}
          valueClass="text-error"
          hint={`${changeText(d.expense_change)} vs. mes anterior · ${d.expense_count} mov.`}
        />
        <StatCard
          label="Tasa de ahorro"
          icon={positive ? 'trending_up' : 'trending_down'}
          iconTone="bg-tertiary-fixed text-on-tertiary-fixed"
          value={percent(d.savings_rate)}
          hint={`${d.health} · neto ${money(d.net)}`}
        />
      </StatGrid>

      <SectionCard
        title="Transacciones recientes"
        action={
          <Link to="/transacciones" className="font-label-lg text-label-lg text-primary hover:underline">
            Ver todas
          </Link>
        }
      >
        {d.recent.length === 0 ? (
          <Empty icon="receipt_long" title="Aún no hay transacciones">
            Registra la primera con el botón &quot;Registrar transacción&quot;.
          </Empty>
        ) : (
          <TxList transactions={d.recent} />
        )}
        <p className="mt-space-sm font-label-sm text-label-sm text-on-surface-variant">{d.month_transactions} movimientos este mes</p>
      </SectionCard>
    </Page>
  );
}

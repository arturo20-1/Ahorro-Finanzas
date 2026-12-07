import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useEditor, useFetch } from '../lib/hooks';
import { AddButton, Card, EditorModal, Empty, ErrorBox, Loading, Page, PageHeader, Pagination, StatCard, StatGrid } from '../components/ui';
import TxFilters from '../components/transactions/TxFilters';
import TxForm from '../components/transactions/TxForm';
import TxList from '../components/transactions/TxList';
import { money, percent } from '../lib/format';

export default function Transactions() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [qInput, setQInput] = useState('');
  const [filters, setFilters] = useState({ q: '', type: '', period: 'month', account_id: '', category_id: '' });
  const [page, setPage] = useState(1);
  const editor = useEditor();

  const list = useFetch('/transactions', { ...filters, page });
  const accounts = useFetch('/accounts');
  const categories = useFetch('/categories');

  // El botón "Registrar transacción" del menú abre el formulario con ?nueva=1
  useEffect(() => {
    if (searchParams.get('nueva') === '1') {
      editor.openNew();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams]);

  // La búsqueda por texto espera un momento después de dejar de escribir
  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((f) => (f.q === qInput ? f : { ...f, q: qInput }));
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [qInput]);

  const setFilter = (key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  };

  const saved = () => {
    editor.close();
    list.reload();
    accounts.reload();
  };

  const s = list.data ? list.data.summary : null;
  const meta = list.data ? list.data.meta : null;
  const rows = list.data ? list.data.data : [];
  const ready = accounts.data && categories.data;

  return (
    <Page>
      <PageHeader title="Transacciones & Gastos" subtitle="Consulta, filtra y registra tus ingresos y gastos.">
        <AddButton onClick={editor.openNew}>Registrar transacción</AddButton>
      </PageHeader>

      {s && (
        <StatGrid columns="grid-cols-2 xl:grid-cols-4">
          <StatCard size="md" label="Ingresos" value={money(s.income)} valueClass="text-primary" hint={`${s.income_count} movimientos`} />
          <StatCard size="md" label="Gastos" value={money(s.expenses)} valueClass="text-error" hint={`${s.expense_count} movimientos`} />
          <StatCard size="md" label="Neto" value={money(s.net)} valueClass={s.net >= 0 ? 'text-primary' : 'text-error'} />
          <StatCard size="md" label="Tasa de ahorro" value={percent(s.savings_rate)} />
        </StatGrid>
      )}

      <TxFilters
        search={qInput}
        onSearch={setQInput}
        filters={filters}
        onFilter={setFilter}
        accounts={accounts.data && accounts.data.data}
        categories={categories.data && categories.data.data}
      />

      <Card>
        {list.loading && !list.data ? (
          <Loading />
        ) : list.error ? (
          <ErrorBox message={list.error} onRetry={list.reload} />
        ) : rows.length === 0 ? (
          <Empty icon="receipt_long" title="No hay transacciones con estos filtros">
            Prueba con otro periodo o registra una nueva.
          </Empty>
        ) : (
          <>
            <TxList transactions={rows} />
            <Pagination meta={meta} onPage={setPage} noun="transacciones" />
          </>
        )}
      </Card>

      <EditorModal editor={editor} newTitle="Registrar transacción" editTitle="Registrar transacción">
        {ready ? <TxForm accounts={accounts.data.data} categories={categories.data.data} onClose={editor.close} onSaved={saved} /> : <Loading />}
      </EditorModal>
    </Page>
  );
}

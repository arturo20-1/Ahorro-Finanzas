import { useState } from 'react';
import { useEditor, useDelete, useFetch } from '../lib/hooks';
import { Alert, AddButton, Card, CardGrid, EditorModal, Empty, ErrorBox, FilterTabs, Loading, Page, PageHeader, StatCard, StatGrid } from '../components/ui';
import BudgetCard from '../components/budgets/BudgetCard';
import BudgetForm from '../components/budgets/BudgetForm';
import { money, percent } from '../lib/format';

export default function Budgets() {
  const budgets = useFetch('/budgets');
  const categories = useFetch('/categories');
  const editor = useEditor();
  const del = useDelete(budgets.reload);
  const [filter, setFilter] = useState('all');

  if (budgets.loading || categories.loading) return <Loading />;
  if (budgets.error || categories.error) {
    return (
      <ErrorBox
        message={budgets.error || categories.error}
        onRetry={() => {
          budgets.reload();
          categories.reload();
        }}
      />
    );
  }

  const all = budgets.data.data;
  const expenseCategories = categories.data.data.filter((c) => c.type === 'expense');
  const shown = filter === 'all' ? all : all.filter((b) => b.status === filter);

  const totalLimit = all.reduce((sum, b) => sum + b.amount_limit, 0);
  const totalSpent = all.reduce((sum, b) => sum + b.spent, 0);
  const totalPercent = totalLimit > 0 ? (totalSpent / totalLimit) * 100 : 0;
  const count = (status) => all.filter((b) => b.status === status).length;

  const saved = () => {
    editor.close();
    budgets.reload();
  };

  const remove = (b) => del.remove({ id: b.id, path: `/budgets/${b.id}`, confirm: `¿Eliminar el presupuesto de ${b.category.name}?` });

  const tabs = [
    ['all', `Todos (${all.length})`],
    ['ok', `Saludables (${count('ok')})`],
    ['warning', `En precaución (${count('warning')})`],
    ['exceeded', `Excedidos (${count('exceeded')})`],
  ];

  return (
    <Page>
      <PageHeader title="Presupuestos" subtitle="Asigna límites de gasto por categoría y controla cuánto llevas consumido.">
        <AddButton onClick={editor.openNew}>Crear presupuesto</AddButton>
      </PageHeader>

      {del.error && <Alert className="mb-space-md">{del.error}</Alert>}

      <StatGrid>
        <StatCard label="Presupuesto total" value={money(totalLimit)} hint={`${all.length} presupuestos`} />
        <StatCard label="Consumido" value={money(totalSpent)} hint={`${percent(totalPercent)} del total`} />
        <StatCard
          label="Disponible"
          value={money(totalLimit - totalSpent)}
          valueClass={totalLimit - totalSpent >= 0 ? 'text-primary' : 'text-error'}
          hint="límite menos gastado"
        />
      </StatGrid>

      <FilterTabs tabs={tabs} value={filter} onChange={setFilter} className="mb-space-md" />

      {shown.length === 0 ? (
        <Card>
          <Empty icon="pie_chart" title="No hay presupuestos para mostrar">
            Crea uno para controlar el gasto de una categoría.
          </Empty>
        </Card>
      ) : (
        <CardGrid>
          {shown.map((b) => (
            <BudgetCard key={b.id} budget={b} onEdit={() => editor.edit(b)} onDelete={() => remove(b)} />
          ))}
        </CardGrid>
      )}

      <EditorModal editor={editor} newTitle="Nuevo presupuesto" editTitle="Ajustar presupuesto">
        <BudgetForm budget={editor.item} categories={expenseCategories} onClose={editor.close} onSaved={saved} />
      </EditorModal>
    </Page>
  );
}

import { useState } from 'react';
import { useEditor, useDelete, useFetch } from '../lib/hooks';
import {
  Alert,
  AddButton,
  Card,
  CardGrid,
  EditorModal,
  Empty,
  ErrorBox,
  FilterTabs,
  Loading,
  Modal,
  Page,
  PageHeader,
  ProgressBar,
  StatCard,
  StatGrid,
} from '../components/ui';
import GoalCard, { isGoalDone } from '../components/goals/GoalCard';
import GoalForm from '../components/goals/GoalForm';
import ContributeForm from '../components/goals/ContributeForm';
import { money, percent } from '../lib/format';

export default function Goals() {
  const { data, error, loading, reload } = useFetch('/goals');
  const accounts = useFetch('/accounts'); // cuentas de las que puede salir un abono
  const editor = useEditor();
  const contribute = useEditor();
  const del = useDelete(reload);
  const [filter, setFilter] = useState('all');

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} onRetry={reload} />;

  const all = data.data;
  const shown = filter === 'all' ? all : all.filter((g) => (filter === 'done' ? isGoalDone(g) : !isGoalDone(g)));

  const totalSaved = all.reduce((sum, g) => sum + g.current_amount, 0);
  const totalTarget = all.reduce((sum, g) => sum + g.target_amount, 0);
  const totalPercent = totalTarget > 0 ? Math.min(100, (totalSaved / totalTarget) * 100) : 0;

  const saved = () => {
    editor.close();
    contribute.close();
    reload();
    accounts.reload();
  };

  const remove = (g) => del.remove({ id: g.id, path: `/goals/${g.id}`, confirm: `¿Eliminar la meta "${g.name}"?` });

  const tabs = [
    ['all', `Todas (${all.length})`],
    ['active', `En curso (${all.filter((g) => !isGoalDone(g)).length})`],
    ['done', `Completadas (${all.filter(isGoalDone).length})`],
  ];

  return (
    <Page>
      <PageHeader title="Metas de Ahorro" subtitle="Define tus objetivos y mira tu avance hacia cada uno.">
        <AddButton onClick={editor.openNew}>Nueva meta</AddButton>
      </PageHeader>

      {del.error && <Alert className="mb-space-md">{del.error}</Alert>}

      <StatGrid>
        <StatCard label="Total ahorrado" value={money(totalSaved)} valueClass="text-primary" />
        <StatCard label="Objetivo combinado" value={money(totalTarget)} hint={`Faltan ${money(Math.max(0, totalTarget - totalSaved))}`} />
        <StatCard label="Progreso general" value={percent(totalPercent)}>
          <div className="mt-space-xs">
            <ProgressBar percent={totalPercent} />
          </div>
        </StatCard>
      </StatGrid>

      <FilterTabs tabs={tabs} value={filter} onChange={setFilter} className="mb-space-md" />

      {shown.length === 0 ? (
        <Card>
          <Empty icon="savings" title="No hay metas para mostrar">
            Crea una meta para empezar a ahorrar con un objetivo.
          </Empty>
        </Card>
      ) : (
        <CardGrid>
          {shown.map((g) => (
            <GoalCard key={g.id} goal={g} onEdit={() => editor.edit(g)} onContribute={() => contribute.edit(g)} onDelete={() => remove(g)} />
          ))}
        </CardGrid>
      )}

      <EditorModal editor={editor} newTitle="Nueva meta de ahorro" editTitle="Editar meta">
        <GoalForm goal={editor.item} onClose={editor.close} onSaved={saved} />
      </EditorModal>

      {contribute.isOpen && (
        <Modal title={`Abonar a "${contribute.item.name}"`} onClose={contribute.close}>
          {accounts.data ? <ContributeForm goal={contribute.item} accounts={accounts.data.data} onClose={contribute.close} onSaved={saved} /> : <Loading />}
        </Modal>
      )}
    </Page>
  );
}

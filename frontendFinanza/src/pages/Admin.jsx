import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { useFetch } from '../lib/hooks';
import { Card, Empty, ErrorBox, FilterTabs, Icon, Loading, Pagination, SectionCard } from '../components/ui';
import AdminHeader from '../components/admin/AdminHeader';
import CategoryForm from '../components/admin/CategoryForm';
import CategoryList from '../components/admin/CategoryList';
import UsersTable from '../components/admin/UsersTable';
import { money } from '../lib/format';

const CATEGORY_TABS = [
  ['all', 'Todas'],
  ['expense', 'Gastos'],
  ['income', 'Ingresos'],
];

export default function Admin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState('all');

  const summary = useFetch('/admin/summary');
  const users = useFetch('/admin/users', { page });
  const categories = useFetch('/admin/categories');

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  const metrics = summary.data
    ? [
        ['Usuarios', summary.data.data.users, 'group'],
        ['Cuentas', summary.data.data.accounts, 'account_balance'],
        ['Transacciones', summary.data.data.transactions, 'receipt_long'],
        ['Volumen transaccionado', money(summary.data.data.volume), 'payments'],
        ['Metas de ahorro', summary.data.data.goals, 'savings'],
        ['Categorías', summary.data.data.categories, 'category'],
      ]
    : [];

  const allCategories = categories.data ? categories.data.data : [];
  const shownCategories = filter === 'all' ? allCategories : allCategories.filter((c) => c.type === filter);

  const categorySaved = () => {
    categories.reload();
    summary.reload();
  };

  const userRows = users.data ? users.data.data : [];
  const meta = users.data ? users.data.meta : null;

  return (
    <div className="min-h-screen">
      <AdminHeader email={user && user.email} onLogout={handleLogout} />

      <main className="px-space-lg py-space-lg flex flex-col gap-space-lg">
        <div>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">Administración global</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">Métricas de la plataforma, usuarios y categorías.</p>
        </div>

        {summary.error && <ErrorBox message={summary.error} onRetry={summary.reload} />}
        <section className="grid grid-cols-2 xl:grid-cols-6 gap-space-md">
          {metrics.map(([title, value, icon]) => (
            <Card key={title}>
              <div className="flex items-center justify-between">
                <span className="font-label-md text-label-md text-on-surface-variant">{title}</span>
                <Icon name={icon} className="text-[20px] text-primary" />
              </div>
              <p className="font-headline-md text-headline-md font-extrabold text-on-surface mt-1">{value}</p>
            </Card>
          ))}
        </section>

        <SectionCard title="Gestión de usuarios">
          {users.loading && !users.data ? (
            <Loading />
          ) : users.error ? (
            <ErrorBox message={users.error} onRetry={users.reload} />
          ) : userRows.length === 0 ? (
            <Empty icon="group" title="Aún no hay usuarios" />
          ) : (
            <>
              <UsersTable users={userRows} />
              <Pagination meta={meta} onPage={setPage} noun="usuarios" />
            </>
          )}
        </SectionCard>

        <section className="grid grid-cols-1 xl:grid-cols-3 gap-space-md">
          <SectionCard title="Categorías financieras" className="xl:col-span-2" action={<FilterTabs tabs={CATEGORY_TABS} value={filter} onChange={setFilter} size="sm" />}>
            {categories.loading && !categories.data ? (
              <Loading />
            ) : categories.error ? (
              <ErrorBox message={categories.error} onRetry={categories.reload} />
            ) : (
              <CategoryList categories={shownCategories} />
            )}
          </SectionCard>

          <SectionCard title="Nueva categoría global">
            <CategoryForm onSaved={categorySaved} />
          </SectionCard>
        </section>
      </main>
    </div>
  );
}

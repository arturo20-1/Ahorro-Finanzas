import { Card, Select, inputClass } from '../ui';

const PERIODS = [
  { value: 'month', label: 'Este mes' },
  { value: '30days', label: 'Últimos 30 días' },
  { value: 'year', label: 'Este año' },
  { value: 'all', label: 'Todo' },
];

const TYPES = [
  { value: 'income', label: 'Solo ingresos' },
  { value: 'expense', label: 'Solo gastos' },
];

const toOptions = (list) => (list || []).map((x) => ({ value: x.id, label: x.name }));

// Barra de filtros de la lista de transacciones
export default function TxFilters({ search, onSearch, filters, onFilter, accounts, categories }) {
  const change = (key) => (e) => onFilter(key, e.target.value);

  return (
    <Card className="mb-space-md">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-space-sm">
        <input className={inputClass} placeholder="Buscar por concepto…" value={search} onChange={(e) => onSearch(e.target.value)} />
        <Select value={filters.type} onChange={change('type')} options={TYPES} placeholder="Ingresos y gastos" />
        <Select value={filters.period} onChange={change('period')} options={PERIODS} />
        <Select value={filters.account_id} onChange={change('account_id')} options={toOptions(accounts)} placeholder="Todas las cuentas" />
        <Select value={filters.category_id} onChange={change('category_id')} options={toOptions(categories)} placeholder="Todas las categorías" />
      </div>
    </Card>
  );
}

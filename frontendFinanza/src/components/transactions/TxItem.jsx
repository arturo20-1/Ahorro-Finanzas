import { money, shortDate } from '../../lib/format';
import CategoryBadge from '../categories/CategoryBadge';

// Una fila de transacción (la usan el dashboard y la lista de transacciones)
export default function TxItem({ tx }) {
  const income = tx.type === 'income';

  return (
    <li className="flex items-center gap-space-md py-space-sm">
      <CategoryBadge category={tx.category} fallbackIcon="receipt_long" />
      <div className="min-w-0 flex-1">
        <p className="font-label-lg text-label-lg text-on-surface truncate">{tx.description || (tx.category && tx.category.name)}</p>
        <p className="font-label-md text-label-md text-on-surface-variant truncate">
          {tx.category && tx.category.name} · {tx.account && tx.account.name} · {shortDate(tx.date)}
        </p>
      </div>
      <span className={`font-label-lg text-label-lg font-bold whitespace-nowrap ${income ? 'text-primary' : 'text-error'}`}>
        {income ? '+' : '-'}
        {money(tx.amount)}
      </span>
    </li>
  );
}

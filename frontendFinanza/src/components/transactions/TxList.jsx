import TxItem from './TxItem';

// Lista de transacciones (dashboard y pantalla de transacciones)
export default function TxList({ transactions }) {
  return (
    <ul className="divide-y divide-outline-variant/30">
      {transactions.map((tx) => (
        <TxItem key={tx.id} tx={tx} />
      ))}
    </ul>
  );
}

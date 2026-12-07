import { shortDate } from '../../lib/format';

// Tabla de usuarios de la plataforma
export default function UsersTable({ users }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="font-label-md text-label-md text-on-surface-variant border-b border-outline-variant/40">
            <th className="py-2 pr-space-md">Usuario</th>
            <th className="py-2 pr-space-md">Correo</th>
            <th className="py-2 pr-space-md">Registro</th>
            <th className="py-2 pr-space-md">Cuentas</th>
            <th className="py-2">Transacciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="font-body-sm text-body-sm text-on-surface border-b border-outline-variant/20">
              <td className="py-2 pr-space-md">
                {u.name}
                {u.is_admin && <span className="ml-2 px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed font-label-sm text-label-sm">admin</span>}
              </td>
              <td className="py-2 pr-space-md">{u.email}</td>
              <td className="py-2 pr-space-md whitespace-nowrap">{u.created_at ? shortDate(u.created_at) : '-'}</td>
              <td className="py-2 pr-space-md">{u.accounts_count}</td>
              <td className="py-2">{u.transactions_count}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

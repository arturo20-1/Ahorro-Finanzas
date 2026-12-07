import { money } from '../../lib/format';

// Barra de progreso: tone = ok | warning | exceeded
export function ProgressBar({ percent, tone = 'ok' }) {
  const colors = { ok: 'bg-primary', warning: 'bg-tertiary', exceeded: 'bg-error' };
  const width = Math.max(0, Math.min(100, Number(percent) || 0));
  return (
    <div className="h-2 w-full rounded-full bg-surface-container-high overflow-hidden">
      <div className={`h-full rounded-full ${colors[tone]}`} style={{ width: `${width}%` }} />
    </div>
  );
}

// "$120 de $500" + barra + una línea de texto (presupuestos y metas)
export function ProgressSummary({ amount, total, percent, tone, caption }) {
  return (
    <>
      <div className="flex items-end justify-between">
        <p className="font-headline-sm text-headline-sm font-extrabold text-on-surface">{money(amount)}</p>
        <p className="font-label-md text-label-md text-on-surface-variant">de {money(total)}</p>
      </div>
      <ProgressBar percent={percent} tone={tone} />
      <p className="font-label-md text-label-md text-on-surface-variant">{caption}</p>
    </>
  );
}

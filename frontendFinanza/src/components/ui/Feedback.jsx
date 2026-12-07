import { Button } from './Button';
import { Icon } from './Icon';

export function Alert({ type = 'error', className = '', children }) {
  const styles = type === 'error' ? 'bg-error-container text-on-error-container' : 'bg-primary-fixed text-on-primary-fixed';
  return <div className={`rounded-xl px-space-md py-space-sm font-body-sm text-body-sm ${styles} ${className}`}>{children}</div>;
}

export function Loading() {
  return (
    <div className="flex items-center justify-center py-space-xl gap-space-sm text-on-surface-variant">
      <Icon name="progress_activity" className="animate-spin" />
      <span className="font-body-md text-body-md">Cargando…</span>
    </div>
  );
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center gap-space-sm py-space-xl text-center">
      <Icon name="cloud_off" className="text-[40px] text-error" />
      <p className="font-body-md text-body-md text-on-surface">{message}</p>
      {onRetry && (
        <Button variant="soft" onClick={onRetry}>
          Reintentar
        </Button>
      )}
    </div>
  );
}

export function Empty({ icon = 'inbox', title, children }) {
  return (
    <div className="flex flex-col items-center gap-space-xs py-space-xl text-center text-on-surface-variant">
      <Icon name={icon} className="text-[40px]" />
      <p className="font-label-lg text-label-lg text-on-surface">{title}</p>
      {children && <div className="font-body-sm text-body-sm">{children}</div>}
    </div>
  );
}

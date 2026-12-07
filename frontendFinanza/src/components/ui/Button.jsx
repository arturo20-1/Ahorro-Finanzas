import { Link } from 'react-router-dom';
import { Icon } from './Icon';

const BASE =
  'inline-flex items-center justify-center gap-space-xs px-space-md py-2 rounded-xl font-label-lg text-label-lg transition-all disabled:opacity-60 disabled:cursor-not-allowed';

const VARIANTS = {
  primary: 'bg-primary hover:bg-primary-container text-on-primary shadow-[0_4px_12px_rgba(0,105,72,0.2)]',
  soft: 'bg-surface-container-low hover:bg-surface-container text-on-surface',
  danger: 'bg-error-container text-on-error-container hover:opacity-90',
  ghost: 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface',
};

// Clases de un botón, por si hace falta darle ese aspecto a otro elemento
export const buttonClass = (variant = 'primary', className = '') => `${BASE} ${VARIANTS[variant]} ${className}`;

export function Button({ variant = 'primary', loading = false, loadingText = 'Guardando…', className = '', children, ...props }) {
  return (
    <button type="button" {...props} disabled={loading || props.disabled} className={buttonClass(variant, className)}>
      {loading ? loadingText : children}
    </button>
  );
}

// Enlace de react-router con aspecto de botón
export function ButtonLink({ to, variant = 'primary', className = '', children }) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

// Botón principal de "añadir": icono + texto ("Nueva cuenta", "Crear presupuesto"…)
export function AddButton({ children, ...props }) {
  return (
    <Button {...props}>
      <Icon name="add_circle" className="text-[20px]" />
      {children}
    </Button>
  );
}

const ICON_BUTTON_TONES = {
  default: 'hover:bg-surface-container-high',
  danger: 'hover:bg-error-container',
};

// Botón cuadrado con solo un icono (editar, eliminar, cerrar…)
export function IconButton({ icon, label, tone = 'default', iconClass = 'text-[20px]', className = '', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      {...props}
      className={`p-1 rounded-lg text-on-surface-variant disabled:opacity-50 ${ICON_BUTTON_TONES[tone]} ${className}`}
    >
      <Icon name={icon} className={iconClass} />
    </button>
  );
}

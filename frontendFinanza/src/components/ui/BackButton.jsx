import { useNavigate } from 'react-router-dom';
import { Icon } from './Icon';

// Botón "Volver": regresa a la página anterior; si no hay (se abrió directo), va a la ruta de respaldo
export function BackButton({ fallback = '/', className = '' }) {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.state && window.history.state.idx > 0) navigate(-1);
    else navigate(fallback);
  };

  return (
    <button
      type="button"
      onClick={goBack}
      className={`inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-xl font-label-lg text-label-lg text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors ${className}`}
    >
      <Icon name="arrow_back" className="text-[20px]" />
      <span>Volver</span>
    </button>
  );
}

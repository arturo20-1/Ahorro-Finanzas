import { IconBadge } from '../ui';

const DEFAULT_COLOR = '#6d7a72';

// Icono de una categoría con su color (si no tiene, usa uno neutro)
export default function CategoryBadge({ category, fallbackIcon = 'sell', size = 'md' }) {
  return <IconBadge icon={(category && category.icon) || fallbackIcon} color={(category && category.color) || DEFAULT_COLOR} size={size} />;
}

// Icono de Material Symbols (la fuente de iconos del diseño)
export function Icon({ name, className = '', fill = false }) {
  return (
    <span className={`material-symbols-outlined ${className}`} style={fill ? { fontVariationSettings: "'FILL' 1" } : undefined}>
      {name}
    </span>
  );
}

const BOX = { md: 'w-10 h-10', sm: 'w-9 h-9' };
const GLYPH = { md: 'text-[22px]', sm: 'text-[20px]' };

// Icono dentro de un cuadro redondeado.
// `color` (hex) lo tiñe con ese color (categorías); `tone` aplica clases de color del tema.
export function IconBadge({ icon, color, tone = '', size = 'md', className = '' }) {
  return (
    <div
      className={`${BOX[size]} rounded-xl flex items-center justify-center shrink-0 ${tone} ${className}`}
      style={color ? { backgroundColor: `${color}22`, color } : undefined}
    >
      <Icon name={icon} className={GLYPH[size]} />
    </div>
  );
}

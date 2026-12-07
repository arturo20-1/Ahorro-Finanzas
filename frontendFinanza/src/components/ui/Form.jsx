import { isGeneralError } from '../../api';
import { Alert } from './Feedback';
import { Button } from './Button';

// Clases de los campos de texto, números, fechas y selects
export const inputClass =
  'w-full bg-surface-container-low rounded-xl px-space-md py-space-sm font-body-md text-body-md text-on-surface placeholder:text-on-surface-variant border border-outline-variant/40 outline-none focus:ring-2 focus:ring-primary/40';

// Etiqueta + control + mensaje de error del campo
export function Field({ label, error, hint, children }) {
  return (
    <label className="flex flex-col gap-1">
      <span className="font-label-md text-label-md text-on-surface-variant">{label}</span>
      {children}
      {hint && !error && <span className="font-label-sm text-label-sm text-on-surface-variant">{hint}</span>}
      {error && <span className="font-label-sm text-label-sm text-error">{error}</span>}
    </label>
  );
}

// Campo de texto/número/fecha con su etiqueta y error. Acepta las props de un <input>.
export function TextField({ label, error, hint, ...inputProps }) {
  return (
    <Field label={label} error={error} hint={hint}>
      <input className={inputClass} {...inputProps} />
    </Field>
  );
}

const asOption = (o) => (typeof o === 'object' ? o : { value: o, label: o });

// <select> sin etiqueta (filtros). `options` = [{ value, label }] o una lista de textos.
export function Select({ options = [], placeholder, className = '', ...selectProps }) {
  return (
    <select className={`${inputClass} ${className}`} {...selectProps}>
      {placeholder !== undefined && <option value="">{placeholder}</option>}
      {options.map(asOption).map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

// Select con etiqueta y error
export function SelectField({ label, error, hint, options, placeholder, ...selectProps }) {
  return (
    <Field label={label} error={error} hint={hint}>
      <Select options={options} placeholder={placeholder} {...selectProps} />
    </Field>
  );
}

// <form> con el espaciado estándar y el aviso de error general (red caída, error del servidor…)
export function Form({ onSubmit, error, children }) {
  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-space-md">
      {isGeneralError(error) && <Alert>{error.message}</Alert>}
      {children}
    </form>
  );
}

// Botones de pie de formulario: Cancelar + enviar
export function FormActions({ onCancel, saving, submitText, disabled }) {
  return (
    <div className="flex justify-end gap-space-sm">
      <Button variant="ghost" onClick={onCancel}>
        Cancelar
      </Button>
      <Button type="submit" loading={saving} disabled={disabled}>
        {submitText}
      </Button>
    </div>
  );
}

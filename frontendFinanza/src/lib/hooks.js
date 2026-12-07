import { useCallback, useEffect, useRef, useState } from 'react';
import { api, fieldError } from '../api';

// Pide datos a la API y los vuelve a pedir si cambian los parámetros.
// Devuelve { data, error, loading, reload }.
export function useFetch(path, params) {
  const [state, setState] = useState({ data: null, error: null, loading: true });
  const counter = useRef(0);
  const key = path + JSON.stringify(params || {});

  const load = useCallback(async () => {
    const id = ++counter.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await api(path, { params });
      if (id === counter.current) setState({ data, error: null, loading: false });
    } catch (e) {
      if (id === counter.current) setState({ data: null, error: e.message, loading: false });
    }
  }, [key]);

  useEffect(() => {
    load();
  }, [load]);

  return { ...state, reload: load };
}

// Estado de un formulario: valores, error del servidor y "guardando".
//   const f = useForm({ name: '' });
//   <Form onSubmit={f.submit(async (data) => { await api(...); })} error={f.error}>
//     <TextField label="Nombre" {...f.field('name')} />
// `onChange` (opcional) se llama cada vez que el usuario edita un campo.
export function useForm(initial, { onChange } = {}) {
  const initialRef = useRef(initial);
  const [form, setForm] = useState(initial);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => {
    if (onChange) onChange();
    setForm((f) => ({ ...f, [key]: e.target.value }));
  };

  // Props listas para un campo: { value, onChange, error }
  const field = (key) => ({ value: form[key], onChange: set(key), error: fieldError(error, key) });

  const reset = () => setForm(initialRef.current);

  // Devuelve el onSubmit del <form>: ejecuta action(form) y guarda el error si falla
  const submit = (action) => async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await action(form);
    } catch (err) {
      setError(err);
    } finally {
      setSaving(false);
    }
  };

  return { form, setForm, error, setError, saving, field, reset, submit };
}

// Formulario de "crear o editar" contra un endpoint REST:
// sin `item` hace POST a `endpoint`; con `item` hace PUT a `endpoint/:id`.
export function useEntityForm({ initial, endpoint, item, onSaved, transform, resetOnSave = false }) {
  const f = useForm(initial);

  const onSubmit = f.submit(async (data) => {
    await api(item ? `${endpoint}/${item.id}` : endpoint, {
      method: item ? 'PUT' : 'POST',
      body: transform ? transform(data) : data,
    });
    if (resetOnSave) f.reset();
    onSaved();
  });

  return { ...f, onSubmit };
}

// Controla el modal de crear/editar: cerrado, "nuevo" o editando un elemento.
export function useEditor() {
  const [editing, setEditing] = useState(null); // null = cerrado, 'new' = crear, objeto = editar
  return {
    isOpen: editing !== null,
    isNew: editing === 'new',
    item: editing && editing !== 'new' ? editing : null,
    openNew: () => setEditing('new'),
    edit: (item) => setEditing(item),
    close: () => setEditing(null),
  };
}

// Borrar un elemento: pide confirmación, llama a la API y recarga la lista.
//   const del = useDelete(reload);
//   del.remove({ id, path: `/accounts/${id}`, confirm: '¿Eliminar?' });
// Expone `error` (mensaje) y `busyId` (el elemento que se está borrando).
export function useDelete(reload) {
  const [error, setError] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const remove = async ({ id, path, confirm }) => {
    if (!window.confirm(confirm)) return;
    setBusyId(id);
    setError(null);
    try {
      await api(path, { method: 'DELETE' });
      await reload();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  };

  return { remove, error, busyId };
}

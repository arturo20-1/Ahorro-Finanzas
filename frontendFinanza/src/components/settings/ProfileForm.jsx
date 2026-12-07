import { useState } from 'react';
import { api } from '../../api';
import { useAuth } from '../../AuthContext';
import { useForm } from '../../lib/hooks';
import { Alert, Button, Form, SectionCard, TextField } from '../ui';

// Datos del perfil: nombre y correo
export default function ProfileForm() {
  const { user, setUser } = useAuth();
  const [saved, setSaved] = useState(false);
  const f = useForm({ name: user.name, email: user.email }, { onChange: () => setSaved(false) });

  const onSubmit = f.submit(async (data) => {
    setSaved(false);
    const res = await api('/profile', { method: 'PUT', body: data });
    setUser(res.data);
    setSaved(true);
  });

  return (
    <SectionCard title="Perfil de usuario" icon="person">
      <Form onSubmit={onSubmit} error={f.error}>
        {saved && <Alert type="success">Perfil actualizado.</Alert>}

        <TextField label="Nombre completo" autoComplete="name" {...f.field('name')} />
        <TextField label="Correo electrónico" type="email" autoComplete="email" {...f.field('email')} />

        <div className="flex justify-end">
          <Button type="submit" loading={f.saving}>
            Guardar cambios
          </Button>
        </div>
      </Form>
    </SectionCard>
  );
}

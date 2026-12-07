import { useState } from 'react';
import { api } from '../../api';
import { useForm } from '../../lib/hooks';
import { Alert, Button, Form, SectionCard, TextField } from '../ui';

// Cambio de contraseña
export default function PasswordForm() {
  const [saved, setSaved] = useState(false);
  const f = useForm({ current_password: '', password: '', password_confirmation: '' }, { onChange: () => setSaved(false) });

  const onSubmit = f.submit(async (data) => {
    setSaved(false);
    await api('/profile/password', { method: 'PUT', body: data });
    f.reset();
    setSaved(true);
  });

  return (
    <SectionCard title="Seguridad" icon="shield">
      <Form onSubmit={onSubmit} error={f.error}>
        {saved && <Alert type="success">Contraseña actualizada. Tus otras sesiones se cerraron.</Alert>}

        <TextField label="Contraseña actual" type="password" autoComplete="current-password" {...f.field('current_password')} />
        <TextField label="Nueva contraseña" type="password" hint="Mínimo 8 caracteres" autoComplete="new-password" {...f.field('password')} />
        <TextField label="Repite la nueva contraseña" type="password" autoComplete="new-password" {...f.field('password_confirmation')} />

        <div className="flex justify-end">
          <Button type="submit" loading={f.saving}>
            Cambiar contraseña
          </Button>
        </div>
      </Form>
    </SectionCard>
  );
}

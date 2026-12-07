import { Page, PageHeader, SectionCard, ThemeToggle } from '../components/ui';
import ProfileForm from '../components/settings/ProfileForm';
import PasswordForm from '../components/settings/PasswordForm';

export default function Settings() {
  return (
    <Page>
      <PageHeader title="Configuración de la cuenta" subtitle="Administra tu perfil, tu contraseña y la apariencia de la app." />

      <section className="grid grid-cols-1 xl:grid-cols-2 gap-space-md">
        <ProfileForm />
        <PasswordForm />
        <SectionCard title="Apariencia" icon="palette">
          <div className="flex items-center justify-between">
            <p className="font-body-md text-body-md text-on-surface-variant">Cambia entre modo claro y oscuro.</p>
            <ThemeToggle />
          </div>
        </SectionCard>
      </section>
    </Page>
  );
}

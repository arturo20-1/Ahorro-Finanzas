# frontendFinanza — Interfaz de Ahorro-Finanzas (React)

Frontend hecho con **React + Vite**. No tiene lógica de negocio: muestra pantallas y le pide los datos a la API
de `backendFinanza` (Laravel), que responde siempre en JSON.

## Puesta en marcha

```bash
npm install
npm run dev                 # http://localhost:5173
```

No hace falta ningún `.env` en desarrollo. El backend debe estar corriendo (`php artisan serve`, por defecto en
`http://127.0.0.1:8000`); si usa otra dirección, cámbiala en `vite.config.js` (constante `BACKEND`).

## Estructura

```
src/
├── main.jsx            Arranque: Router + AuthProvider
├── App.jsx             Rutas de la app y protección (RequireAuth / RequireAdmin)
├── api.js              Cliente de la API: manda el token y traduce los errores
├── AuthContext.jsx     Usuario conectado: login, registro y logout
├── lib/                format.js (dinero y fechas) y hooks.js (useFetch, useForm, useEntityForm, useEditor, useDelete)
├── components/         Piezas reutilizables (ver "Componentes y hooks reutilizables")
│   ├── ui/             Componentes genéricos: botones, tarjetas, formularios, modal, paginación…
│   ├── accounts/       AccountCard, AccountForm
│   ├── budgets/        BudgetCard, BudgetForm
│   ├── goals/          GoalCard, GoalForm, ContributeForm
│   ├── transactions/   TxItem, TxList, TxFilters, TxForm
│   ├── categories/     CategoryBadge
│   ├── settings/       ProfileForm, PasswordForm
│   ├── admin/          AdminHeader, UsersTable, CategoryList, CategoryForm
│   └── Layout.jsx, AuthScene.jsx   Menú lateral y escena de login
└── pages/              Welcome, Login, AdminLogin, Dashboard, Transacciones, Presupuestos,
                        Metas, Reportes, Cuentas, Configuración y Admin
```

## Componentes y hooks reutilizables

Las pantallas (`pages/`) solo se ocupan de pedir datos y decidir qué mostrar; el resto vive en `components/`.
Antes, cada pantalla repetía sus formularios, tarjetas de resumen, filtros y paginación; ahora se escriben una vez.

### `components/ui/` — genéricos, sin lógica de negocio

Todo se importa desde un único sitio: `import { Button, Card, StatCard } from '../components/ui';`

| Grupo | Componentes |
|---|---|
| Estructura | `Page`, `PageHeader`, `Card`, `SectionCard` (tarjeta con título), `Modal`, `EditorModal` |
| Indicadores y listas | `StatCard` + `StatGrid` (tarjetas de resumen), `CardGrid`, `EntityCard` (cabecera + contenido), `ProgressBar`, `ProgressSummary` |
| Formularios | `Form`, `TextField`, `SelectField`, `Select`, `Field`, `FormActions` (Cancelar + Guardar) |
| Botones | `Button`, `AddButton` ("+ Nueva…"), `ButtonLink` (enlace con aspecto de botón), `IconButton` |
| Navegación de listas | `FilterTabs` (pestañas de filtro), `Pagination` |
| Estados y avisos | `Loading`, `ErrorBox`, `Empty`, `Alert` |
| Otros | `Icon`, `IconBadge`, `BackButton`, `ThemeToggle` |

### Por dominio

Cada módulo tiene su carpeta con su tarjeta y su formulario (`AccountCard`/`AccountForm`, `BudgetCard`/`BudgetForm`,
`GoalCard`/`GoalForm`/`ContributeForm`…). `CategoryBadge` (icono con el color de la categoría) lo comparten
transacciones, presupuestos y el panel de administrador; `TxList` lo comparten el dashboard y la lista de transacciones.

### Hooks (`lib/hooks.js`)

| Hook | Para qué sirve |
|---|---|
| `useFetch(path, params)` | Pide datos a la API y devuelve `{ data, error, loading, reload }` |
| `useForm(initial)` | Valores, error del servidor y "guardando" de un formulario; `f.field('name')` da las props de un campo |
| `useEntityForm({ initial, endpoint, item, onSaved })` | Formulario de crear/editar: sin `item` hace `POST endpoint`, con `item` hace `PUT endpoint/:id` |
| `useEditor()` | Estado del modal de crear/editar (`openNew`, `edit(item)`, `close`, `item`) |
| `useDelete(reload)` | Borrar con confirmación, mostrar el error y recargar la lista |

### Ejemplo: un formulario de crear/editar

```jsx
export default function AccountForm({ account, options, onClose, onSaved }) {
  const f = useEntityForm({
    endpoint: '/accounts',
    item: account,              // null = crear, objeto = editar
    onSaved,
    initial: { name: account ? account.name : '', type: options.types[0].value },
  });

  return (
    <Form onSubmit={f.onSubmit} error={f.error}>
      <TextField label="Nombre de la cuenta" {...f.field('name')} />
      <SelectField label="Tipo" options={options.types} {...f.field('type')} />
      <FormActions onCancel={onClose} saving={f.saving} submitText={account ? 'Guardar cambios' : 'Crear cuenta'} />
    </Form>
  );
}
```

### Cómo añadir una pantalla nueva con lista, alta y edición

1. Crea `components/<modulo>/<Modulo>Form.jsx` con `useEntityForm` (como el ejemplo de arriba).
2. Crea `components/<modulo>/<Modulo>Card.jsx` con `EntityCard` (y `IconButton` para editar/eliminar).
3. En la página usa `useFetch`, `useEditor` y `useDelete`, y arma la pantalla con `Page`, `PageHeader`, `AddButton`,
   `StatGrid`/`StatCard`, `FilterTabs`, `CardGrid` y `EditorModal`. Mira `pages/Budgets.jsx` como referencia.
4. Registra la ruta en `App.jsx` y el enlace en `Layout.jsx`.

### Pendiente de reutilizar

`Login.jsx` y `AdminLogin.jsx` comparten la lógica de foco, ojo de contraseña, animación de error y redirección;
`Analytics.jsx` y `Layout.jsx` todavía no usan los componentes nuevos.

## Cómo habla con el backend

1. El login (`POST /api/login`) hace que el backend deje el token en una **cookie HttpOnly**: JavaScript no puede leerla.
2. `api.js` usa `credentials: 'include'`, así que el navegador manda la cookie solo en cada petición.
3. Al abrir la página, `AuthContext` pregunta `GET /api/user` y la cookie dice quién eres.
4. Si la API responde `401` (cookie vencida), la app cierra la sesión y vuelve al login.
5. Si responde `422` (datos inválidos), el formulario muestra el mensaje debajo de cada campo.

> En desarrollo, Vite reenvía todo lo que empiece con `/api` al backend (`vite.config.js`, proxy). Así el navegador ve
> una sola dirección (`http://localhost:5173`) y la cookie funciona sin reglas de CORS. El backend debe estar corriendo
> en `http://127.0.0.1:8000`. En producción, sirve la API bajo el mismo dominio o define `VITE_API_URL`.

## Pantallas

| Ruta | Pantalla | Endpoint principal |
|---|---|---|
| `/` | Inicio | — |
| `/login` | Iniciar sesión / crear cuenta | `POST /login`, `POST /register` |
| `/dashboard` | Resumen del mes | `GET /dashboard` |
| `/transacciones` | Lista con filtros y registro | `GET/POST /transactions` |
| `/presupuestos` | Límites por categoría | `/budgets` |
| `/metas` | Metas de ahorro y abonos | `/goals` |
| `/reportes` | Gráficos y desglose | `GET /analytics` |
| `/cuentas` | Cuentas bancarias | `/accounts` |
| `/configuracion` | Perfil y contraseña | `PUT /profile`, `PUT /profile/password` |
| `/admin/login`, `/admin` | Panel de administrador | `/admin/*` |

El diseño (colores, tipografía y modo oscuro) es el mismo de la versión anterior: usa Tailwind por CDN
configurado en `index.html`.

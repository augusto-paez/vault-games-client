# Vault Games Client

Frontend del Trabajo Práctico Final de la diplomatura Fullstack MERN. Interfaz web para explorar el catálogo de videojuegos, gestionar perfiles y mantener listas personales de juegos.

## Stack

- **Framework:** React 18 + Vite
- **Estilos:** TailwindCSS v4
- **Routing:** react-router v7
- **HTTP client:** Axios
- **Formularios:** react-hook-form
- **Deployment:** Vercel

## Funcionalidades

- Página de inicio pública con el catálogo completo, filtros y paginado
- Registro e inicio de sesión con JWT
- Selector de perfiles por cuenta (soporte para perfiles adulto / niño)
- Catálogo con filtros por género, plataforma y búsqueda por texto (confirmada con botón o Enter)
- Filtrado automático por edad cuando el perfil activo es de tipo niño
- Detalle de juego con opción de guardar en la watchlist del perfil
- Watchlist personal por perfil
- Panel de administración para gestionar el catálogo (solo rol admin)
- Tema claro / oscuro persistido en localStorage
- Navbar con menú lateral (sidebar) que incluye navegación, toggle de tema y cierre de sesión
- Footer con copyright y crédito a RAWG.io visible en todas las páginas

## Instalación

```bash
pnpm install
```

## Variables de entorno

Crear un `.env` en la raíz basándose en `.env.example`:

```
VITE_API_URL=
```

## Scripts

```bash
pnpm run dev      # Servidor de desarrollo
pnpm run build    # Build de producción
pnpm run preview  # Vista previa del build
```

## Estructura del proyecto

```
src/
├── api/
│   ├── axios.config.js         # Instancia de Axios con interceptor de JWT
│   ├── auth.api.js
│   ├── game.api.js
│   └── profile.api.js
├── components/
│   ├── common/
│   ├── game/
│   │   ├── GameCard.jsx
│   │   ├── GameFilters.jsx
│   │   ├── GameForm.jsx
│   │   └── GamePagination.jsx
│   ├── layout/
│   │   ├── Footer.jsx          # Footer con copyright y crédito a RAWG
│   │   └── Navbar.jsx          # Navbar con sidebar de navegación y toggle de tema
│   └── profile/
│       └── ProfileForm.jsx
├── context/
│   ├── AuthContext.jsx         # Token y datos del usuario autenticado
│   ├── ProfileContext.jsx      # Perfil activo seleccionado
│   └── ThemeContext.jsx
├── hooks/
│   ├── useGames.js
│   └── useProfiles.js
├── pages/
│   ├── HomePage.jsx            # Catálogo público (sin login)
│   ├── LoginPage.jsx
│   ├── RegisterPage.jsx
│   ├── ProfileSelectorPage.jsx
│   ├── ProfilesPage.jsx
│   ├── CatalogPage.jsx
│   ├── GameDetailPage.jsx
│   ├── WatchlistPage.jsx
│   └── AdminPage.jsx
├── router/
│   ├── AppRouter.jsx
│   ├── ProtectedRoute.jsx      # Requiere token válido
│   ├── ProfileRoute.jsx        # Requiere token + perfil activo
│   └── AdminRoute.jsx          # Requiere rol admin
└── utils/
    └── token.utils.js
```

## Rutas

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/` | Público | Página de inicio con catálogo |
| `/games/public/:id` | Público | Detalle de juego (solo lectura) |
| `/login` | Público | Inicio de sesión |
| `/register` | Público | Registro |
| `/profiles` | Autenticado | Selector de perfil |
| `/profiles/manage` | Autenticado | Gestión de perfiles |
| `/catalog` | Autenticado + perfil | Catálogo completo |
| `/games/:id` | Autenticado + perfil | Detalle con watchlist |
| `/watchlist` | Autenticado + perfil | Lista personal |
| `/admin` | Admin | Panel de administración |

## Despliegue en Vercel

1. Importar el repositorio en Vercel.
2. Agregar la variable de entorno `VITE_API_URL` apuntando a la URL del backend en Render.
3. Vercel detecta Vite automáticamente y configura el build.

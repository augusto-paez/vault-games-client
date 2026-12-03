# Vault Games Client

Interfaz web para explorar el catálogo de videojuegos, gestionar perfiles y mantener listas personales de juegos.

## Stack

- **Framework:** React 19 + Vite
- **Estilos:** TailwindCSS v4
- **Routing:** react-router v8
- **HTTP client:** Axios
- **Formularios:** react-hook-form
- **Deployment:** [Vercel](https://vault-games-xi.vercel.app)

## Funcionalidades

- Página de inicio pública (landing)
- Catálogo público con filtros por género, plataforma y búsqueda por texto
- Registro e inicio de sesión con JWT
- Selector de perfiles por cuenta (soporte para perfiles adulto / niño)
- Filtrado automático por edad cuando el perfil activo es de tipo niño
- Detalle de juego con opción de guardar en la watchlist (requiere sesión y perfil)
- Watchlist personal por perfil
- Panel de administración para gestionar el catálogo (solo rol admin)
- Tema claro / oscuro persistido en localStorage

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
```

## Rutas

| Ruta | Acceso | Descripción |
|------|--------|-------------|
| `/` | Público | Landing |
| `/login` | Público | Inicio de sesión |
| `/register` | Público | Registro |
| `/catalog` | Público | Catálogo con filtros y paginado |
| `/games/:id` | Público | Detalle de juego (guardar en watchlist requiere sesión) |
| `/profiles` | Autenticado | Selector de perfil activo |
| `/profiles/manage` | Autenticado | Gestión de perfiles (crear, editar, eliminar) |
| `/watchlist` | Autenticado + perfil | Lista personal del perfil activo |
| `/admin` | Admin | Panel de administración del catálogo |

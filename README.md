# ignaciocubelas.com

Web personal de Ignacio Cubelas. Astro 7 y CSS propio. Deploy en Cloudflare Workers con Workers Builds.

## Setup

```bash
npm ci
npm run dev
```

## Comandos

| Comando | Acción |
|---------|--------|
| `npm run dev` | Servidor de desarrollo → localhost:4321 |
| `npm run build` | Build de producción → `dist/` |
| `npm run preview` | Preview del build |
| `npx astro add <integration>` | Añadir integración |

## Stack

- [Astro 7](https://astro.build)
- CSS propio con variables (Tailwind CSS v4 está instalado, pero no se usa)
- [Mona Sans](https://github.com/github/mona-sans), con licencia SIL OFL 1.1 (`public/fonts/mona-sans-OFL.txt`)
- Cloudflare Workers

## Documentación

- [Diseño «La ría»](docs/decisions/004-la-ria.md)
- [Design System](docs/design-system.md)
- [SEO Strategy](docs/seo-strategy.md)
- [Deployment](docs/deployment.md)
- [Decisiones de arquitectura](docs/decisions/)

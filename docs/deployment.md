# Deployment — ignaciocubelas.com

## Plataforma

**Cloudflare Pages** — deploy automático desde rama `main`.

## Setup inicial (una vez)

### 1. Conectar repositorio

1. Ir a [Cloudflare Dashboard](https://dash.cloudflare.com) → Pages → Create a project
2. Conectar GitHub repo
3. Build settings:
   - **Framework preset:** Astro
   - **Build command:** `bun run build`
   - **Build output directory:** `dist`
   - **Root directory:** `/` (raíz del repo)

### 2. Variables de entorno

| Variable | Entorno | Descripción |
|----------|---------|-------------|
| `NODE_VERSION` | Production + Preview | `22` |

Añadir en Cloudflare Pages → Settings → Environment variables.

### 3. Dominio personalizado

1. Cloudflare Pages → Custom domains → Add domain
2. Añadir `ignaciocubelas.com`
3. Si el dominio está en Cloudflare DNS: propagación automática
4. Si está en otro registrador: apuntar CNAME a `<project>.pages.dev`

## Flujo de trabajo

```
feature branch → PR → preview deploy automático en <hash>.ignaciocubelas.pages.dev
main → producción automática en ignaciocubelas.com
```

## Comandos locales

```bash
bun dev              # desarrollo local → localhost:4321
bun run build        # build → dist/
bun run preview      # preview del build → localhost:4321
```

## Verificación post-deploy

```bash
# 1. Verificar indexación
/seo google inspect https://ignaciocubelas.com

# 2. Submit sitemap
/seo google sitemaps sc-domain:ignaciocubelas.com

# 3. PageSpeed
/seo google pagespeed https://ignaciocubelas.com

# 4. Structured data
# → https://search.google.com/test/rich-results?url=ignaciocubelas.com
```

## Google Search Console

1. Añadir propiedad `sc-domain:ignaciocubelas.com`
2. Verificar vía DNS TXT record en Cloudflare
3. Submit sitemap: `https://ignaciocubelas.com/sitemap-index.xml`
4. Configurar en `~/.config/claude-seo/google-api.json`:
   ```json
   {
     "default_property": "sc-domain:ignaciocubelas.com"
   }
   ```

## Notas

- Cloudflare maneja CDN, SSL y minificación automáticamente
- Astro genera sitemap con `@astrojs/sitemap` — verificar que el adapter de Cloudflare esté configurado
- Preview deploys útiles para revisar cambios de diseño antes de producción

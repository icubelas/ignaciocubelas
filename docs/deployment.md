# Deployment — ignaciocubelas.com

## Plataforma

**Cloudflare Workers** (Worker `ignaciocubelas`, adaptador `@astrojs/cloudflare`). Repositorio `icubelas/ignaciocubelas` en GitHub. Workers Builds, la integración Git de Cloudflare, construye y publica cada push a `main`. Las PR contra `main` pasan además `.github/workflows/ci.yml` (solo build).

## Setup inicial (una vez)

### 1. Workers Builds

En Cloudflare → Workers & Pages → `ignaciocubelas` → Settings → Build:

- **Repositorio:** `icubelas/ignaciocubelas`, rama de producción `main`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Root directory:** `/`

El token de API lo gestiona Cloudflare; el repositorio no necesita secrets. IndexNow no se lanza solo: ejecutar `npm run indexnow` después de un build, o añadirlo al deploy command.

El build no funciona en la Raspberry Pi: `workerd` falla allí por el espacio de direcciones virtual del kernel. Allí se usa `npx astro build --config astro.local.config.mjs`, que genera las páginas sin el Worker: el formulario no funciona en esa versión.

### 2. Variables de entorno

| Variable | Entorno | Descripción |
|----------|---------|-------------|
| `RESEND_API_KEY` | Production (secret) | API key de Resend para el formulario de contacto |
| `CONTACT_TO` | Production (secret) | Correo que recibe los mensajes del formulario |

Ambas son secrets del Worker (`wrangler secret put RESEND_API_KEY`, `wrangler secret put CONTACT_TO`); `wrangler deploy` los conserva.

**Antes de publicar una versión que use `CONTACT_TO`, hay que crear ese secret.** Si falta, el formulario no envía nada: registra «CONTACT_TO no configurada» y lleva a `/contacto?estado=error`. `CONTACT_TO` no se escribe en el código; el correo público solo figura en `/privacidad/` y `/aviso-legal/`.

### 2b. Formulario de contacto (Resend)

El endpoint `src/pages/api/contact.ts` envía email vía Resend. Setup una vez:

1. Crear cuenta en [resend.com](https://resend.com) y verificar el dominio `ignaciocubelas.com` (registros DNS SPF/DKIM en Cloudflare).
2. Crear API key y guardarla como secret `RESEND_API_KEY` en el proyecto Cloudflare (dashboard, o `wrangler secret put RESEND_API_KEY`).
3. Remitente configurado: `contacto@ignaciocubelas.com` → entrega a la dirección guardada en `CONTACT_TO`, con `reply_to` del visitante.
4. Probar: enviar desde `/contacto` en producción y confirmar recepción.

### 2c. Cloudflare Web Analytics

Sin cookies, sin banner de consentimiento. CSP ya permite `static.cloudflareinsights.com`.

1. Dashboard → Analytics & Logs → Web Analytics → Add site (`ignaciocubelas.com`).
2. Copiar el snippet beacon y pegarlo antes de `</body>` en `src/layouts/BaseLayout.astro`:
   ```html
   <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "TOKEN_AQUI"}'></script>
   ```
3. Verificar en consola del navegador que el beacon carga sin error CSP.

Nota: no se usa `integrity` (SRI) en el beacon porque Cloudflare lo actualiza sin versionar y rompería la carga; la CSP limita `script-src` a ese origen como mitigación.

### 3. Dominio personalizado

`wrangler.jsonc` declara `ignaciocubelas.com` y `www.ignaciocubelas.com` como `custom_domain`; el deploy los mantiene. El DNS está en Cloudflare.

## Flujo de trabajo

```
rama → PR (ci.yml: build) → merge a main → Workers Builds → ignaciocubelas.com
```

## Comandos locales

```bash
npm run dev            # desarrollo local → localhost:4321
npm run build        # build → dist/
npm run preview      # preview del build → localhost:4321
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

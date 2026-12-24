/**
 * generate-covers.mjs
 * Genera portadas 1200×630 para artículos de ignaciocubelas.com
 * Usa Satori + @resvg/resvg-js + sharp
 * Diseño «La ría»: paisaje de día, título en Mona Sans y la firma con el sello
 */

import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'fs'
import { resolve, join, dirname, relative } from 'path'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'
import sharp from 'sharp'

const ROOT = process.cwd()
const POSTS_DIR = resolve(ROOT, 'src/content/articulos')
const OUT_DIR = resolve(ROOT, 'src/assets/covers')
// Copia pública con URL estable (sin hash) para og:image y enclosure RSS
const PUBLIC_DIR = resolve(ROOT, 'public/covers')
const FONTS_DIR = resolve(ROOT, 'scripts/covers/fonts')
const MANIFEST_PATH = resolve(OUT_DIR, 'manifest.json')

mkdirSync(OUT_DIR, { recursive: true })
mkdirSync(PUBLIC_DIR, { recursive: true })

// --- Fuentes estáticas TTF (Satori no acepta variable fonts con tabla fvar) ---
// Mona Sans fijada a peso 640 y anchura 108, los de los títulos de la web.
// Lleva otro nombre porque la licencia OFL reserva «Mona» para la original.
const FONT_TITULO = readFileSync(resolve(FONTS_DIR, 'PortadaRia.ttf'))
const TINTA = '#0a1c28'

// Paisaje común a todas las portadas, aclarado arriba para que el título se lea
const VELO = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="v" x2="0" y2="1"><stop offset="0" stop-color="#f1f5f7" stop-opacity=".62"/><stop offset=".55" stop-color="#f1f5f7" stop-opacity=".5"/><stop offset=".72" stop-color="#f1f5f7" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#v)"/>
</svg>`
const FONDO = await sharp(resolve(ROOT, 'public/ria/dia.webp'))
  .resize({ width: 1200 })
  .extract({ left: 0, top: 22, width: 1200, height: 630 })
  .composite([{ input: Buffer.from(VELO) }])
  .png()
  .toBuffer()

// El sello de la cabecera, el mismo dibujo que el icono de la pestaña
const SELLO = `data:image/svg+xml;base64,${readFileSync(resolve(ROOT, 'public/favicon.svg')).toString('base64')}`

// Normaliza BOM y CRLF para que los regex con \n funcionen con archivos de Windows/Notion
function normalizeContent(raw) {
  return raw.replace(/^﻿/, '').replace(/\r\n/g, '\n')
}

// --- Parser de frontmatter YAML minimal ---
function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/)
  if (!match) return {}

  const fm = {}
  const lines = match[1].split('\n')
  let inTags = false
  const tagsList = []

  for (const line of lines) {
    if (/^tags:/.test(line)) {
      inTags = true
      // inline tags: ["a", "b"]
      const inline = line.replace(/^tags:\s*/, '')
      if (inline.trim().startsWith('[')) {
        inTags = false
        fm.tags = inline.replace(/[\[\]"']/g, '').split(',').map(s => s.trim()).filter(Boolean)
      }
      continue
    }
    if (inTags) {
      if (/^\s+-/.test(line)) {
        tagsList.push(line.replace(/^\s+-\s*/, '').replace(/["']/g, '').trim())
        continue
      } else {
        inTags = false
        fm.tags = tagsList
      }
    }
    const kv = line.match(/^(\w+):\s*(.+)/)
    if (kv) {
      const key = kv[1]
      let val = kv[2].replace(/^["']|["']$/g, '').trim()
      if (key === 'draft') fm[key] = val === 'true'
      else fm[key] = val
    }
  }
  if (inTags) fm.tags = tagsList
  return fm
}

// --- Helpers ---
function wrapText(text, maxCharsPerLine, maxLines) {
  const words = text.split(' ')
  const lines = []
  let current = ''

  for (let word of words) {
    if (lines.length >= maxLines) break
    // Palabra suelta más larga que la línea: corte duro para no desbordar el lienzo
    if (word.length > maxCharsPerLine) {
      word = word.slice(0, maxCharsPerLine - 1) + '…'
    }
    const test = current ? `${current} ${word}` : word
    if (test.length > maxCharsPerLine && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current && lines.length < maxLines) lines.push(current)
  if (lines.length === maxLines && current !== lines[lines.length - 1]) {
    // truncate last line
    const last = lines[maxLines - 1]
    if (last.length > maxCharsPerLine - 1) {
      lines[maxLines - 1] = last.slice(0, maxCharsPerLine - 1) + '…'
    }
  }
  return lines
}

// --- Genera la SVG / PNG via satori ---
async function renderCover({ title }) {
  // Título más largo → letra más pequeña
  const fontSize = title.length > 80 ? 62 : title.length > 60 ? 70 : title.length > 40 ? 80 : 88
  const titleLines = wrapText(title, Math.floor(1900 / fontSize), 4)
  const texto = (contenido, style) => ({
    type: 'div',
    props: { style: { fontFamily: 'Portada Ria', fontWeight: 600, color: TINTA, ...style }, children: contenido },
  })

  // Posiciones absolutas: el alto con relleno cambia entre versiones de Satori
  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          position: 'relative',
        },
        children: [
          {
            type: 'div',
            props: {
              style: { position: 'absolute', top: '60px', left: '72px', display: 'flex', flexDirection: 'column' },
              children: titleLines.map((linea) =>
                texto(linea, { fontSize: `${fontSize}px`, lineHeight: '1.06', letterSpacing: '-0.035em' })
              ),
            },
          },
          {
            type: 'div',
            props: {
              style: {
                position: 'absolute',
                bottom: '56px',
                left: '72px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '14px 28px 14px 14px',
                borderRadius: '20px',
                background: '#fff',
              },
              children: [
                { type: 'img', props: { src: SELLO, width: 52, height: 52 } },
                texto('Ignacio Cubelas', { fontSize: '30px', letterSpacing: '-0.02em' }),
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Portada Ria', data: FONT_TITULO, weight: 600, style: 'normal' }],
    }
  )

  const capa = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng()
  return sharp(FONDO).composite([{ input: capa }]).png({ palette: true, colours: 256, dither: 0.6, effort: 10 }).toBuffer()
}

// --- Main ---
// Recursivo: espeja el patrón '**/*.md' del loader glob de la colección.
const files = readdirSync(POSTS_DIR, { recursive: true })
  .map(String)
  .filter(f => f.endsWith('.md'))
const manifest = {}

let generated = 0
let skipped = 0

for (const file of files) {
  // slug = post.id de Astro: ruta relativa sin extensión (subdirectorios incluidos)
  const slug = file.replace(/\\/g, '/').replace(/\.md$/, '')
  const mdPath = join(POSTS_DIR, file)
  const content = normalizeContent(readFileSync(mdPath, 'utf-8'))
  const fm = parseFrontmatter(content)

  if (fm.draft === true) {
    console.log(`  - skipping draft: ${slug}`)
    skipped++
    continue
  }

  console.log(`  → generating cover for: ${slug}`)
  const png = await renderCover({
    title: fm.title ?? slug,
  })

  const outPath = join(OUT_DIR, `${slug}.png`)
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, png)
  const publicPath = join(PUBLIC_DIR, `${slug}.png`)
  mkdirSync(dirname(publicPath), { recursive: true })
  writeFileSync(publicPath, png)
  manifest[slug] = { length: png.length }
  console.log(`  ✓ ${slug}.png (${png.length} bytes)`)

  // Añade cover al frontmatter si falta (guard extra contra duplicados
  // si el parse fallara: nunca inyectar si ya existe una línea cover:)
  const hasCoverLine = /^cover:/m.test(content)
  if (!fm.cover && !hasCoverLine) {
    const coverRelPath = relative(dirname(mdPath), outPath).replace(/\\/g, '/')
    const updated = content.replace(/^---\n/, `---\ncover: "${coverRelPath}"\n`)
    if (updated !== content) {
      writeFileSync(mdPath, updated)
      console.log(`    → frontmatter cover añadido`)
    } else {
      console.warn(`  ⚠ no se pudo inyectar cover en ${file} (frontmatter no reconocido)`)
    }
  }

  generated++
}

writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2))
console.log(`\n  Manifest: ${MANIFEST_PATH}`)
console.log(`  Generadas: ${generated} | Saltadas (draft): ${skipped}`)

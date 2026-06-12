/**
 * generate-covers.mjs
 * Genera portadas 1200×630 para artículos de ignaciocubelas.com
 * Usa Satori + @resvg/resvg-js + sharp
 * Paleta: crema #f3eee4, texto #181512, accent por tag
 */

import { readFileSync, writeFileSync, readdirSync, mkdirSync, existsSync } from 'fs'
import { resolve, join, dirname, relative } from 'path'
import satori from 'satori'
import { Resvg } from '@resvg/resvg-js'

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
const FONT_NEWSREADER_BOLD = readFileSync(resolve(FONTS_DIR, 'Newsreader-Bold.ttf'))
const FONT_JETBRAINS = readFileSync(resolve(FONTS_DIR, 'JetBrainsMono-Regular.ttf'))

// --- Paleta de colores por tag ---
const TAG_COLORS = {
  'automatización': '#2f6378',
  'automatizacion':  '#2f6378',
  'ia':              '#a74f3b',
  'inteligencia artificial': '#a74f3b',
  'herramientas':    '#65714e',
  'herramienta':     '#65714e',
  'n8n':             '#65714e',
  'no-code':         '#65714e',
}
const DEFAULT_COLOR = '#bc8b2d'

function accentForTags(tags) {
  if (!Array.isArray(tags)) return DEFAULT_COLOR
  for (const tag of tags) {
    const key = tag.toLowerCase().trim()
    if (TAG_COLORS[key]) return TAG_COLORS[key]
  }
  return DEFAULT_COLOR
}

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
function formatKicker(pubDateStr) {
  const d = pubDateStr ? new Date(pubDateStr) : new Date()
  return d.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' }).toUpperCase()
}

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
async function renderCover({ title, tags, pubDate }) {
  const accent = accentForTags(tags)
  const kicker = `IGNACIOCUBELAS.COM · ${formatKicker(pubDate)}`
  const firstTag = Array.isArray(tags) && tags.length > 0 ? tags[0].toUpperCase() : ''

  // Font size logic: title más largo → fuente más pequeña
  const titleLen = title.length
  const fontSize = titleLen > 80 ? 60 : titleLen > 60 ? 68 : titleLen > 40 ? 76 : 82
  const maxChars = Math.floor(22 * 82 / fontSize) // ~22 chars a 82px

  const titleLines = wrapText(title, maxChars, 4)

  // Retícula: líneas verticales cada 96px
  const gridLines = []
  for (let x = 96; x < 1200; x += 96) {
    gridLines.push({
      type: 'div',
      props: {
        style: {
          position: 'absolute',
          top: '0',
          left: `${x}px`,
          width: '1px',
          height: '630px',
          background: 'rgba(24,21,18,0.04)',
        },
        children: '',
      },
    })
  }

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#f3eee4',
          position: 'relative',
          overflow: 'hidden',
          padding: '0',
        },
        children: [
          // Retícula — wrapper absoluto
          {
            type: 'div',
            props: {
              style: { position: 'absolute', top: '0', left: '0', width: '1200px', height: '630px', display: 'flex' },
              children: gridLines,
            },
          },
          // Barra superior de color
          {
            type: 'div',
            props: {
              style: { width: '1200px', height: '8px', background: accent, flexShrink: '0' },
              children: '',
            },
          },
          // Contenido central
          {
            type: 'div',
            props: {
              style: {
                flex: '1',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '48px 72px 56px',
              },
              children: [
                // Kicker
                {
                  type: 'div',
                  props: {
                    style: {
                      fontFamily: 'JetBrains Mono',
                      fontSize: '20px',
                      fontWeight: 400,
                      color: '#6d665e',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    },
                    children: kicker,
                  },
                },
                // Título (líneas)
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                    },
                    children: titleLines.map(line => ({
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'Newsreader',
                          fontSize: `${fontSize}px`,
                          fontWeight: 700,
                          color: '#181512',
                          lineHeight: '1.05',
                          letterSpacing: '-0.02em',
                        },
                        children: line,
                      },
                    })),
                  },
                },
                // Tag inferior
                firstTag
                  ? {
                      type: 'div',
                      props: {
                        style: {
                          fontFamily: 'JetBrains Mono',
                          fontSize: '18px',
                          fontWeight: 400,
                          color: accent,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                        },
                        children: firstTag,
                      },
                    }
                  : { type: 'div', props: { style: { display: 'flex' }, children: '' } },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Newsreader',
          data: FONT_NEWSREADER_BOLD,
          weight: 700,
          style: 'normal',
        },
        {
          name: 'JetBrains Mono',
          data: FONT_JETBRAINS,
          weight: 400,
          style: 'normal',
        },
      ],
    }
  )

  const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } })
  return resvg.render().asPng()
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
    tags: fm.tags,
    pubDate: fm.pubDate,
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

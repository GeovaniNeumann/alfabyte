/**
 * Pré-renderização (SSG): gera um HTML completo para cada rota.
 * Assim o Google e as prévias de link (WhatsApp, Facebook, LinkedIn)
 * recebem todo o conteúdo sem precisar executar JavaScript.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverDir = path.join(root, 'dist-server')

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8')
const { render, routes } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

const SITE = 'https://alfabyte.com.br'
const today = new Date().toISOString().slice(0, 10)
const sitemapUrls = []

for (const route of routes) {
  const { html, head, meta } = render(route)
  const page = template
    .replace('<html lang="pt-BR">', `<html lang="pt-BR" data-page="${route}">`)
    .replace('<!--app-head-->', head)
    .replace('<!--app-html-->', html)

  const file =
    route === '/' ? 'index.html' : route === '/404' ? '404.html' : path.join(route.slice(1), 'index.html')
  const out = path.join(dist, file)
  fs.mkdirSync(path.dirname(out), { recursive: true })
  fs.writeFileSync(out, page)
  console.log(`  ✓ ${route.padEnd(28)} -> dist/${file}`)

  if (!meta.noindex) {
    sitemapUrls.push(
      `  <url>\n    <loc>${SITE}${route === '/' ? '/' : route}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route === '/' ? '1.0' : '0.3'}</priority>\n  </url>`,
    )
  }
}

fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`,
)
console.log('  ✓ sitemap.xml')

fs.rmSync(serverDir, { recursive: true, force: true })

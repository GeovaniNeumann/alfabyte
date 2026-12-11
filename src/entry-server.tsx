import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { App } from './App'
import { pages, renderHead } from './seo'

export function render(path: string) {
  const meta = pages[path] ?? pages['/404']!
  const html = renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  )
  return { html, head: renderHead(meta), meta }
}

export const routes = Object.keys(pages)

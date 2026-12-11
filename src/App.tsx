import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Hero } from './sections/Hero'
import { Differentials } from './sections/Differentials'
import { About } from './sections/About'
import { Services } from './sections/Services'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'
import { Privacy } from './pages/Privacy'
import { NotFound } from './pages/NotFound'

/** Normaliza o caminho ("/politica-de-privacidade/" -> "/politica-de-privacidade") */
export const normalizePath = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

export function App({ path }: { path: string }) {
  const route = normalizePath(path)
  const isHome = route === '/'

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Pular para o conteúdo
      </a>
      <Header solid={!isHome} />
      {isHome ? (
        <main id="conteudo">
          <Hero />
          <Differentials />
          <About />
          <Services />
          <Faq />
          <Contact />
        </main>
      ) : route === '/politica-de-privacidade' ? (
        <Privacy />
      ) : (
        <NotFound />
      )}
      <Footer onHome={isHome} />
      <WhatsAppFloat />
    </>
  )
}

import { useEffect, useState } from 'react'
import { WhatsAppIcon } from './icons'
import { whatsappLink } from '../config/site'

/** Botão flutuante: aparece depois que o visitante rola a página (no topo o hero já tem o CTA de WhatsApp). */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de falar com um especialista.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a Alfabyte pelo WhatsApp"
      tabIndex={visible ? undefined : -1}
      className={`group fixed right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/20 transition-all duration-300 hover:bg-[#1ebe5b] sm:right-6 sm:bottom-6 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'
      }`}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-25 motion-reduce:hidden" />
      <WhatsAppIcon size={30} />
      <span className="hidden max-w-0 overflow-hidden text-[0.95rem] font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40 group-hover:pr-1 md:inline">
        Fale no WhatsApp
      </span>
    </a>
  )
}

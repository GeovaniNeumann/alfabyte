import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Menu, X, MessageCircle, Mail } from 'lucide-react'
import { Logo } from './Logo'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappLink } from '../config/site'
import markUrl from '../assets/logo-mark.webp'

// Classes estáticas (sem style inline, compatível com a CSP)
const itemDelays = ['delay-[80ms]', 'delay-[125ms]', 'delay-[170ms]', 'delay-[215ms]', 'delay-[260ms]']

type Props = {
  /** Header sempre sólido (páginas internas sem hero escuro) */
  solid?: boolean
}

export function Header({ solid = false }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#inicio')
  const closeBtn = useRef<HTMLButtonElement>(null)
  const openBtn = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  const isSolid = solid || scrolled
  // Em páginas internas os links de âncora voltam para a home
  const prefix = solid ? '/' : ''

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Destaca no menu a seção visível
  useEffect(() => {
    if (solid) return
    const sections = navLinks
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter((el): el is HTMLElement => el !== null)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [solid])

  // Menu mobile: trava o scroll, fecha no Esc e mantém o foco dentro do painel
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'Tab' && drawer.current) {
        const f = drawer.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
        const first = f[0]
        const last = f[f.length - 1]
        if (!first || !last) return
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      openBtn.current?.focus()
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isSolid
            ? 'border-b border-slate-200/80 bg-white/85 shadow-[0_4px_24px_-12px_rgb(7_18_38/0.18)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className={`container-site flex items-center justify-between transition-all duration-300 ${isSolid ? 'h-[4.25rem]' : 'h-20'}`}>
          <Logo tone={isSolid ? 'dark' : 'light'} />

          <nav aria-label="Menu principal" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {navLinks.map((l) => {
                const isActive = !solid && active === l.href
                return (
                  <li key={l.href}>
                    <a
                      href={prefix + l.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={`relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors ${
                        isSolid
                          ? isActive
                            ? 'text-brand-blue'
                            : 'text-slate-600 hover:text-navy-900'
                          : isActive
                            ? 'text-white'
                            : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {l.label}
                      <span
                        className={`absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-gradient transition-transform duration-300 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`${prefix}#contato`}
              className="hidden items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-[0.95rem] font-semibold text-white shadow-lg shadow-brand-blue/25 transition hover:-translate-y-0.5 hover:shadow-brand-blue/40 sm:inline-flex"
            >
              <MessageCircle size={18} aria-hidden />
              Fale conosco
            </a>
            <button
              ref={openBtn}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className={`inline-flex size-11 items-center justify-center rounded-xl transition lg:hidden ${
                isSolid ? 'text-navy-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
            >
              <Menu size={26} aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile lateral */}
      <div className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`} aria-hidden={!open}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          ref={drawer}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 right-0 flex w-[min(86vw,22rem)] flex-col overflow-hidden bg-navy-900 shadow-2xl transition-transform duration-300 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Logo de fundo */}
          <img
            src={markUrl}
            alt=""
            aria-hidden
            width={400}
            height={312}
            loading="lazy"
            className="pointer-events-none absolute -right-20 bottom-16 w-[22rem] max-w-none opacity-[0.07] select-none"
          />
          <div className="pointer-events-none absolute -top-24 -left-24 size-64 rounded-full bg-brand-blue/25 blur-3xl" />

          <div className="relative flex h-20 items-center justify-between border-b border-white/10 px-5">
            <Logo tone="light" />
            <button
              ref={closeBtn}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex size-11 items-center justify-center rounded-xl text-white transition hover:bg-white/10"
            >
              <X size={26} aria-hidden />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="relative flex-1 overflow-y-auto px-3 py-6">
            <ul className="space-y-1">
              {navLinks.map((l, i) => (
                <li
                  key={l.href}
                  className={`transition-all duration-300 ${open ? `translate-x-0 opacity-100 ${itemDelays[i] ?? ''}` : 'translate-x-6 opacity-0 delay-0'}`}
                >
                  <a
                    href={prefix + l.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-medium transition ${
                      !solid && active === l.href ? 'bg-white/10 text-white' : 'text-slate-200 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {l.label}
                    {!solid && active === l.href && <span className="size-2 rounded-full bg-brand-teal" />}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative space-y-4 border-t border-white/10 p-5">
            <a
              href={`${prefix}#contato`}
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-blue/30"
            >
              <MessageCircle size={20} aria-hidden />
              Fale conosco
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de mais informações.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-base font-medium text-white transition hover:bg-white/5"
            >
              <WhatsAppIcon size={20} />
              WhatsApp
            </a>
            <div className="flex items-center justify-center gap-3 pt-1">
              <SocialLink href={site.social.instagram} label="Instagram da Alfabyte">
                <InstagramIcon />
              </SocialLink>
              <SocialLink href={site.social.facebook} label="Facebook da Alfabyte">
                <FacebookIcon />
              </SocialLink>
              <SocialLink href={`mailto:${site.email}`} label={`Enviar e-mail para ${site.email}`} external={false}>
                <Mail size={20} aria-hidden />
              </SocialLink>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

function SocialLink({
  href,
  label,
  children,
  external = true,
}: {
  href: string
  label: string
  children: ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-brand-teal/60 hover:text-brand-teal"
    >
      {children}
    </a>
  )
}

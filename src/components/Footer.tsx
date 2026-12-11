import { Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { Logo } from './Logo'
import { InstagramIcon, FacebookIcon, WhatsAppIcon } from './icons'
import { navLinks, site, whatsappLink } from '../config/site'
import { services } from '../data/content'

export function Footer({ onHome = true }: { onHome?: boolean }) {
  const prefix = onHome ? '' : '/'
  const year = new Date().getFullYear()
  const a = site.address

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-brand-gradient opacity-60" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-brand-blue/10 blur-3xl" />

      <div className="container-site relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr] lg:gap-10">
        <div>
          <Logo tone="light" href={`${prefix}#inicio`} />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-slate-400">
            Soluções de TI para empresas: suporte, manutenção, infraestrutura, sistemas e sites, com atendimento próximo e
            transparente.
          </p>
          <div className="mt-6 flex gap-3">
            <FooterSocial href={site.social.instagram} label="Instagram da Alfabyte">
              <InstagramIcon />
            </FooterSocial>
            <FooterSocial href={site.social.facebook} label="Facebook da Alfabyte">
              <FacebookIcon />
            </FooterSocial>
            <FooterSocial href={`mailto:${site.email}`} label={`Enviar e-mail para ${site.email}`} external={false}>
              <Mail size={20} aria-hidden />
            </FooterSocial>
          </div>
        </div>

        <FooterCol title="Navegação">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={prefix + l.href} className="transition hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/politica-de-privacidade" className="transition hover:text-white">
              Política de Privacidade
            </a>
          </li>
        </FooterCol>

        <FooterCol title="Serviços">
          {services.map((s) => (
            <li key={s.title}>
              <a href={`${prefix}#servicos`} className="transition hover:text-white">
                {s.title}
              </a>
            </li>
          ))}
        </FooterCol>

        <FooterCol title="Contato">
          <li>
            <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all transition hover:text-white">
              <Mail size={20} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden />
              {site.email}
            </a>
          </li>
          <li>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition hover:text-white"
            >
              <WhatsAppIcon size={20} className="mt-0.5 shrink-0 text-brand-teal" />
              {site.whatsappDisplay}
            </a>
          </li>
          <li className="flex items-start gap-3">
            <Clock size={20} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden />
            {site.hours.label}
          </li>
          <li className="flex items-start gap-3">
            <MapPin size={20} className="mt-0.5 shrink-0 text-brand-teal" aria-hidden />
            {a.defined ? (
              <address className="not-italic">
                {a.street}
                {a.district && ` - ${a.district}`}
                <br />
                {a.city}/{a.state} {a.postalCode && `- CEP ${a.postalCode}`}
              </address>
            ) : (
              <span>
                Atendimento remoto em todo o Brasil
                <span className="block text-sm text-slate-500">Endereço físico em breve</span>
              </span>
            )}
          </li>
        </FooterCol>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-sm text-slate-500 sm:flex-row">
          <p suppressHydrationWarning>
            © {year} {site.legalName}. Todos os direitos reservados.
          </p>
          <a href="/politica-de-privacidade" className="inline-flex items-center gap-1 transition hover:text-slate-300">
            Política de Privacidade
            <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">{title}</h2>
      <ul className="mt-5 space-y-3 text-[0.95rem]">{children}</ul>
    </div>
  )
}

function FooterSocial({
  href,
  label,
  children,
  external = true,
}: {
  href: string
  label: string
  children: React.ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      className="inline-flex size-11 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-brand-gradient hover:text-white hover:ring-transparent"
    >
      {children}
    </a>
  )
}

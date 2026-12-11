import markUrl from '../assets/logo-mark-sm.webp'

type Props = {
  /** "light" = texto claro (fundos escuros); "dark" = texto escuro (fundos claros) */
  tone?: 'light' | 'dark'
  href?: string
  className?: string
}

export function Logo({ tone = 'dark', href = '/#inicio', className = '' }: Props) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Alfabyte: ir para o início"
    >
      <img src={markUrl} alt="" width={44} height={34} className="h-8 w-auto sm:h-9" decoding="async" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.3rem] font-extrabold tracking-[0.04em]">
          <span className={`transition-colors ${tone === 'light' ? 'text-white' : 'text-navy-900'}`}>ALFA</span>
          <span className="text-gradient">BYTE</span>
        </span>
        <span
          className={`mt-1 text-[0.58rem] font-medium tracking-[0.22em] uppercase transition-colors ${
            tone === 'light' ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          Manutenção &amp; Sistemas
        </span>
      </span>
    </a>
  )
}

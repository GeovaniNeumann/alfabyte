import type { ReactNode } from 'react'

type Props = {
  id?: string
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  tone?: 'dark' | 'light'
}

export function SectionHeading({ id, eyebrow, title, subtitle, align = 'left', tone = 'dark' }: Props) {
  const center = align === 'center'
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p
        className={`inline-flex items-center gap-2 text-sm font-semibold tracking-[0.16em] uppercase ${
          tone === 'light' ? 'text-brand-teal' : 'text-brand-blue'
        }`}
      >
        <span className="h-0.5 w-6 rounded-full bg-brand-gradient" aria-hidden />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold ${tone === 'light' ? 'text-white' : 'text-ink'}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-[1.075rem] leading-relaxed ${tone === 'light' ? 'text-slate-300' : 'text-slate-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}

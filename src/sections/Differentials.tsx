import { differentials } from '../data/content'

/** Faixa de diferenciais logo abaixo do hero */
export function Differentials() {
  return (
    <section aria-label="Diferenciais da Alfabyte" className="relative z-10 -mt-10 lg:-mt-14">
      <div className="container-site">
        <ul className="grid gap-4 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-[0_24px_60px_-24px_rgb(7_18_38/0.25)] sm:grid-cols-2 sm:p-6 lg:grid-cols-4 lg:gap-2">
          {differentials.map((d) => (
            <li key={d.title} className="flex gap-4 rounded-2xl p-3 sm:p-4">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal/15 to-brand-blue/15 text-brand-blue">
                <d.icon size={24} aria-hidden />
              </span>
              <div>
                <h2 className="text-[1.05rem] font-bold">{d.title}</h2>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-600">{d.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

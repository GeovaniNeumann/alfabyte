import { ArrowRight, Check } from 'lucide-react'
import { services } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

export function Services() {
  return (
    <section id="servicos" aria-labelledby="servicos-titulo" className="relative bg-slate-50 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="container-site">
        <SectionHeading
          id="servicos-titulo"
          align="center"
          eyebrow="Nossos serviços"
          title={
            <>
              Tudo o que sua empresa precisa em <span className="text-gradient">tecnologia</span>
            </>
          }
          subtitle="Do suporte do dia a dia ao desenvolvimento do seu próximo sistema: um só parceiro para toda a TI da sua empresa."
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <li
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-20px_rgb(10_92_255/0.35)] sm:p-8"
            >
              {/* borda em degradê no hover */}
              <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
              <span className="inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-teal/15 to-brand-blue/15 text-brand-blue transition duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                <s.icon size={28} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className="mt-6 text-[1.3rem] font-bold">{s.title}</h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-slate-600">{s.description}</p>
              <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                {s.items.map((it) => (
                  <li key={it} className="flex items-center gap-2.5 text-[0.95rem] text-slate-700">
                    <Check size={18} className="shrink-0 text-brand-cyan" aria-hidden />
                    {it}
                  </li>
                ))}
              </ul>
              <a
                href="#contato"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.95rem] font-semibold text-brand-blue transition hover:gap-2.5"
                aria-label={`Solicitar orçamento de ${s.title}`}
              >
                Solicitar orçamento
                <ArrowRight size={18} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

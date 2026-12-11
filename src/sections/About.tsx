import { CircleCheck, Wrench, Network, CodeXml, ShieldCheck } from 'lucide-react'
import { steps } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'
import markUrl from '../assets/logo-mark.webp'

const areas = [
  { icon: Wrench, title: 'Suporte e manutenção' },
  { icon: Network, title: 'Redes e infraestrutura' },
  { icon: CodeXml, title: 'Sistemas e sites' },
  { icon: ShieldCheck, title: 'Segurança e backup' },
]

const commitments = [
  'Linguagem simples, sem "tecniquês"',
  'Tudo documentado e transparente',
  'Soluções que cabem no seu orçamento',
  'Foco em prevenção, não só em conserto',
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="container-site grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-8 sm:p-10">
            <div className="bg-grid absolute inset-0 opacity-60" />
            <div className="absolute -right-24 -bottom-24 size-72 rounded-full bg-brand-blue/30 blur-3xl" />
            <div className="absolute -top-24 -left-24 size-72 rounded-full bg-brand-teal/20 blur-3xl" />
            <img
              src={markUrl}
              alt="Símbolo da Alfabyte"
              width={400}
              height={312}
              loading="lazy"
              decoding="async"
              className="relative mx-auto w-3/4 max-w-xs py-6"
            />
            <div className="relative mt-4 grid grid-cols-2 gap-3">
              {areas.map((a) => (
                <div key={a.title} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur">
                  <a.icon size={22} className="text-brand-teal" aria-hidden />
                  <p className="mt-2 font-display text-[0.95rem] leading-snug font-semibold text-white">{a.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            id="sobre-titulo"
            eyebrow="Sobre a Alfabyte"
            title={
              <>
                Parceira de TI para quem <span className="text-gradient">não pode parar</span>
              </>
            }
          />
          <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
            <p>
              A <strong className="font-semibold text-ink">Alfabyte Manutenção &amp; Sistemas</strong> nasceu para
              simplificar a tecnologia das empresas. Unimos o suporte técnico do dia a dia com o desenvolvimento de
              sistemas e sites, para que sua empresa tenha um único parceiro cuidando de toda a TI.
            </p>
            <p>
              Acreditamos que tecnologia boa é a que funciona sem dar dor de cabeça. Por isso atuamos de forma preventiva,
              explicamos cada etapa com clareza e criamos soluções do tamanho da sua necessidade.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {commitments.map((c) => (
              <li key={c} className="flex items-start gap-2.5 text-[1rem] text-slate-700">
                <CircleCheck size={22} className="mt-0.5 shrink-0 text-brand-cyan" aria-hidden />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Como trabalhamos */}
      <div className="container-site mt-20 lg:mt-28">
        <h3 className="text-center text-[clamp(1.5rem,2.6vw,2rem)] font-bold">Como trabalhamos</h3>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:border-brand-cyan/40 hover:bg-white hover:shadow-lg hover:shadow-slate-200/70"
            >
              <span className="font-display text-gradient text-4xl font-extrabold" aria-hidden>
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-3 font-display text-lg font-bold text-ink">{s.title}</p>
              <p className="mt-2 text-[0.98rem] leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

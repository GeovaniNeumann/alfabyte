import { ChevronDown, MessageCircle } from 'lucide-react'
import { faqs } from '../data/content'
import { SectionHeading } from '../components/SectionHeading'

/** FAQ com <details>/<summary>: acessível, funciona sem JavaScript e todo o texto fica no HTML (bom para SEO). */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-titulo" className="bg-white py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-titulo"
            eyebrow="Perguntas frequentes"
            title={
              <>
                Ficou com alguma <span className="text-gradient">dúvida?</span>
              </>
            }
            subtitle="Reunimos as perguntas mais comuns sobre nossos serviços. Não encontrou a sua? Fale com a gente."
          />
          <a
            href="#contato"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-base font-semibold text-ink transition hover:border-brand-blue hover:text-brand-blue"
          >
            <MessageCircle size={20} aria-hidden />
            Enviar minha pergunta
          </a>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="group rounded-2xl border border-slate-200 bg-slate-50/60 transition open:border-brand-cyan/40 open:bg-white open:shadow-lg open:shadow-slate-200/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <h3 className="text-[1.08rem] font-semibold">{f.q}</h3>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-brand-blue ring-1 ring-slate-200 transition group-open:rotate-180 group-open:bg-brand-gradient group-open:text-white group-open:ring-transparent">
                  <ChevronDown size={20} aria-hidden />
                </span>
              </summary>
              <p className="px-5 pb-6 text-[1rem] leading-relaxed text-slate-600 sm:px-6">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

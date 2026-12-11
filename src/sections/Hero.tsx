import { ArrowRight, CircleCheck, Server, ShieldCheck, Headset, Wifi } from 'lucide-react'
import { WhatsAppIcon } from '../components/icons'
import { whatsappLink } from '../config/site'
import markUrl from '../assets/logo-mark.webp'

const highlights = ['Atendimento remoto e presencial', 'Resposta rápida aos chamados', 'Planos sob medida']

export function Hero() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-navy-900 pt-28 pb-24 text-white sm:pt-36 lg:pt-40 lg:pb-36">
      {/* Fundo */}
      <div className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="absolute -top-40 -left-32 -z-10 size-[32rem] rounded-full bg-brand-teal/20 blur-[120px]" />
      <div className="absolute top-20 -right-40 -z-10 size-[36rem] rounded-full bg-brand-blue/25 blur-[130px]" />

      <div className="container-site grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-200 backdrop-blur">
            <span className="animate-pulse-dot size-2 rounded-full bg-brand-teal" aria-hidden />
            Soluções de TI para empresas
          </p>

          <h1 className="mt-6 text-[clamp(2.15rem,5.2vw,3.75rem)] font-extrabold text-white">
            Tecnologia que mantém sua empresa <span className="text-gradient">funcionando e crescendo</span>
          </h1>

          <p className="mt-6 max-w-xl text-[1.1rem] leading-relaxed text-slate-300 md:text-[1.15rem]">
            Suporte técnico, manutenção, redes, segurança e desenvolvimento de sistemas e sites. Cuidamos da sua TI para você
            focar no que importa: o seu negócio.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contato"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-7 py-4 text-base font-semibold text-white shadow-xl shadow-brand-blue/30 transition hover:-translate-y-0.5 hover:shadow-brand-blue/50"
            >
              Solicitar orçamento grátis
              <ArrowRight size={20} className="transition group-hover:translate-x-1" aria-hidden />
            </a>
            <a
              href={whatsappLink('Olá! Vim pelo site da Alfabyte e gostaria de um atendimento.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              <WhatsAppIcon size={20} />
              Falar no WhatsApp
            </a>
          </div>

          <ul className="mt-9 flex flex-col gap-3 text-[0.98rem] text-slate-300 sm:flex-row sm:flex-wrap sm:gap-x-6">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <CircleCheck size={20} className="shrink-0 text-brand-teal" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* Ilustração: painel de status */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden>
          <img
            src={markUrl}
            alt=""
            width={400}
            height={312}
            fetchPriority="high"
            className="absolute -top-10 left-1/2 w-[85%] -translate-x-1/2 opacity-15 blur-[1px]"
          />
          <div className="animate-float relative rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Painel da sua TI</p>
                <p className="font-display text-xl font-bold">Tudo funcionando</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-sm font-medium text-emerald-300">
                <span className="animate-pulse-dot size-2 rounded-full bg-emerald-400" />
                Online
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <StatusRow icon={<Server size={20} />} label="Servidores" value="Monitorados" />
              <StatusRow icon={<ShieldCheck size={20} />} label="Backup" value="Concluído" />
              <StatusRow icon={<Wifi size={20} />} label="Rede e Wi-Fi" value="Estável" />
              <StatusRow icon={<Headset size={20} />} label="Chamados" value="Em dia" />
            </div>

            <div className="mt-6 rounded-2xl bg-navy-950/60 p-4">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Segurança do ambiente</span>
                <span className="font-semibold text-white">Protegido</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[92%] rounded-full bg-brand-gradient" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatusRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.04] px-4 py-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-gradient text-white">{icon}</span>
        <span className="font-medium text-slate-100">{label}</span>
      </div>
      <span className="flex items-center gap-1.5 text-sm text-emerald-300">
        <CircleCheck size={16} />
        {value}
      </span>
    </div>
  )
}

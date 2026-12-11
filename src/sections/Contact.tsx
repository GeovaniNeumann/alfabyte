import { useId, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Mail, Clock, MapPin, Send, CircleCheck, Lock, ChevronDown } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { WhatsAppIcon, InstagramIcon, FacebookIcon } from '../components/icons'
import { site, whatsappLink } from '../config/site'
import {
  contactSchema,
  buildWhatsAppMessage,
  formatPhone,
  serviceOptions,
  priorityOptions,
  LIMITS,
  type ContactField,
} from '../lib/contact'

type Errors = Partial<Record<ContactField, string>>

const COOLDOWN_MS = 10_000

export function Contact() {
  const uid = useId()
  const formRef = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [phone, setPhone] = useState('')
  const [msgLen, setMsgLen] = useState(0)
  const [sent, setSent] = useState(false)
  const [busy, setBusy] = useState(false)
  const lastSubmit = useRef(0)
  const mountedAt = useRef(Date.now())

  const fid = (f: string) => `${uid}-${f}`

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)

    // Anti-bot: campo invisível preenchido ou envio rápido demais = descarta em silêncio
    if (String(fd.get('website') ?? '') !== '' || Date.now() - mountedAt.current < 2500) return
    if (Date.now() - lastSubmit.current < COOLDOWN_MS) return

    const result = contactSchema.safeParse({
      name: String(fd.get('name') ?? ''),
      company: String(fd.get('company') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      email: String(fd.get('email') ?? ''),
      service: String(fd.get('service') ?? ''),
      priority: String(fd.get('priority') ?? 'Normal'),
      message: String(fd.get('message') ?? ''),
      consent: fd.get('consent') === 'on',
    })

    if (!result.success) {
      const next: Errors = {}
      for (const issue of result.error.issues) {
        const key = issue.path[0] as ContactField
        if (key && !next[key]) next[key] = issue.message
      }
      setErrors(next)
      const first = Object.keys(next)[0]
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }

    setErrors({})
    setBusy(true)
    lastSubmit.current = Date.now()

    const url = whatsappLink(buildWhatsAppMessage(result.data))
    // Obs.: passar 'noopener' faz window.open retornar null; por isso zeramos o opener manualmente
    const win = window.open(url, '_blank')
    if (win) win.opener = null
    else window.location.href = url // navegadores que bloqueiam nova aba

    setSent(true)
    formRef.current?.reset()
    setPhone('')
    setMsgLen(0)
    window.setTimeout(() => setBusy(false), COOLDOWN_MS)
  }

  const clearError = (f: ContactField) => errors[f] && setErrors((p) => ({ ...p, [f]: undefined }))

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
      <div className="absolute -top-40 right-0 size-[30rem] rounded-full bg-brand-blue/20 blur-[120px]" />
      <div className="absolute bottom-0 -left-40 size-[26rem] rounded-full bg-brand-teal/15 blur-[120px]" />

      <div className="container-site relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Informações */}
        <div>
          <SectionHeading
            id="contato-titulo"
            tone="light"
            eyebrow="Contato"
            title={
              <>
                Vamos conversar sobre a <span className="text-gradient">TI da sua empresa?</span>
              </>
            }
            subtitle="Preencha o formulário e sua mensagem chega pronta no nosso WhatsApp. Respondemos o mais rápido possível com um orçamento sem compromisso."
          />

          <ul className="mt-10 space-y-4">
            <InfoItem icon={<Mail size={22} aria-hidden />} label="E-mail">
              <a href={`mailto:${site.email}`} className="break-all transition hover:text-brand-teal">
                {site.email}
              </a>
            </InfoItem>
            <InfoItem icon={<WhatsAppIcon size={22} />} label="WhatsApp">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition hover:text-brand-teal">
                {site.whatsappDisplay}
              </a>
            </InfoItem>
            <InfoItem icon={<Clock size={22} aria-hidden />} label="Horário">
              {site.hours.label}
            </InfoItem>
            <InfoItem icon={<MapPin size={22} aria-hidden />} label="Localização">
              {site.address.defined ? `${site.address.city}/${site.address.state}` : 'Atendimento remoto · Endereço em breve'}
            </InfoItem>
          </ul>

          <div className="mt-8 flex items-center gap-3">
            <span className="text-sm text-slate-400">Siga a Alfabyte:</span>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Alfabyte"
              className="inline-flex size-11 items-center justify-center rounded-full bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:bg-brand-gradient hover:text-white"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Alfabyte"
              className="inline-flex size-11 items-center justify-center rounded-full bg-white/5 text-slate-200 ring-1 ring-white/10 transition hover:bg-brand-gradient hover:text-white"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        {/* Formulário */}
        <div className="rounded-[2rem] bg-white p-6 shadow-2xl shadow-black/30 sm:p-9">
          {sent && (
            <div role="status" className="mb-6 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800">
              <CircleCheck size={22} className="mt-0.5 shrink-0" aria-hidden />
              <p className="text-[0.98rem]">
                <strong className="font-semibold">Tudo certo!</strong> Abrimos o WhatsApp com sua mensagem pronta. É só tocar em
                enviar. Se a janela não abriu, verifique o bloqueador de pop-ups.
              </p>
            </div>
          )}

          <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby={`${fid('req')}`}>
            <p id={fid('req')} className="mb-6 text-sm text-slate-500">
              Campos com <span className="text-red-600">*</span> são obrigatórios.
            </p>

            {/* Honeypot: invisível para pessoas, bots costumam preencher */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden>
              <label htmlFor={fid('website')}>Não preencha este campo</label>
              <input id={fid('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field id={fid('name')} label="Nome completo" required error={errors.name}>
                <input
                  id={fid('name')}
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name}
                  placeholder="Seu nome"
                  onInput={() => clearError('name')}
                  {...aria(fid('name'), errors.name)}
                  className={inputCls(errors.name)}
                />
              </Field>

              <Field id={fid('company')} label="Empresa" error={errors.company}>
                <input
                  id={fid('company')}
                  name="company"
                  type="text"
                  autoComplete="organization"
                  maxLength={LIMITS.company}
                  placeholder="Nome da empresa"
                  onInput={() => clearError('company')}
                  {...aria(fid('company'), errors.company)}
                  className={inputCls(errors.company)}
                />
              </Field>

              <Field id={fid('phone')} label="Telefone / WhatsApp" required error={errors.phone}>
                <input
                  id={fid('phone')}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(00) 00000-0000"
                  value={phone}
                  onChange={(e) => {
                    setPhone(formatPhone(e.target.value))
                    clearError('phone')
                  }}
                  {...aria(fid('phone'), errors.phone)}
                  className={inputCls(errors.phone)}
                />
              </Field>

              <Field id={fid('email')} label="E-mail" error={errors.email}>
                <input
                  id={fid('email')}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  maxLength={LIMITS.email}
                  placeholder="voce@empresa.com.br"
                  onInput={() => clearError('email')}
                  {...aria(fid('email'), errors.email)}
                  className={inputCls(errors.email)}
                />
              </Field>

              <Field id={fid('service')} label="Serviço de interesse" required error={errors.service} className="sm:col-span-2">
                <div className="relative">
                  <select
                    id={fid('service')}
                    name="service"
                    defaultValue=""
                    onChange={() => clearError('service')}
                    {...aria(fid('service'), errors.service)}
                    className={`${inputCls(errors.service)} appearance-none pr-12`}
                  >
                    <option value="" disabled>
                      Selecione uma opção
                    </option>
                    {serviceOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-slate-400"
                    aria-hidden
                  />
                </div>
              </Field>

              <fieldset className="sm:col-span-2">
                <legend className="mb-2 text-[0.95rem] font-semibold text-ink">Prioridade do atendimento</legend>
                <div className="grid grid-cols-2 gap-3">
                  {priorityOptions.map((p, i) => (
                    <label
                      key={p}
                      className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-3 text-[0.98rem] font-medium text-slate-700 transition has-[:checked]:border-brand-blue has-[:checked]:bg-brand-blue/5 has-[:checked]:text-brand-blue has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand-cyan"
                    >
                      <input type="radio" name="priority" value={p} defaultChecked={i === 0} className="sr-only" />
                      {p === 'Urgente' ? 'Urgente (parou algo)' : 'Normal'}
                    </label>
                  ))}
                </div>
              </fieldset>

              <Field id={fid('message')} label="Como podemos ajudar?" required error={errors.message} className="sm:col-span-2">
                <textarea
                  id={fid('message')}
                  name="message"
                  rows={5}
                  maxLength={LIMITS.message}
                  placeholder="Descreva sua necessidade: quantos computadores, qual problema, que tipo de sistema ou site..."
                  onInput={(e) => {
                    setMsgLen(e.currentTarget.value.length)
                    clearError('message')
                  }}
                  {...aria(fid('message'), errors.message, fid('message-count'))}
                  className={`${inputCls(errors.message)} min-h-36 resize-y`}
                />
                <p id={fid('message-count')} className="mt-1.5 text-right text-sm text-slate-400" aria-live="polite">
                  {msgLen}/{LIMITS.message}
                </p>
              </Field>
            </div>

            <div className="mt-2">
              <label className="flex cursor-pointer items-start gap-3 text-[0.95rem] leading-relaxed text-slate-600">
                <input
                  type="checkbox"
                  name="consent"
                  onChange={() => clearError('consent')}
                  {...aria(fid('consent'), errors.consent)}
                  className="mt-1 size-5 shrink-0 cursor-pointer rounded accent-brand-blue"
                />
                <span>
                  Concordo em ser contatado(a) pela Alfabyte e com a{' '}
                  <a href="/politica-de-privacidade" className="font-medium text-brand-blue underline underline-offset-2">
                    Política de Privacidade
                  </a>
                  . <span className="text-red-600">*</span>
                </span>
              </label>
              {errors.consent && (
                <p id={`${fid('consent')}-error`} className="mt-1.5 text-sm font-medium text-red-600">
                  {errors.consent}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={busy}
              className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-brand-gradient px-7 py-4 text-[1.05rem] font-semibold text-white shadow-xl shadow-brand-blue/25 transition hover:-translate-y-0.5 hover:shadow-brand-blue/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Send size={20} aria-hidden />
              {busy ? 'Mensagem enviada' : 'Enviar pelo WhatsApp'}
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-sm text-slate-500">
              <Lock size={15} aria-hidden />
              Seus dados não são armazenados no site.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

function aria(id: string, error?: string, extra?: string) {
  const describedBy = [error ? `${id}-error` : null, extra].filter(Boolean).join(' ')
  return {
    'aria-invalid': error ? (true as const) : undefined,
    'aria-describedby': describedBy || undefined,
  }
}

function inputCls(error?: string) {
  return `w-full rounded-xl border bg-slate-50 px-4 py-3.5 text-base text-ink placeholder:text-slate-400 transition focus:bg-white focus:outline-none focus:ring-4 ${
    error
      ? 'border-red-400 focus:border-red-500 focus:ring-red-500/15'
      : 'border-slate-300 focus:border-brand-blue focus:ring-brand-blue/15'
  }`
}

function Field({
  id,
  label,
  required,
  error,
  className = '',
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-[0.95rem] font-semibold text-ink">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

function InfoItem({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur">
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">{icon}</span>
      <div className="min-w-0">
        <p className="text-sm text-slate-400">{label}</p>
        <p className="font-medium text-white">{children}</p>
      </div>
    </li>
  )
}

import { z } from 'zod'
import { services } from '../data/content'

export const serviceOptions = [...services.map((s) => s.title), 'Outro / ainda não sei'] as const
export const priorityOptions = ['Normal', 'Urgente'] as const

const LIMITS = { name: 80, company: 80, email: 120, message: 1000 } as const
export { LIMITS }

/**
 * Remove caracteres de controle e invisíveis (exceto quebra de linha),
 * normaliza espaços e limita quebras de linha seguidas.
 */
export function sanitize(input: string): string {
  return input
    .normalize('NFC')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F​-‏‪-‮⁠-⁯﻿]/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

const onlyDigits = (s: string) => s.replace(/\D/g, '')

/** Máscara de telefone BR: (11) 98765-4321 ou (11) 3456-7890 */
export function formatPhone(value: string): string {
  const d = onlyDigits(value).slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ''
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const text = (max: number) => z.string().transform(sanitize).pipe(z.string().max(max, { error: `Use no máximo ${max} caracteres.` }))

export const contactSchema = z.object({
  name: text(LIMITS.name).pipe(
    z
      .string()
      .min(2, { error: 'Informe seu nome.' })
      .regex(/^[\p{L}\p{M}' .-]+$/u, { error: 'Use apenas letras no nome.' }),
  ),
  company: text(LIMITS.company),
  phone: z
    .string()
    .transform(onlyDigits)
    .pipe(
      z
        .string()
        .regex(/^[1-9]{2}(9\d{8}|[2-8]\d{7})$/, { error: 'Informe um telefone válido com DDD.' }),
    ),
  email: text(LIMITS.email).pipe(z.union([z.literal(''), z.email({ error: 'Informe um e-mail válido.' })])),
  service: z.enum(serviceOptions, { error: 'Selecione o serviço de interesse.' }),
  priority: z.enum(priorityOptions),
  message: text(LIMITS.message).pipe(z.string().min(10, { error: 'Conte um pouco mais (mínimo de 10 caracteres).' })),
  consent: z.literal(true, { error: 'É necessário concordar para continuar.' }),
})

export type ContactData = z.output<typeof contactSchema>
export type ContactField = keyof ContactData

export function buildWhatsAppMessage(d: ContactData): string {
  const phone = formatPhone(d.phone)
  const lines = [
    '*Novo contato pelo site - Alfabyte*',
    '',
    `*Nome:* ${d.name}`,
    d.company ? `*Empresa:* ${d.company}` : null,
    `*Telefone/WhatsApp:* ${phone}`,
    d.email ? `*E-mail:* ${d.email}` : null,
    `*Serviço:* ${d.service}`,
    `*Prioridade:* ${d.priority}`,
    '',
    '*Mensagem:*',
    d.message,
  ]
  return lines.filter((l): l is string => l !== null).join('\n')
}

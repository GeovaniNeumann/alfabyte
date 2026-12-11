import type { ReactNode } from 'react'
import { site } from '../config/site'

const UPDATED = '10 de dezembro de 2026'

export function Privacy() {
  return (
    <main id="conteudo" className="bg-white pt-32 pb-20 lg:pt-40 lg:pb-28">
      <article className="container-site max-w-3xl">
        <p className="text-sm font-semibold tracking-[0.16em] text-brand-blue uppercase">LGPD</p>
        <h1 className="mt-3 text-[clamp(2rem,4vw,2.75rem)] font-extrabold">Política de Privacidade</h1>
        <p className="mt-3 text-slate-500">Última atualização: {UPDATED}</p>

        <div className="mt-10 space-y-10 text-[1.05rem] leading-relaxed">
          <Block title="1. Quem somos">
            <p>
              Este site pertence à <strong>{site.legalName}</strong> ("Alfabyte"), empresa de soluções em tecnologia da
              informação. Esta política explica como tratamos dados pessoais, conforme a Lei nº 13.709/2018 (Lei Geral de
              Proteção de Dados, LGPD).
            </p>
          </Block>

          <Block title="2. Quais dados coletamos">
            <p>
              Ao usar o formulário de contato, você informa nome, empresa (opcional), telefone, e-mail (opcional), serviço de
              interesse e a mensagem que escrever.
            </p>
            <p>
              <strong>Esses dados não são enviados nem armazenados em nossos servidores.</strong> O formulário apenas monta
              uma mensagem e abre o WhatsApp no seu dispositivo; o envio só acontece se você confirmar dentro do aplicativo.
            </p>
          </Block>

          <Block title="3. Para que usamos os dados">
            <ul className="list-disc space-y-2 pl-6">
              <li>Responder ao seu contato e enviar orçamentos;</li>
              <li>Prestar os serviços contratados;</li>
              <li>Cumprir obrigações legais e regulatórias.</li>
            </ul>
            <p>
              A base legal é o seu consentimento e, quando houver contratação, a execução de contrato e procedimentos
              preliminares (art. 7º, incisos I e V, da LGPD). Não vendemos nem alugamos seus dados.
            </p>
          </Block>

          <Block title="4. Compartilhamento">
            <p>
              As conversas pelo WhatsApp seguem também a política de privacidade da Meta (WhatsApp). Só compartilhamos dados
              com terceiros quando necessário para prestar o serviço solicitado ou por obrigação legal.
            </p>
          </Block>

          <Block title="5. Cookies">
            <p>
              Este site não utiliza cookies de rastreamento nem ferramentas de publicidade. Caso isso mude, esta política será
              atualizada e, quando exigido, pediremos seu consentimento.
            </p>
          </Block>

          <Block title="6. Segurança e retenção">
            <p>
              O site é servido exclusivamente via HTTPS e adota cabeçalhos de segurança modernos. Os dados recebidos pelo
              WhatsApp ou e-mail são mantidos apenas pelo tempo necessário para o atendimento e para cumprir obrigações
              legais.
            </p>
          </Block>

          <Block title="7. Seus direitos">
            <p>
              Você pode, a qualquer momento, solicitar confirmação de tratamento, acesso, correção, anonimização,
              portabilidade ou exclusão dos seus dados, além de revogar o consentimento (art. 18 da LGPD).
            </p>
          </Block>

          <Block title="8. Contato">
            <p>
              Para exercer seus direitos ou tirar dúvidas sobre esta política, escreva para{' '}
              <a href={`mailto:${site.email}`} className="font-medium text-brand-blue underline underline-offset-2">
                {site.email}
              </a>
              .
            </p>
          </Block>

          <p>
            <a href="/" className="font-semibold text-brand-blue">
              ← Voltar para o início
            </a>
          </p>
        </div>
      </article>
    </main>
  )
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-[1.4rem] font-bold">{title}</h2>
      {children}
    </section>
  )
}

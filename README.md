# Alfabyte · Site institucional

Site da **Alfabyte Manutenção & Sistemas** (alfabyte.com.br), feito com React 19, Vite, TypeScript e Tailwind CSS v4,
com pré-renderização estática (SSG) para SEO.

## Comandos

```bash
npm install
npm run dev       # desenvolvimento em http://localhost:5173
npm run build     # typecheck + build + pré-renderização (gera /dist)
npm run preview   # testa o build em http://localhost:4173 (já com a CSP de produção)
```

## Antes de publicar: o que trocar

Tudo fica em **`src/config/site.ts`**:

| Campo | O que fazer |
|---|---|
| `whatsapp` | Número real só com dígitos: `55` + DDD + número (ex.: `5511987654321`) |
| `whatsappDisplay` | O mesmo número formatado, ex.: `(11) 98765-4321` |
| `social.instagram` / `social.facebook` | Links reais dos perfis |
| `address` | Quando a localização for definida: preencha e mude `defined: true` (atualiza o rodapé, o contato e o SEO local) |
| `hours` | Horário de atendimento |

Textos de serviços e FAQ: `src/data/content.ts`. Title e description: `src/seo.ts`.

## Estrutura

```
src/
  config/site.ts        dados da empresa (fonte única)
  data/content.ts       serviços, diferenciais, etapas, FAQ
  seo.ts                meta tags, Open Graph e JSON-LD por página
  components/           Header (menu mobile lateral), Footer, Logo, WhatsAppFloat, ícones
  sections/             Hero, Differentials, About, Services, Faq, Contact
  pages/                Política de Privacidade e 404
  lib/contact.ts        validação (Zod), sanitização e montagem da mensagem do WhatsApp
  entry-client.tsx      hidratação no navegador
  entry-server.tsx      renderização no build
scripts/prerender.mjs   gera o HTML de cada rota e o sitemap.xml
```

## SEO

- **HTML pré-renderizado**: todo o conteúdo já vem no HTML (Google e prévias do WhatsApp/Facebook leem sem executar JS)
- Title, description, canonical, Open Graph e Twitter Card por página
- **JSON-LD**: `Organization` + `ProfessionalService` (com catálogo de serviços), `WebSite` e `FAQPage`
- `sitemap.xml` gerado no build, `robots.txt`, `site.webmanifest`, favicons
- HTML semântico: um `h1` por página, hierarquia de títulos, landmarks, link "pular para o conteúdo"
- Fontes self-hosted (Inter + Plus Jakarta Sans), imagens WebP, sem requisições a terceiros

**Depois de publicar:** cadastre o site no [Google Search Console](https://search.google.com/search-console), envie o
`sitemap.xml` e, quando tiver endereço, crie o **Perfil da Empresa no Google**.

## Segurança

- **Sem backend e sem banco de dados**: o formulário não envia dados para servidor, só abre o WhatsApp
- Validação com Zod, limite de caracteres, remoção de caracteres de controle/invisíveis, `encodeURIComponent`
- Anti-spam: honeypot, tempo mínimo de preenchimento e intervalo entre envios
- **CSP rígida** sem `unsafe-inline` (nenhum script ou estilo inline no HTML)
- HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, COOP/CORP
- Links externos com `rel="noopener noreferrer"`
- `/.well-known/security.txt`
- Consentimento LGPD no formulário + página de Política de Privacidade
- `npm audit`: 0 vulnerabilidades (o React Router foi evitado de propósito por ter CVEs sem correção)

Os cabeçalhos já estão configurados para **Vercel** (`vercel.json`) e **Netlify / Cloudflare Pages** (`public/_headers`
e `netlify.toml`), incluindo o redirecionamento de `www` para o domínio principal. Depois de publicar, confira a nota em
[securityheaders.com](https://securityheaders.com).

## Deploy na Vercel (recomendado)

1. Suba o projeto para um repositório no GitHub
2. Em vercel.com → *Add New Project* → importe o repositório (o build já está configurado)
3. Em *Settings → Domains*, adicione `alfabyte.com.br` e `www.alfabyte.com.br` e aponte o DNS no Registro.br conforme as instruções

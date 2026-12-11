/**
 * Configuração central do site.
 * Troque aqui os dados da empresa: todo o site (textos, links, SEO e JSON-LD)
 * é alimentado a partir deste arquivo.
 */
export const site = {
  name: 'Alfabyte',
  legalName: 'Alfabyte Manutenção & Sistemas',
  tagline: 'Manutenção & Sistemas',
  url: 'https://alfabyte.com.br',
  locale: 'pt_BR',

  email: 'contato@alfabyte.com.br',

  /**
   * TODO: número real do WhatsApp, só dígitos, com DDI 55 + DDD.
   * Ex.: 5511987654321
   */
  whatsapp: '5500000000000',
  /** Como o número aparece para o visitante. TODO: atualizar junto com o número acima. */
  whatsappDisplay: '(00) 00000-0000',

  /** TODO: confirmar os perfis quando forem criados. */
  social: {
    instagram: 'https://www.instagram.com/alfabyte',
    facebook: 'https://www.facebook.com/alfabyte',
  },

  /**
   * Localização ainda não definida.
   * Quando tiver o endereço, preencha os campos e mude `defined` para true:
   * o rodapé e os dados estruturados (SEO local) passam a usá-lo automaticamente.
   */
  address: {
    defined: false,
    street: '',
    district: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'BR',
  },

  /** Horário de atendimento (exibido no rodapé e no JSON-LD). */
  hours: {
    label: 'Segunda a sexta, 8h às 18h',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '18:00',
  },
} as const

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#faq', label: 'Dúvidas' },
  { href: '#contato', label: 'Contato' },
] as const

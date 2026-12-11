import {
  Headset,
  Laptop,
  Network,
  CodeXml,
  MonitorSmartphone,
  ShieldCheck,
  Zap,
  MapPin,
  Lock,
  Handshake,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  icon: LucideIcon
  title: string
  description: string
  items: string[]
}

export const services: Service[] = [
  {
    icon: Headset,
    title: 'Suporte técnico e Help Desk',
    description:
      'Atendimento remoto e presencial para sua equipe não parar. Resolvemos chamados com agilidade e registramos tudo.',
    items: ['Suporte remoto e presencial', 'Contratos mensais', 'Atendimento a usuários'],
  },
  {
    icon: Laptop,
    title: 'Manutenção de computadores',
    description:
      'Manutenção preventiva e corretiva de computadores, notebooks e impressoras para evitar falhas e prolongar a vida útil.',
    items: ['Formatação e otimização', 'Troca e upgrade de peças', 'Limpeza preventiva'],
  },
  {
    icon: Network,
    title: 'Redes e infraestrutura',
    description:
      'Projeto, instalação e organização de redes cabeadas e Wi-Fi, servidores e equipamentos para uma operação estável.',
    items: ['Cabeamento estruturado', 'Wi-Fi corporativo', 'Servidores e firewall'],
  },
  {
    icon: CodeXml,
    title: 'Desenvolvimento de sistemas',
    description:
      'Sistemas sob medida que automatizam processos e se adaptam à rotina do seu negócio, e não o contrário.',
    items: ['Sistemas web sob medida', 'Integrações e APIs', 'Automação de processos'],
  },
  {
    icon: MonitorSmartphone,
    title: 'Criação de sites',
    description:
      'Sites institucionais e landing pages rápidos, responsivos e otimizados para o Google, feitos para gerar clientes.',
    items: ['Sites e landing pages', 'SEO e performance', 'Hospedagem e domínio'],
  },
  {
    icon: ShieldCheck,
    title: 'Segurança e backup',
    description:
      'Proteção dos dados da sua empresa contra vírus, ataques e perdas, com rotinas de backup e adequação à LGPD.',
    items: ['Antivírus e firewall', 'Backup em nuvem', 'Boas práticas de LGPD'],
  },
]

export type Differential = { icon: LucideIcon; title: string; text: string }

export const differentials: Differential[] = [
  { icon: Zap, title: 'Atendimento ágil', text: 'Resposta rápida aos chamados para sua empresa voltar a operar.' },
  { icon: MapPin, title: 'Remoto e presencial', text: 'Resolvemos à distância sempre que possível e vamos até você quando precisa.' },
  { icon: Lock, title: 'Segurança em primeiro lugar', text: 'Boas práticas de proteção de dados em tudo o que fazemos.' },
  { icon: Handshake, title: 'Sob medida e transparente', text: 'Propostas claras, sem letras miúdas, ajustadas ao porte do seu negócio.' },
]

export const steps = [
  { title: 'Diagnóstico', text: 'Entendemos sua operação e identificamos o que precisa de atenção.' },
  { title: 'Proposta', text: 'Você recebe um plano claro, com escopo, prazos e valores.' },
  { title: 'Execução', text: 'Implementamos a solução com o mínimo de impacto na sua rotina.' },
  { title: 'Acompanhamento', text: 'Monitoramos e damos suporte contínuo para tudo seguir funcionando.' },
]

export const faqs = [
  {
    q: 'A Alfabyte atende empresas de qualquer porte?',
    a: 'Sim. Atendemos desde pequenos escritórios e comércios até empresas com vários setores. Montamos a proposta de acordo com o tamanho da sua estrutura e a sua necessidade.',
  },
  {
    q: 'Vocês fazem atendimento remoto e presencial?',
    a: 'Sim. Boa parte dos chamados é resolvida de forma remota, o que agiliza o atendimento. Quando é preciso mexer em equipamentos, rede ou infraestrutura, fazemos a visita presencial.',
  },
  {
    q: 'Como funciona o contrato de suporte mensal?',
    a: 'Você paga um valor fixo por mês e conta com suporte técnico, manutenção preventiva e acompanhamento do seu ambiente de TI. O escopo e a quantidade de atendimentos são definidos com você na proposta.',
  },
  {
    q: 'Também atendem chamados avulsos, sem contrato?',
    a: 'Sim. Você pode solicitar serviços pontuais, como manutenção de um equipamento, instalação de rede ou configuração de servidor, e paga apenas pelo serviço realizado.',
  },
  {
    q: 'Quanto custa desenvolver um sistema ou site?',
    a: 'O valor depende das funcionalidades, integrações e prazo. Depois de uma conversa para entender o projeto, enviamos um orçamento detalhado e sem compromisso.',
  },
  {
    q: 'Quanto tempo leva para criar um site?',
    a: 'Um site institucional ou landing page costuma ficar pronto em poucas semanas, dependendo do conteúdo e das revisões. Sistemas sob medida têm cronograma definido em etapas na proposta.',
  },
  {
    q: 'Vocês ajudam com segurança da informação e LGPD?',
    a: 'Sim. Implementamos antivírus, firewall, controle de acessos e rotinas de backup, além de orientar sua empresa nas boas práticas técnicas de proteção de dados exigidas pela LGPD.',
  },
  {
    q: 'Como solicito um orçamento?',
    a: 'Preencha o formulário de contato desta página ou fale direto pelo WhatsApp. Respondemos o mais rápido possível com os próximos passos.',
  },
]

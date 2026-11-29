export interface NavItem {
  label: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', path: '/' },
  { label: 'Sobre nós', path: '/sobre' },
  { label: 'Serviços', path: '/servicos' },
  { label: 'Metodologia', path: '/metodologia' },
  { label: 'Atuação', path: '/atuacao' },
  { label: 'Contato', path: '/contato' },
];

export const SERVICE_LINKS = [
  { label: 'Implantação de Sistemas', path: '/servicos#implantacao' },
  { label: 'Sustentação Tecnológica', path: '/servicos#sustentacao' },
  { label: 'Business Intelligence & Dados', path: '/servicos#bi' },
  { label: 'Migração e Saneamento', path: '/servicos#migracao' },
  { label: 'Integrações e Consultoria', path: '/servicos#consultoria' },
];

export const COMPANY_INFO = {
  name: 'Mega Brasil Associados',
  cnpj: '43.695.928/0001-40',
  logoSymbol: '/logocrua.png',
  logoWordmark: '/nomecru.png',
  brandSizing: {
    headerSymbol: 'h-12 sm:h-14 lg:h-16 w-auto object-contain',
    headerWordmark:
      'h-10 sm:h-12 lg:h-14 w-auto object-contain brightness-150 contrast-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]',
    footerSymbol: 'h-14 sm:h-16 lg:h-[72px] w-auto object-contain',
    footerWordmark:
      'h-10 sm:h-12 lg:h-[52px] w-auto max-w-[230px] sm:max-w-[280px] object-contain brightness-150 contrast-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]',
  },
  tagline:
    'Engenharia de sistemas, inteligência de dados e consultoria tecnológica para operações empresariais e jurídicas.',
  email: 'financeiro@megabrasilassociados.com.br',
  phone: '(83) 3190-0110',
  phoneHref: 'tel:+558331900110',
  whatsappNumber: '',
  address: 'Atendimento consultivo sob agendamento',
};

export const HOME_SERVICES = [
  {
    id: 'implantacao',
    code: '01',
    title: 'Implantação de Sistemas',
    category: 'Arquitetura & Operação',
    summary:
      'Parametrização estruturada, configuração de fluxos operacionais e entrada em produção assistida de plataformas corporativas e jurídicas.',
    accent: 'steel',
  },
  {
    id: 'sustentacao',
    code: '02',
    title: 'Sustentação Tecnológica',
    category: 'Continuidade & Governança',
    summary:
      'Acompanhamento técnico contínuo, evolução de regras de negócio, prevenção de gargalos e suporte especializado para ambientes críticos.',
    accent: 'emerald',
  },
  {
    id: 'bi',
    code: '03',
    title: 'Inteligência de Dados e BI',
    category: 'Analytics & Decisão',
    summary:
      'Modelagem analítica e painéis executivos para transformar registros operacionais dispersos em indicadores confiáveis de gestão.',
    accent: 'gold',
  },
  {
    id: 'migracao',
    code: '04',
    title: 'Migração e Saneamento de Dados',
    category: 'Integridade & Qualidade',
    summary:
      'Extração, higienização, padronização e validação de bases legadas com rastreabilidade antes, durante e após a virada de sistema.',
    accent: 'steel',
  },
  {
    id: 'consultoria',
    code: '05',
    title: 'Consultoria Tecnológica',
    category: 'Estratégia & Integração',
    summary:
      'Diagnóstico de maturidade digital, desenho de integrações entre plataformas e alinhamento entre infraestrutura tecnológica e objetivos do negócio.',
    accent: 'gold',
  },
];

export const HOME_METHODOLOGY = [
  {
    step: '01',
    title: 'Diagnóstico',
    description:
      'Mapeamento técnico da operação atual, identificação de gargalos estruturais, riscos de dados e dependências entre sistemas.',
  },
  {
    step: '02',
    title: 'Planejamento',
    description:
      'Definição de escopo, arquitetura da solução, cronograma de marcos e critérios objetivos de validação junto à liderança.',
  },
  {
    step: '03',
    title: 'Implementação',
    description:
      'Configuração, saneamento, integrações e desenvolvimento executados em ciclos controlados com rastreabilidade técnica.',
  },
  {
    step: '04',
    title: 'Validação',
    description:
      'Homologação assistida, testes de integridade das informações e conferência operacional antes da liberação definitiva.',
  },
  {
    step: '05',
    title: 'Acompanhamento',
    description:
      'Sustentação pós-entrega, ajustes finos de performance e evolução contínua alinhada ao crescimento da operação.',
  },
];

export const HOME_DIFFERENTIALS = [
  {
    title: 'Especialização Setorial',
    description:
      'Compreensão aprofundada das rotinas, prazos e exigências de governança de operações jurídicas e ambientes corporativos complexos.',
  },
  {
    title: 'Rigor Técnico e de Dados',
    description:
      'Tratamento estruturado de bases de dados e arquiteturas de sistema, priorizando consistência, rastreabilidade e segurança operacional.',
  },
  {
    title: 'Atendimento Consultivo',
    description:
      'Atuação próxima aos gestores e equipes técnicas, traduzindo demandas de negócio em especificações executáveis sem ruído.',
  },
  {
    title: 'Soluções Sob Medida',
    description:
      'Cada ambiente possui regras próprias. Desenhamos configurações, fluxos e painéis aderentes à realidade real de cada organização.',
  },
  {
    title: 'Foco em Eficiência Operacional',
    description:
      'Eliminação de retrabalho manual, consolidação de fontes de informação e ganho real de visibilidade para tomada de decisão.',
  },
];
export interface SpecializationBlock {
  id: string;
  number: string;
  title: string;
  description: string;
  fronts: string[];
  practicalExample: string;
}

export interface ContextItem {
  number: string;
  title: string;
  description: string;
  example: string;
}

export interface ChallengeItem {
  number: string;
  title: string;
  description: string;
}

export interface MultidisciplinaryDimension {
  id: 'tecnologia' | 'processos' | 'informacao' | 'pessoas';
  label: string;
  shortSubtitle: string;
  summary: string;
  contextDetail: string;
}

export interface PracticeFormat {
  number: string;
  title: string;
  description: string;
  example: string;
}

export interface RelationshipPrinciple {
  number: string;
  title: string;
  description: string;
}

export const SPECIALIZATION_BLOCKS: SpecializationBlock[] = [
  {
    id: 'consultoria-tecnologia',
    number: '01',
    title: 'Consultoria em Tecnologia',
    description:
      'Atuação voltada à compreensão de necessidades tecnológicas, avaliação de cenários e orientação na escolha de caminhos adequados para cada organização.',
    fronts: [
      'Análise de necessidades',
      'Avaliação de processos e sistemas',
      'Orientação técnica',
      'Planejamento de soluções',
      'Apoio à tomada de decisões',
    ],
    practicalExample:
      'Exemplo: levantar como a equipe usa os sistemas atuais antes de contratar ou alterar ferramentas, evitando gastos desalinhados.',
  },
  {
    id: 'sistemas-gestao-juridicas',
    number: '02',
    title: 'Sistemas de Gestão e Soluções Jurídicas',
    description:
      'Atuação relacionada à implementação, configuração e utilização de sistemas voltados à gestão de atividades e processos jurídicos, conforme as soluções efetivamente trabalhadas pela empresa.',
    fronts: [
      'Implantação de sistemas especializados',
      'Configuração de funcionalidades',
      'Adequação às necessidades operacionais',
      'Orientação aos usuários',
      'Acompanhamento da utilização',
    ],
    practicalExample:
      'Exemplo: estruturar campos obrigatórios, fluxos de acompanhamento e perfis de acesso para que o registro diário siga o mesmo padrão.',
  },
  {
    id: 'gestao-otimizacao-processos',
    number: '03',
    title: 'Gestão e Otimização de Processos',
    description:
      'Atuação direcionada à análise e organização de processos, buscando identificar oportunidades de melhoria e contribuir para operações mais estruturadas.',
    fronts: [
      'Mapeamento de processos',
      'Identificação de dificuldades operacionais',
      'Organização de fluxos de trabalho',
      'Análise de procedimentos',
      'Propostas de melhoria',
    ],
    practicalExample:
      'Exemplo: desenhar a sequência de etapas entre áreas para eliminar controles paralelos repetidos e gargalos de passagem.',
  },
  {
    id: 'dados-business-intelligence',
    number: '04',
    title: 'Dados e Business Intelligence',
    description:
      'Atuação voltada à organização, análise e apresentação de informações que podem apoiar o acompanhamento das operações e a tomada de decisões.',
    fronts: [
      'Estruturação de informações',
      'Organização de indicadores',
      'Desenvolvimento de relatórios',
      'Dashboards gerenciais',
      'Análise de dados',
    ],
    practicalExample:
      'Exemplo: consolidar registros operacionais em painéis visuais claros para acompanhar volume, prazos e andamento sem montar planilhas manuais.',
  },
  {
    id: 'migracao-integracao-dados',
    number: '05',
    title: 'Migração e Integração de Dados',
    description:
      'Atuação relacionada à transferência, organização e integração de informações entre sistemas, considerando a consistência dos dados e as necessidades do projeto.',
    fronts: [
      'Levantamento de dados',
      'Preparação de informações',
      'Migração entre sistemas',
      'Conferência de consistência',
      'Organização de bases de dados',
    ],
    practicalExample:
      'Exemplo: revisar duplicidades, padronizar formatos e conferir a integridade dos registros antes de transferir dados para um novo ambiente.',
  },
  {
    id: 'suporte-sustentacao-sistemas',
    number: '06',
    title: 'Suporte e Sustentação de Sistemas',
    description:
      'Atuação voltada ao suporte técnico e acompanhamento de sistemas, buscando contribuir para a continuidade das operações e orientar os usuários diante de suas necessidades.',
    fronts: [
      'Atendimento técnico',
      'Orientação aos usuários',
      'Análise de ocorrências',
      'Acompanhamento de sistemas',
      'Apoio operacional',
    ],
    practicalExample:
      'Exemplo: apoiar equipes no uso cotidiano das ferramentas, investigar ocorrências relatadas e orientar ajustes operacionais.',
  },
];

export const CONTEXT_ITEMS: ContextItem[] = [
  {
    number: '01',
    title: 'Operações jurídicas',
    description:
      'Necessidades relacionadas à organização de processos, sistemas jurídicos, informações e rotinas operacionais.',
    example: 'Exemplo: padronização de cadastros, acompanhamento de rotinas e organização documental.',
  },
  {
    number: '02',
    title: 'Gestão empresarial',
    description:
      'Demandas relacionadas à organização de processos, acompanhamento de atividades e utilização de soluções tecnológicas.',
    example: 'Exemplo: alinhamento entre setores e visibilidade sobre o andamento das operações.',
  },
  {
    number: '03',
    title: 'Gestão da informação',
    description:
      'Necessidades relacionadas à organização, estruturação, análise e utilização estratégica de dados.',
    example: 'Exemplo: bases consistentes, relatórios organizados e leitura clara de indicadores.',
  },
  {
    number: '04',
    title: 'Transformação tecnológica',
    description:
      'Desafios relacionados à adoção, implantação e utilização de sistemas e ferramentas digitais.',
    example: 'Exemplo: transição de rotinas manuais ou legadas para ambientes estruturados.',
  },
];

export const CHALLENGE_ITEMS: ChallengeItem[] = [
  {
    number: '01',
    title: 'Processos operacionais pouco estruturados',
    description: 'Rotinas sem padronização clara que dificultam o andamento previsível das atividades.',
  },
  {
    number: '02',
    title: 'Dificuldades na utilização de sistemas',
    description: 'Equipes que enfrentam entraves ou dúvidas no uso cotidiano das ferramentas disponíveis.',
  },
  {
    number: '03',
    title: 'Necessidade de implantação de novas soluções',
    description: 'Organizações que precisam estruturar ou adequar plataformas à sua operação.',
  },
  {
    number: '04',
    title: 'Informações dispersas ou desorganizadas',
    description: 'Dados espalhados em arquivos isolados ou bases com baixa consistência.',
  },
  {
    number: '05',
    title: 'Dificuldade de acompanhar indicadores',
    description: 'Falta de clareza na leitura de informações para apoiar o acompanhamento gerencial.',
  },
  {
    number: '06',
    title: 'Necessidade de suporte e orientação técnica',
    description: 'Demandas contínuas de apoio para manter o ambiente estável e bem orientado.',
  },
  {
    number: '07',
    title: 'Oportunidades de aprimoramento de processos',
    description: 'Pontos da operação que podem ganhar organização e coerência com o passar do tempo.',
  },
];

export const MULTIDISCIPLINARY_DIMENSIONS: MultidisciplinaryDimension[] = [
  {
    id: 'tecnologia',
    label: 'Tecnologia',
    shortSubtitle: 'Sistemas, ferramentas e soluções digitais.',
    summary: 'Infraestrutura, parametrização de plataformas e recursos digitais a serviço da operação.',
    contextDetail:
      'Avaliamos como os sistemas e ferramentas apoiam a rotina sem criar complexidade desnecessária, garantindo aderência às necessidades do negócio.',
  },
  {
    id: 'processos',
    label: 'Processos',
    shortSubtitle: 'Organização, fluxos de trabalho e operações.',
    summary: 'Sequência lógica de atividades, responsabilidades e rotinas operacionais.',
    contextDetail:
      'Olhar para os processos evita configurar sistemas sobre fluxos confusos, permitindo organizar etapas e reduzir gargalos no dia a dia.',
  },
  {
    id: 'informacao',
    label: 'Informação',
    shortSubtitle: 'Dados, relatórios e indicadores.',
    summary: 'Estruturação, consistência cadastral e apresentação clara de informações.',
    contextDetail:
      'Quando os dados estão organizados e coerentes, relatórios e indicadores passam a oferecer leitura mais confiável para apoiar decisões.',
  },
  {
    id: 'pessoas',
    label: 'Pessoas',
    shortSubtitle: 'Usuários, equipes e relacionamento com o cliente.',
    summary: 'Quem opera as rotinas, lidera áreas e participa da construção das soluções.',
    contextDetail:
      'Nenhuma solução se sustenta sem compreensão e participação das pessoas que utilizam os sistemas e conduzem a operação.',
  },
];

export const PRACTICE_FORMATS: PracticeFormat[] = [
  {
    number: '01',
    title: 'Implantação e configuração de soluções',
    description:
      'Estruturação e adaptação de ambientes e ferramentas de acordo com as necessidades e fluxos da organização.',
    example: 'Exemplo: organizar regras, cadastros e fluxos para que o sistema reflita a operação real.',
  },
  {
    number: '02',
    title: 'Consultoria e orientação técnica',
    description:
      'Análise de cenários, esclarecimento de alternativas e direcionamento objetivo para decisões tecnológicas.',
    example: 'Exemplo: diagnosticar pontos críticos e apoiar a escolha de caminhos técnicos coerentes.',
  },
  {
    number: '03',
    title: 'Suporte e acompanhamento especializado',
    description:
      'Acompanhamento contínuo, orientação aos usuários e apoio técnico para sustentar a rotina operacional.',
    example: 'Exemplo: esclarecer dúvidas recorrentes e acompanhar a estabilidade da operação após a entrada em uso.',
  },
];

export const RELATIONSHIP_PRINCIPLES: RelationshipPrinciple[] = [
  {
    number: '01',
    title: 'Escuta e compreensão',
    description: 'Entender as necessidades antes de propor caminhos.',
  },
  {
    number: '02',
    title: 'Colaboração',
    description: 'Trabalhar de forma alinhada às necessidades e aos objetivos do cliente.',
  },
  {
    number: '03',
    title: 'Responsabilidade técnica',
    description: 'Conduzir as atividades com atenção, organização e compromisso.',
  },
];
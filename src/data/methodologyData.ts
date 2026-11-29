export interface PhilosophyPillar {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export interface MethodologyStep {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  description: string;
  activities: string[];
  expectedResult: string;
  imageUrl: string;
  imageAlt: string;
}

export interface ClientRelationshipPillar {
  title: string;
  description: string;
}

export interface AdaptationHighlight {
  title: string;
  description: string;
}

export interface QualityConcept {
  number: string;
  title: string;
  description: string;
}

export const METHODOLOGY_HERO_IMAGE = {
  url: 'https://solarprime.com.br/wp-content/uploads/2019/03/279321-gestao-de-negocios-tudo-o-que-voce-precisa-saber-sobre-o-assunto.jpg',
  alt: 'Profissionais reunidos em sala de planejamento analisando estratégia e projeto em ambiente corporativo',
};

export const CLIENT_RELATIONSHIP_IMAGE = {
  url: 'https://e-volve.one/upload/blog/aavLFhy1dM90CWU3AMSGM8H7No2kwwwH0enk3FNL.jpeg',
  alt: 'Reunião colaborativa entre consultores e representantes de empresa cliente em ambiente corporativo',
};

export const ADAPTATION_SPLIT_IMAGE = {
  url: 'https://esales.com.br/wp-content/uploads/2022/05/post_thumbnail-b7e368990980d2d94d591fc3c7e57755-1024x683.jpeg',
  alt: 'Equipe analisando planejamento estruturado de projeto com notebook e documentos em mesa corporativa',
};

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    number: '01',
    title: 'Compreensão',
    summary: 'Entender a realidade, os processos e as necessidades de cada cliente.',
    detail:
      'Ouvimos quem opera o dia a dia e quem toma decisões estratégicas para mapear o cenário real antes de definir qualquer encaminhamento.',
  },
  {
    number: '02',
    title: 'Planejamento',
    summary: 'Estruturar uma abordagem adequada, considerando objetivos, recursos e prioridades.',
    detail:
      'Organizamos frentes, etapas e alinhamentos com clareza para que cada ação tenha propósito definido e aderência ao contexto da organização.',
  },
  {
    number: '03',
    title: 'Evolução',
    summary: 'Acompanhar o desenvolvimento das soluções e identificar oportunidades de aprimoramento.',
    detail:
      'Observamos o funcionamento na prática, apoiamos ajustes evolutivos e contribuímos para a maturidade contínua da operação.',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    id: 'diagnostico-entendimento',
    number: '01',
    shortLabel: 'Diagnóstico',
    title: 'Primeiro, entendemos a realidade do cliente.',
    description:
      'Nenhuma solução deve começar sem uma compreensão adequada do cenário. Nesta etapa, buscamos conhecer a estrutura, os processos, as necessidades e os desafios apresentados pelo cliente.',
    activities: [
      'Conversa inicial com o cliente',
      'Levantamento de necessidades',
      'Compreensão dos processos existentes',
      'Identificação de dificuldades e oportunidades',
      'Organização das informações coletadas',
    ],
    expectedResult:
      'Uma compreensão mais clara do cenário e das necessidades que precisam ser atendidas.',
    imageUrl:
      'https://e-volve.one/upload/blog/aavLFhy1dM90CWU3AMSGM8H7No2kwwwH0enk3FNL.jpeg',
    imageAlt:
      'Consultores em reunião profissional analisando documentos com notebooks em sala corporativa moderna',
  },
  {
    id: 'analise-planejamento',
    number: '02',
    shortLabel: 'Planejamento',
    title: 'Transformamos informações em direcionamento.',
    description:
      'Com as necessidades identificadas, avaliamos os caminhos possíveis e estruturamos um planejamento coerente com os objetivos do projeto.',
    activities: [
      'Análise das informações levantadas',
      'Avaliação das alternativas disponíveis',
      'Definição de prioridades',
      'Estruturação das atividades',
      'Alinhamento das expectativas com o cliente',
    ],
    expectedResult:
      'Um direcionamento organizado para a execução do projeto.',
    imageUrl:
      'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjTpUkgv_9kMeRgpfR-DwgVIqMpmIFSplJCk6pxGyZlHbcLrVt5N8GXN4&s=10',
    imageAlt:
      'Profissional analisando gráficos, diagramas de estruturação e informações em tela ampla',
  },
  {
    id: 'desenvolvimento-implementacao',
    number: '03',
    shortLabel: 'Implementação',
    title: 'É hora de transformar o planejamento em prática.',
    description:
      'Após o alinhamento das necessidades e do planejamento, iniciamos a execução das atividades necessárias para desenvolver ou implementar a solução definida.',
    activities: [
      'Configuração e implantação de sistemas, quando aplicável',
      'Organização de processos',
      'Execução das atividades técnicas',
      'Integração de soluções, quando necessária',
      'Verificação das etapas executadas',
    ],
    expectedResult:
      'A solução desenvolvida ou implementada conforme o escopo acordado.',
    imageUrl:
      'https://img.magnific.com/fotos-premium/equipa-de-trabalho_1120604-7283.jpg?semt=ais_hybrid&w=740&q=80',
    imageAlt:
      'Especialistas trabalhando em estações de trabalho modernas executando atividades técnicas e configurações',
  },
  {
    id: 'validacao-orientacao',
    number: '04',
    shortLabel: 'Validação',
    title: 'Cada detalhe precisa fazer sentido na prática.',
    description:
      'Depois da execução, é importante verificar se a solução está adequada às necessidades identificadas. Nesta etapa, buscamos validar o funcionamento e orientar os envolvidos sobre sua utilização.',
    activities: [
      'Verificação dos resultados da implementação',
      'Identificação de possíveis ajustes',
      'Testes e validações aplicáveis',
      'Orientação dos usuários',
      'Alinhamento com o cliente',
    ],
    expectedResult:
      'Uma solução validada dentro dos critérios definidos para o projeto.',
    imageUrl:
      'https://www.elhombre.com.br/wp-content/uploads/2024/01/How-Interchange-Fee-Affects-Merchants-and-Their-Business.jpeg',
    imageAlt:
      'Profissional apresentando solução em tela para integrantes da equipe em reunião de validação',
  },
  {
    id: 'acompanhamento-evolucao',
    number: '05',
    shortLabel: 'Acompanhamento',
    title: 'O trabalho não termina na entrega.',
    description:
      'Quando aplicável ao serviço contratado, o acompanhamento permite observar o funcionamento da solução, orientar o cliente e identificar oportunidades de melhoria ao longo do tempo.',
    activities: [
      'Suporte e orientação',
      'Acompanhamento operacional',
      'Análise de possíveis melhorias',
      'Identificação de necessidades adicionais',
      'Evolução das soluções implementadas',
    ],
    expectedResult:
      'Continuidade no relacionamento e oportunidades de aprimoramento das soluções.',
    imageUrl:
      'https://etalent.com.br/wp-content/uploads/2019/03/265654-funcionario-empreendedor-o-que-e-e-como-desenvolvelo-nas-empresas.jpg',
    imageAlt:
      'Equipe técnica trabalhando em conjunto acompanhando indicadores e discutindo melhorias em ambiente corporativo',
  },
];

export const CLIENT_RELATIONSHIP_PILLARS: ClientRelationshipPillar[] = [
  {
    title: 'Comunicação clara',
    description:
      'Manter uma comunicação objetiva e compreensível durante o desenvolvimento do trabalho.',
  },
  {
    title: 'Alinhamento de expectativas',
    description:
      'Definir objetivos, responsabilidades e limites do projeto.',
  },
  {
    title: 'Transparência',
    description:
      'Apresentar informações relevantes sobre o andamento das atividades.',
  },
  {
    title: 'Colaboração',
    description:
      'Considerar as necessidades e contribuições do cliente durante o processo.',
  },
];

export const ADAPTATION_HIGHLIGHTS: AdaptationHighlight[] = [
  {
    title: 'Análise das particularidades de cada projeto',
    description: 'Leitura atenta do cenário, da estrutura e das demandas específicas de cada organização.',
  },
  {
    title: 'Adequação das atividades às necessidades identificadas',
    description: 'Ajuste do foco técnico para que cada etapa responda ao que realmente importa no contexto.',
  },
  {
    title: 'Definição de prioridades',
    description: 'Ordenação coerente das frentes conforme urgência operacional e impacto prático.',
  },
  {
    title: 'Alinhamento durante a execução',
    description: 'Revisão contínua de encaminhamentos junto ao cliente para manter clareza na condução.',
  },
  {
    title: 'Atenção aos objetivos acordados',
    description: 'Foco constante naquilo que foi definido em conjunto para o projeto.',
  },
];

export const QUALITY_CONCEPTS: QualityConcept[] = [
  {
    number: '01',
    title: 'Organização e responsabilidade',
    description:
      'Condução estruturada de cada atividade, com cuidado técnico e postura responsável em todas as fases.',
  },
  {
    number: '02',
    title: 'Atenção aos detalhes',
    description:
      'Verificação minuciosa de configurações, informações e encaminhamentos antes de avançar.',
  },
  {
    number: '03',
    title: 'Compromisso com o escopo acordado',
    description:
      'Respeito aos objetivos, alinhamentos e necessidades estabelecidos junto ao cliente.',
  },
];
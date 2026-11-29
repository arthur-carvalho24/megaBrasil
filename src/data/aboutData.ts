export interface QuemSomosBlock {
  id: string;
  question: string;
  title: string;
  answer: string;
}

export interface HistoryStage {
  phase: string;
  period?: string;
  title: string;
  context: string;
  evolution: string;
  milestoneNote?: string;
}

export interface PhilosophyPrinciple {
  number: string;
  title: string;
  summary: string;
  detail: string;
  practicalImpact: string;
}

export interface WorkStage {
  step: string;
  name: string;
  description: string;
  deliverable: string;
}

export interface SpecializationArea {
  id: string;
  code: string;
  title: string;
  roleInEcosystem: string;
  description: string;
  serviceAnchor: string;
}

export interface EngagementMode {
  title: string;
  mode: 'Remoto' | 'Presencial' | 'Híbrido / Em Campo';
  description: string;
}

export const QUEM_SOMOS_ITEMS: QuemSomosBlock[] = [
  {
    id: 'identidade',
    question: 'Quem somos e em qual segmento atuamos',
    title: 'Consultoria especializada em sistemas, processos e inteligência de dados',
    answer:
      'A Mega Brasil Associados é uma organização dedicada à arquitetura de ambientes tecnológicos, gestão de sistemas corporativos e estruturação de bases de dados. Atuamos no encontro entre tecnologia empresarial, governança informacional e soluções voltadas a operações jurídicas e administrativas.',
  },
  {
    id: 'atuacao',
    question: 'O que fazemos e quem atendemos',
    title: 'Estruturação operacional para empresas e operações jurídicas',
    answer:
      'Atendemos empresas, departamentos jurídicos e escritórios que dependem de controle documental, rastreabilidade de prazos e confiabilidade nos números gerenciais. Conduzimos desde a implantação e parametrização de plataformas até o saneamento de bancos de dados e criação de painéis analíticos.',
  },
  {
    id: 'problemas',
    question: 'Quais problemas ajudamos a resolver',
    title: 'Fim das planilhas paralelas, cadastros duplicados e sistemas subutilizados',
    answer:
      'Muitas organizações investem em softwares robustos, mas continuam presas a retrabalho manual, informações fragmentadas entre setores e relatórios que não refletem a realidade da operação. Nossa atuação elimina esses gargalos na origem.',
  },
  {
    id: 'visao-tecnologica',
    question: 'Nossa especialidade e como enxergamos a tecnologia',
    title: 'Tecnologia como meio para clareza operacional, nunca como fim em si mesma',
    answer:
      'Nossa especialidade está em traduzir regras de negócio em fluxos sistêmicos organizados e dados íntegros. Enxergamos a tecnologia como infraestrutura de apoio à decisão: uma ferramenta só gera valor real quando simplifica a rotina da equipe e entrega visibilidade segura à liderança.',
  },
];

export const HISTORY_STAGES: HistoryStage[] = [
  {
    phase: 'Etapa 01 · Origem e Motivação',
    title: 'Identificação de uma lacuna entre tecnologia e operação real',
    context:
      'A Mega Brasil Associados nasceu da observação prática de um problema recorrente no ambiente corporativo e jurídico: a distância entre o potencial dos sistemas contratados e o uso efetivo no dia a dia das equipes.',
    evolution:
      'A organização foi concebida para unir visão de gestão, rigor técnico em bancos de dados e acompanhamento próximo junto aos usuários.',
  },
  {
    phase: 'Etapa 02 · Primeiros Desafios',
    title: 'Estruturação de bases legadas e padronização de rotinas',
    context:
      'Nos primeiros projetos, o principal desafio concentrou-se em ambientes com históricos despadronizados, cadastros inconsistentes e resistência operacional causada por implantações anteriores mal conduzidas.',
    evolution:
      'Essa vivência consolidou nossa disciplina de diagnosticar e higienizar a base informacional antes de qualquer nova configuração ou migração.',
  },
  {
    phase: 'Etapa 03 · Evolução Técnica',
    title: 'Integração entre gestão de sistemas e inteligência de dados',
    context:
      'Com o amadurecimento das demandas dos clientes, ficou evidente que organizar o registro operacional era apenas metade do caminho: a gestão precisava ler esses dados com agilidade.',
    evolution:
      'Incorporamos práticas estruturadas de integração entre plataformas, análise de indicadores e Business Intelligence diretamente conectadas aos sistemas de origem.',
  },
  {
    phase: 'Etapa 04 · Posicionamento Atual',
    title: 'Consultoria técnica orientada à previsibilidade e governança',
    context:
      'Hoje atuamos como parceiro técnico para organizações que buscam segurança na operação de seus sistemas, continuidade assistida e leitura confiável de indicadores estratégicos.',
    evolution:
      'Mantemos uma postura consultiva, transparente e adaptada à realidade operacional de cada cliente.',
  },
];

export const PURPOSE_NEXUS = [
  {
    step: '01',
    label: 'Tecnologia',
    description: 'Plataformas parametrizadas conforme a regra real do negócio.',
  },
  {
    step: '02',
    label: 'Organização',
    description: 'Fluxos padronizados e bases cadastrais íntegras na origem.',
  },
  {
    step: '03',
    label: 'Eficiência',
    description: 'Redução de retrabalho manual e controles paralelos.',
  },
  {
    step: '04',
    label: 'Inteligência',
    description: 'Dados consolidados em indicadores confiáveis e auditáveis.',
  },
  {
    step: '05',
    label: 'Estratégia',
    description: 'Decisões gerenciais apoiadas em evidências operacionais.',
  },
  {
    step: '06',
    label: 'Resultados',
    description: 'Previsibilidade, segurança documental e sustentabilidade.',
  },
];

export const CORE_VALUES = [
  {
    title: 'Ética e Integridade',
    description: 'Conduta profissional pautada pelo sigilo, respeito institucional e responsabilidade no tratamento de informações sensíveis.',
  },
  {
    title: 'Transparência Técnica',
    description: 'Comunicação franca sobre diagnósticos, prazos, limitações e caminhos recomendados em cada etapa do projeto.',
  },
  {
    title: 'Responsabilidade Operacional',
    description: 'Cuidado rigoroso com ambientes em produção, backups, migrações e continuidade das atividades do cliente.',
  },
  {
    title: 'Comprometimento com a Entrega',
    description: 'Atuação focada em resolver a causa raiz do gargalo operacional, não apenas sintomas superficiais.',
  },
  {
    title: 'Inovação com Propósito',
    description: 'Adoção de recursos tecnológicos quando trazem ganho real de controle, clareza e produtividade.',
  },
  {
    title: 'Excelência e Rigor Analítico',
    description: 'Atenção aos detalhes de parametrização, modelagem e validação antes de considerar uma etapa concluída.',
  },
  {
    title: 'Colaboração Próxima',
    description: 'Construção conjunta com gestores e equipes internas para que a solução faça sentido na rotina diária.',
  },
  {
    title: 'Confiança Mútua',
    description: 'Relacionamentos duradouros sustentados por entregas consistentes e cumprimento de acordos.',
  },
  {
    title: 'Conhecimento Contínuo',
    description: 'Atualização permanente em engenharia de sistemas, governança de dados e tecnologia aplicada à gestão.',
  },
];

export const PHILOSOPHY_PRINCIPLES: PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Entender antes de propor',
    summary: 'Ouvimos a operação antes de sugerir qualquer ferramenta ou mudança.',
    detail:
      'Cada empresa e cada estrutura jurídica possui fluxos, culturas e restrições próprias. Iniciar um projeto com respostas prontas gera atrito e baixa adesão da equipe.',
    practicalImpact: 'Escuta ativa com liderança e usuários-chave para mapear o cenário real.',
  },
  {
    number: '02',
    title: 'Analisar antes de implementar',
    summary: 'Investigamos a qualidade dos dados e a causa raiz dos gargalos.',
    detail:
      'Antes de alterar parâmetros ou migrar registros, avaliamos a integridade das bases existentes, dependências entre módulos e pontos críticos de falha.',
    practicalImpact: 'Diagnóstico técnico documentado com riscos e prioridades mapeados.',
  },
  {
    number: '03',
    title: 'Planejar antes de executar',
    summary: 'Estruturamos marcos claros para evitar surpresas na operação.',
    detail:
      'Definimos cronograma, responsáveis, critérios de aceite e janelas de transição para que a rotina da empresa não seja interrompida de forma imprevista.',
    practicalImpact: 'Roteiro objetivo de execução com previsibilidade de etapas.',
  },
  {
    number: '04',
    title: 'Validar antes de entregar',
    summary: 'Testamos cada regra de negócio e relatório junto aos usuários.',
    detail:
      'Nenhuma configuração vai para uso definitivo sem conferência prática dos fluxos, permissões, cadastros e consistência dos indicadores gerados.',
    practicalImpact: 'Homologação assistida que assegura aderência antes da virada.',
  },
  {
    number: '05',
    title: 'Acompanhar depois da implementação',
    summary: 'Sustentamos a estabilidade do ambiente após a entrada em produção.',
    detail:
      'A implantação marca o início do uso maduro do sistema. Permanecemos próximos para orientar dúvidas operacionais, ajustar rotinas e consolidar a governança.',
    practicalImpact: 'Continuidade técnica e evolução gradual conforme a necessidade.',
  },
];

export const WORK_STAGES: WorkStage[] = [
  {
    step: '01',
    name: 'Diagnóstico',
    description: 'Levantamento do ambiente atual, mapeamento de fluxos, auditoria inicial de cadastros e identificação de gargalos.',
    deliverable: 'Mapa técnico do cenário e prioridades',
  },
  {
    step: '02',
    name: 'Planejamento',
    description: 'Definição de escopo, arquitetura da solução, cronograma de marcos e alinhamento com as áreas envolvidas.',
    deliverable: 'Plano estruturado de execução',
  },
  {
    step: '03',
    name: 'Desenvolvimento ou Implementação',
    description: 'Parametrização de sistemas, saneamento de bases, construção de integrações e modelagem de painéis analíticos.',
    deliverable: 'Ambiente configurado e estruturado',
  },
  {
    step: '04',
    name: 'Testes',
    description: 'Verificação técnica de integridade de dados, regras de preenchimento, permissões de acesso e desempenho das rotinas.',
    deliverable: 'Checklist técnico de conformidade',
  },
  {
    step: '05',
    name: 'Validação',
    description: 'Homologação conjunta com gestores e usuários-chave para confirmar que o sistema responde fielmente à prática operacional.',
    deliverable: 'Aceite formal das rotinas validadas',
  },
  {
    step: '06',
    name: 'Entrega',
    description: 'Entrada em produção assistida, capacitação orientada às equipes e disponibilização da documentação operacional.',
    deliverable: 'Operação ativa e equipe capacitada',
  },
  {
    step: '07',
    name: 'Acompanhamento',
    description: 'Monitoramento pós-implantação, ajustes finos de uso e sustentação técnica contínua conforme a evolução da operação.',
    deliverable: 'Estabilidade e governança contínua',
  },
];

export const SPECIALIZATION_AREAS: SpecializationArea[] = [
  {
    id: 'tecnologia-juridica',
    code: '01',
    title: 'Tecnologia Jurídica',
    roleInEcosystem: 'Controle documental e precisão de prazos',
    description:
      'Estruturação e otimização de ambientes tecnológicos voltados a departamentos jurídicos e escritórios, garantindo rastreabilidade processual e padronização cadastral.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'implantacao-sistemas',
    code: '02',
    title: 'Implantação de Sistemas',
    roleInEcosystem: 'Base operacional estruturada',
    description:
      'Parametrização técnica de plataformas corporativas alinhada às regras internas da organização, evitando configurações genéricas que geram retrabalho.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'gestao-processos',
    code: '03',
    title: 'Gestão de Processos',
    roleInEcosystem: 'Fluxo lógico entre áreas',
    description:
      'Organização de etapas operacionais, definição de responsabilidades e eliminação de gargalos manuais entre equipes administrativas e técnicas.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'business-intelligence',
    code: '04',
    title: 'Business Intelligence',
    roleInEcosystem: 'Visibilidade executiva',
    description:
      'Construção de painéis gerenciais claros e confiáveis para que a diretoria acompanhe indicadores de desempenho sem depender de planilhas isoladas.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'analise-dados',
    code: '05',
    title: 'Análise de Dados',
    roleInEcosystem: 'Leitura estratégica de carteira e operação',
    description:
      'Interpretação estruturada de volumes operacionais, identificação de padrões e organização de métricas relevantes para a tomada de decisão.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'migracao-saneamento',
    code: '06',
    title: 'Migração e Saneamento de Informações',
    roleInEcosystem: 'Integridade na origem',
    description:
      'Higienização de cadastros duplicados, normalização de bases legadas e transferência segura de dados entre sistemas sem perda de histórico.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'integracao-sistemas',
    code: '07',
    title: 'Integração entre Sistemas',
    roleInEcosystem: 'Continuidade informacional',
    description:
      'Conexão estruturada entre plataformas distintas para evitar redigitação de informações e manter os dados sincronizados entre setores.',
    serviceAnchor: '/servicos',
  },
  {
    id: 'sustentacao-tecnologica',
    code: '08',
    title: 'Sustentação Tecnológica',
    roleInEcosystem: 'Continuidade e evolução',
    description:
      'Acompanhamento técnico recorrente para manter o ambiente estável, evoluir parametrizações e apoiar novos desafios operacionais.',
    serviceAnchor: '/servicos',
  },
];

export const CLIENT_RELATIONSHIP_PILLARS = [
  {
    title: 'Comunicação clara e objetiva',
    description: 'Traduzimos questões técnicas em linguagem acessível para gestores e equipes operacionais.',
  },
  {
    title: 'Atendimento consultivo',
    description: 'Atuamos como parceiros de diagnóstico, avaliando o real impacto de cada decisão tecnológica.',
  },
  {
    title: 'Compreensão das particularidades',
    description: 'Respeitamos a estrutura, o porte e o momento operacional de cada cliente sem impor modelos engessados.',
  },
  {
    title: 'Transparência durante todo o projeto',
    description: 'Visibilidade constante sobre o andamento das atividades, premissas técnicas e pontos de atenção.',
  },
  {
    title: 'Acompanhamento próximo das entregas',
    description: 'Presença ativa nas fases críticas de migração, validação e entrada em produção.',
  },
  {
    title: 'Compromisso rigoroso com a qualidade',
    description: 'Critérios objetivos de conferência para assegurar consistência técnica e segurança documental.',
  },
];

export const ENGAGEMENT_MODES: EngagementMode[] = [
  {
    title: 'Projetos Remotos Estruturados',
    mode: 'Remoto',
    description:
      'Condução ágil de diagnósticos, saneamento de bases, parametrizações e desenvolvimento de painéis analíticos com rituais periódicos de alinhamento.',
  },
  {
    title: 'Reuniões Presenciais de Alinhamento',
    mode: 'Presencial',
    description:
      'Sessões dedicadas com lideranças e equipes para levantamento estratégico, definição de escopo e validação executiva de entregas.',
  },
  {
    title: 'Visitas Técnicas às Instalações',
    mode: 'Híbrido / Em Campo',
    description:
      'Quando a natureza do projeto exige imersão na rotina local ou acompanhamento direto da infraestrutura operacional, realizamos deslocamentos técnicos às instalações do cliente.',
  },
  {
    title: 'Implantação Acompanhada',
    mode: 'Híbrido / Em Campo',
    description:
      'Presença técnica durante a virada de sistemas para garantir transição segura e resposta imediata às demandas dos usuários.',
  },
  {
    title: 'Treinamentos Capacitadores',
    mode: 'Presencial',
    description:
      'Capacitação prática direcionada ao perfil de cada equipe, assegurando o uso correto dos fluxos e padrões cadastrais definidos.',
  },
  {
    title: 'Acompanhamento Operacional',
    mode: 'Remoto',
    description:
      'Suporte consultivo contínuo após a implantação para consolidar boas práticas, revisar indicadores e apoiar ajustes evolutivos.',
  },
];

export const ABOUT_DIFFERENTIALS = [
  {
    code: '01',
    title: 'Conhecimento técnico especializado',
    description: 'Domínio prático de ambientes corporativos, sistemas jurídicos e modelagem de dados operacionais.',
  },
  {
    code: '02',
    title: 'Visão estratégica conectada à gestão',
    description: 'Alinhamos cada configuração sistêmica aos indicadores e controles que a liderança precisa acompanhar.',
  },
  {
    code: '03',
    title: 'Abordagem genuinamente consultiva',
    description: 'Priorizamos o entendimento profundo da operação antes de recomendar ferramentas ou intervenções.',
  },
  {
    code: '04',
    title: 'Soluções adaptadas à realidade do cliente',
    description: 'Respeitamos a maturidade e as particularidades de cada estrutura em vez de aplicar pacotes genéricos.',
  },
  {
    code: '05',
    title: 'Integração entre tecnologia e processos',
    description: 'Unimos revisão de fluxo operacional e parametrização técnica para eliminar retrabalhos na raiz.',
  },
  {
    code: '06',
    title: 'Atenção rigorosa à qualidade dos dados',
    description: 'Tratamos a integridade cadastral como fundamento indispensável para qualquer relatório gerencial.',
  },
  {
    code: '07',
    title: 'Acompanhamento próximo em todas as etapas',
    description: 'Condução transparente do diagnóstico inicial até a estabilização após a entrada em produção.',
  },
];
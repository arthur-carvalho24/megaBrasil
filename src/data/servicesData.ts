export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  problemsSolved: string[];
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
}

export const HERO_CORPORATE_IMAGE = {
  url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=85',
  alt: 'Painel executivo exibindo gráficos de crescimento, indicadores organizados e análise estratégica de dados',
};

export const CONSULTING_SPLIT_IMAGE = {
  url: 'https://contcontec.com.br/blog/pme/contratar-sem-vinculo-empregaticio-cover.webp',
  alt: 'Executivos em aperto de mão satisfeito selando parceria estratégica em ambiente corporativo',
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'consultoria-diagnostico',
    number: '01',
    category: 'Estratégia & Processos',
    title: 'Consultoria e Diagnóstico',
    shortDescription:
      'Análise profunda dos fluxos atuais, identificação de gargalos operacionais e orientação técnica antes de qualquer intervenção sistêmica.',
    fullDescription:
      'Avaliamos como os sistemas são utilizados no dia a dia, mapeamos falhas de comunicação entre setores e identificamos onde o retrabalho manual consome tempo da equipe. Entregamos um plano claro de prioridades para alinhar tecnologia e gestão.',
    problemsSolved: [
      'Processos despadronizados e controles paralelos em planilhas',
      'Sistemas subutilizados por falta de aderência à rotina real',
      'Falta de visibilidade sobre riscos cadastrais e prazos críticos',
    ],
    deliverables: [
      'Mapeamento técnico do fluxo operacional atual',
      'Relatório de diagnóstico com gargalos e prioridades',
      'Plano estruturado de adequação de sistemas e rotinas',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Consultor analisando documentos e indicadores em mesa de reunião com notebook aberto em ambiente corporativo',
  },
  {
    id: 'implantacao-sistemas',
    number: '02',
    category: 'Arquitetura & Parametrização',
    title: 'Implantação de Sistemas',
    shortDescription:
      'Implementação, configuração e adaptação de plataformas corporativas e jurídicas conforme as regras operacionais de cada cliente.',
    fullDescription:
      'Conduzimos todo o ciclo de implantação para evitar configurações genéricas que travam a operação. Parametrizamos campos obrigatórios, perfis de acesso, fluxos de aprovação e regras de negócio para que o sistema trabalhe a favor da equipe.',
    problemsSolved: [
      'Implantações anteriores mal configuradas que geram retrabalho',
      'Falta de padronização no preenchimento de cadastros',
      'Permissões de acesso desorganizadas e insegurança documental',
    ],
    deliverables: [
      'Parametrização completa de módulos e regras de negócio',
      'Estruturação de perfis de acesso e governança cadastral',
      'Homologação assistida junto aos usuários-chave antes da virada',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Profissional de tecnologia configurando sistema em estação de trabalho corporativa com painéis ao fundo',
  },
  {
    id: 'suporte-acompanhamento',
    number: '03',
    category: 'Sustentação & Continuidade',
    title: 'Suporte e Acompanhamento',
    shortDescription:
      'Acompanhamento técnico próximo, orientação aos usuários e sustentação operacional para manter o ambiente estável e produtivo.',
    fullDescription:
      'Acompanhar a rotina após a implantação é decisivo para consolidar boas práticas. Atuamos junto aos gestores e equipes para esclarecer dúvidas operacionais, ajustar parametrizações e garantir continuidade sem interrupções.',
    problemsSolved: [
      'Queda de qualidade cadastral após a entrada em produção',
      'Dúvidas operacionais recorrentes sem orientação especializada',
      'Necessidade de ajustes evolutivos conforme a operação cresce',
    ],
    deliverables: [
      'Atendimento técnico consultivo para dúvidas e ajustes',
      'Monitoramento periódico de aderência aos padrões definidos',
      'Evolução contínua de regras e rotinas sistêmicas',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Equipe técnica trabalhando de forma colaborativa em central corporativa moderna com computadores',
  },
  {
    id: 'dados-business-intelligence',
    number: '04',
    category: 'Inteligência Gerencial',
    title: 'Dados e Inteligência de Negócios',
    shortDescription:
      'Organização de informações, indicadores de desempenho e painéis de Business Intelligence para apoiar decisões estratégicas.',
    fullDescription:
      'Transformamos registros operacionais dispersos em painéis gerenciais claros e auditáveis. Estruturamos métricas de produtividade, prazos, carteira e resultados para que a diretoria acompanhe a operação sem depender de compilações manuais.',
    problemsSolved: [
      'Relatórios demorados montados manualmente em planilhas',
      'Divergência entre números apresentados por diferentes áreas',
      'Dificuldade para enxergar indicadores estratégicos em tempo hábil',
    ],
    deliverables: [
      'Modelagem de indicadores gerenciais e operacionais (KPIs)',
      'Painéis interativos de Business Intelligence conectados à base',
      'Padronização de critérios de leitura para a liderança',
    ],
   imageUrl:
      'https://www.sydle.com/blog/assets/post/business-intelligence-5f79e24a3207037874c97e08/business-intelligence-BI-para-que-serve.jpg',
    imageAlt:
      'Dashboard de Business Intelligence com gráficos e indicadores organizados exibido em monitor amplo',
  },
  {
    id: 'migracao-organizacao-dados',
    number: '05',
    category: 'Integridade & Governança',
    title: 'Migração e Organização de Dados',
    shortDescription:
      'Saneamento de bases legadas, eliminação de duplicidades e transferência segura de informações entre plataformas.',
    fullDescription:
      'Antes de migrar ou integrar sistemas, higienizamos e normalizamos os registros existentes. Corrigimos cadastros duplicados, inconsistências de preenchimento e vínculos quebrados para garantir que o novo ambiente nasça íntegro.',
    problemsSolved: [
      'Cadastros duplicados, incompletos ou despadronizados',
      'Risco de perda de histórico durante trocas de sistema',
      'Bases legadas que comprometem a confiabilidade dos relatórios',
    ],
    deliverables: [
      'Auditoria e saneamento de bases cadastrais existentes',
      'De-para estruturado e validação de integridade pós-carga',
      'Integração organizada entre plataformas operacionais',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Estação de trabalho com interfaces de sistemas, análise estruturada e visualização de dados',
  },
  {
    id: 'treinamento-capacitacao',
    number: '06',
    category: 'Adoção & Cultura Operacional',
    title: 'Treinamento e Capacitação',
    shortDescription:
      'Capacitação prática direcionada ao perfil de cada equipe para assegurar domínio dos fluxos e padrão de qualidade nos registros.',
    fullDescription:
      'Um sistema bem configurado depende de pessoas preparadas para operá-lo. Conduzimos treinamentos objetivos, focados na rotina real de cada função, acompanhados de guias práticos para consulta rápida no dia a dia.',
    problemsSolved: [
      'Resistência operacional na adoção de novos fluxos e ferramentas',
      'Erros recorrentes de preenchimento por falta de orientação prática',
      'Dependência de poucos colaboradores para operar rotinas críticas',
    ],
    deliverables: [
      'Sessões de capacitação segmentadas por perfil de usuário',
      'Guias operacionais objetivos com boas práticas de registro',
      'Acompanhamento de reciclagem para novos integrantes da equipe',
    ],
    imageUrl:
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85',
    imageAlt:
      'Sessão corporativa de treinamento e alinhamento estratégico com equipe em sala de reunião moderna',
  },
];
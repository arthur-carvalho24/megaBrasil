export const CONTACT_SUBJECTS = [
  'Solicitação de orçamento',
  'Consultoria',
  'Implantação de sistemas',
  'Suporte técnico',
  'Parcerias',
  'Dúvidas sobre serviços',
  'Outros assuntos',
] as const;

export type ContactSubject = (typeof CONTACT_SUBJECTS)[number];

/**
 * Informações configuráveis pela empresa:
 * Deixe em string vazia caso ainda não haja confirmação oficial.
 */
export const CONTACT_CHANNELS = {
  email: 'financeiro@megabrasilassociados.com.br',
  phoneDisplay: '(83) 3190-0110',
  phoneHref: 'tel:+558331900110',
  // Preencha apenas com dígitos (ex.: '5583999999999') quando houver WhatsApp oficial confirmado
  whatsappDigits: '',
  // Preencha apenas quando houver endereço comercial físico confirmado
  address: '',
  cityState: '',
  locationNote: '',
  businessHours: '',
  privacyPolicyPath: '/politica-de-privacidade',
};

export const TRUST_PILLARS = [
  {
    title: 'Privacidade',
    description:
      'Dados utilizados exclusivamente para análise e retorno da sua solicitação, conforme a Política de Privacidade.',
  },
  {
    title: 'Segurança',
    description:
      'Validação de campos, proteção contra envios automatizados e transmissão segura para o atendimento.',
  },
  {
    title: 'Comunicação',
    description:
      'Retorno claro e objetivo com base no assunto, contexto e necessidade informados por você.',
  },
  {
    title: 'Responsabilidade',
    description:
      'Tratamento cuidadoso de cada mensagem recebida, sem exposição indevida de informações.',
  },
];
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import {
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Layers,
  Users,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import {
  CHALLENGE_ITEMS,
  CONTEXT_ITEMS,
  MULTIDISCIPLINARY_DIMENSIONS,
  PRACTICE_FORMATS,
  RELATIONSHIP_PRINCIPLES,
  SPECIALIZATION_BLOCKS,
  type MultidisciplinaryDimension,
} from '../data/practiceAreasData';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const DIMENSION_ICONS: Record<MultidisciplinaryDimension['id'], typeof Cpu> = {
  tecnologia: Cpu,
  processos: Layers,
  informacao: Database,
  pessoas: Users,
};

const DIMENSION_ACCENTS: Record<
  MultidisciplinaryDimension['id'],
  { badge: string; border: string; iconBg: string }
> = {
  tecnologia: {
    badge: 'text-blue-200',
    border: 'border-steel-300/60',
    iconBg: 'bg-steel-500/20 text-steel-300',
  },
  processos: {
    badge: 'text-gold-300',
    border: 'border-gold-400/60',
    iconBg: 'bg-gold-500/20 text-gold-300',
  },
  informacao: {
    badge: 'text-emeraldTech-400',
    border: 'border-emeraldTech-400/60',
    iconBg: 'bg-emeraldTech-500/20 text-emeraldTech-400',
  },
  pessoas: {
    badge: 'text-slate-100',
    border: 'border-white/35',
    iconBg: 'bg-white/10 text-white',
  },
};

export function Expertise() {
  const [selectedDimensionId, setSelectedDimensionId] =
    useState<MultidisciplinaryDimension['id']>('tecnologia');

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Atuação | Mega Brasil Associados — Áreas de Especialização e Soluções';

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let element = document.querySelector(`meta[${attr}="${key}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const description =
      'Conheça as áreas de atuação e especialidades da Mega Brasil Associados: consultoria em tecnologia, sistemas jurídicos, processos, Business Intelligence, dados e suporte.';

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', 'Atuação | Mega Brasil Associados');
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}/atuacao`);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const activeDimension =
    MULTIDISCIPLINARY_DIMENSIONS.find((item) => item.id === selectedDimensionId) ??
    MULTIDISCIPLINARY_DIMENSIONS[0];
  const ActiveDimensionIcon = DIMENSION_ICONS[activeDimension.id];

  return (
    <article className="relative bg-transparent text-slate-50">
      {/* =====================================================================
          1. HERO — ONDE NOSSO CONHECIMENTO SE TRANSFORMA EM SOLUÇÃO
      ====================================================================== */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-gold-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                  Áreas de Atuação
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.09] text-white drop-shadow-[0_6px_26px_rgba(8,16,36,0.75)]">
                Conhecimento técnico aplicado aos{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  desafios de cada negócio.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl drop-shadow-[0_2px_12px_rgba(8,16,36,0.7)]">
                Atuamos em diferentes frentes da tecnologia e da gestão de
                soluções, buscando compreender as particularidades de cada
                organização e aplicar conhecimento especializado para atender às
                suas necessidades.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#areas-especializacao"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg shadow-steel-600/35 transition-all hover:scale-[1.02]"
                >
                  Explore nossas áreas de atuação
                  <ArrowDown className="w-4 h-4 text-gold-300" />
                </a>

                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-slate-100 hover:text-gold-300 transition-colors"
                >
                  Ver serviços detalhados
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Desenho Técnico Editorial do Hero */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-9">
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                    Mapa de Especialidades
                  </span>
                  <span className="font-editorial italic text-sm text-gold-300">
                    Arquitetura de Atuação
                  </span>
                </div>

                <svg
                  viewBox="0 0 420 260"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Desenho técnico conectando Consultoria, Sistemas, Processos, Dados e Suporte"
                >
                  <line x1="210" y1="54" x2="210" y2="128" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1.2" />
                  <line x1="92" y1="128" x2="328" y2="128" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.2" />
                  <line x1="124" y1="204" x2="210" y2="128" stroke="#34D399" strokeOpacity="0.4" strokeWidth="1.2" />
                  <line x1="296" y1="204" x2="210" y2="128" stroke="#60A5FA" strokeOpacity="0.4" strokeWidth="1.2" />

                  <rect x="132" y="20" width="156" height="44" rx="10" fill="#102142" stroke="#D4AF37" strokeOpacity="0.65" />
                  <text x="210" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Manrope">
                    Consultoria & Diagnóstico
                  </text>

                  <rect x="18" y="106" width="136" height="44" rx="10" fill="#102142" stroke="#60A5FA" strokeOpacity="0.55" />
                  <text x="86" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope">
                    Sistemas & Processos
                  </text>

                  <rect x="266" y="106" width="136" height="44" rx="10" fill="#102142" stroke="#D4AF37" strokeOpacity="0.55" />
                  <text x="334" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope">
                    Dados & Indicadores
                  </text>

                  <rect x="52" y="186" width="140" height="44" rx="10" fill="#102142" stroke="#34D399" strokeOpacity="0.55" />
                  <text x="122" y="212" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope">
                    Migração & Integração
                  </text>

                  <rect x="228" y="186" width="140" height="44" rx="10" fill="#102142" stroke="#60A5FA" strokeOpacity="0.55" />
                  <text x="298" y="212" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Manrope">
                    Suporte & Evolução
                  </text>

                  <circle cx="210" cy="128" r="24" fill="#091326" stroke="#FDE047" strokeWidth="1.6" />
                  <text x="210" y="125" textAnchor="middle" fill="#FDE047" fontSize="9" fontWeight="600" fontFamily="Manrope">
                    Foco
                  </text>
                  <text x="210" y="137" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    Operação
                  </text>
                </svg>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-medium">6 frentes especializadas</span>
                  <span className="text-gold-300 font-medium">Visão prática e integrada</span>
                </div>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. INTRODUÇÃO — NOSSA ÁREA DE ATUAÇÃO (DUAS COLUNAS)
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeInUp}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Nossa Área de Atuação
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.13] drop-shadow">
                Entender o cenário é o primeiro passo para{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  atuar com precisão.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                Cada organização possui desafios próprios, processos específicos
                e necessidades que exigem atenção especializada. Nossa atuação
                busca unir conhecimento técnico, compreensão operacional e visão
                estratégica para contribuir com soluções adequadas a cada
                contexto.
              </p>

              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-3 text-xs font-medium text-blue-200">
                <span className="px-3.5 py-1.5 rounded-full border border-steel-300/35 bg-[#0C1933]/65">
                  Leitura do cenário
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-300 hidden sm:inline" />
                <span className="px-3.5 py-1.5 rounded-full border border-gold-400/35 bg-[#0C1933]/65 text-gold-300">
                  Integração técnica e negócio
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gold-300 hidden sm:inline" />
                <span className="px-3.5 py-1.5 rounded-full border border-emeraldTech-400/35 bg-[#0C1933]/65 text-emeraldTech-400">
                  Aplicação coerente
                </span>
              </div>
            </motion.div>

            {/* Desenho Estrutural de Integração à Direita */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-9 space-y-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                    Integração de Contexto
                  </span>
                  <span className="text-xs text-slate-300">Exemplo de aplicação</span>
                </div>

                <svg
                  viewBox="0 0 380 175"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Esquema mostrando organização de informações entre operações, sistemas e indicadores"
                >
                  <rect x="14" y="24" width="104" height="54" rx="10" fill="#102142" stroke="#60A5FA" strokeOpacity="0.5" />
                  <text x="66" y="47" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    01. Cenário
                  </text>
                  <text x="66" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Manrope">
                    Rotinas e Fluxos
                  </text>

                  <path d="M122 51 H142" stroke="#D4AF37" strokeWidth="1.5" />

                  <rect x="146" y="24" width="104" height="54" rx="10" fill="#102142" stroke="#D4AF37" strokeOpacity="0.6" />
                  <text x="198" y="47" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    02. Estrutura
                  </text>
                  <text x="198" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Manrope">
                    Sistemas e Dados
                  </text>

                  <path d="M254 51 H274" stroke="#34D399" strokeWidth="1.5" />

                  <rect x="278" y="24" width="88" height="54" rx="10" fill="#102142" stroke="#34D399" strokeOpacity="0.55" />
                  <text x="322" y="47" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    03. Leitura
                  </text>
                  <text x="322" y="63" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Manrope">
                    Indicadores
                  </text>

                  <rect x="14" y="102" width="352" height="54" rx="10" fill="#091326" stroke="#FFFFFF" strokeOpacity="0.14" />
                  <text x="190" y="125" textAnchor="middle" fill="#D4AF37" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    EXEMPLO PRÁTICO DE CONEXÃO
                  </text>
                  <text x="190" y="142" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontFamily="Manrope">
                    Alinhar registros do sistema às rotinas reais antes de gerar relatórios gerenciais.
                  </text>
                </svg>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. NOSSAS ÁREAS DE ESPECIALIZAÇÃO (BLOCOS INDEPENDENTES COM EXEMPLOS)
      ====================================================================== */}
      <section
        id="areas-especializacao"
        className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Nossas Áreas de Especialização
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.12] drop-shadow">
              Frentes técnicas organizadas para responder a{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                diferentes demandas
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Apresentamos as especialidades que compõem nossa atuação, cada uma
              com foco próprio, frentes de trabalho e exemplo prático de
              aplicação.
            </p>
          </div>

          <div className="space-y-8">
            {SPECIALIZATION_BLOCKS.map((area, idx) => (
              <motion.div
                key={area.id}
                id={area.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.06 }}
                className="scroll-mt-28"
              >
                <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-10">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="font-editorial italic text-2xl text-gold-300">
                          {area.number}.
                        </span>
                        <span className="h-3.5 w-[1px] bg-white/20" />
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                          Especialidade
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        {area.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                        {area.description}
                      </p>

                      <p className="text-xs sm:text-sm text-gold-300/95 leading-relaxed pt-1">
                        {area.practicalExample}
                      </p>
                    </div>

                    <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-8 space-y-3">
                      <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300">
                        Possíveis frentes
                      </span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {area.fronts.map((front) => (
                          <li
                            key={front}
                            className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emeraldTech-400 shrink-0" />
                            <span>{front}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </LiquidMetalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CONTEXTOS EM QUE ATUAMOS (4 BLOCOS COM EXEMPLOS)
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Contextos em que Atuamos
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Tecnologia e conhecimento conectados à{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                realidade de cada operação.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Nosso trabalho considera as características de cada organização,
              seus processos internos e os objetivos que orientam suas
              atividades.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONTEXT_ITEMS.map((ctx) => (
              <LiquidMetalCard
                key={ctx.number}
                wrapperClassName="h-full"
                className="p-7 sm:p-8 space-y-3"
              >
                <span className="font-editorial italic text-xl text-gold-300">
                  {ctx.number}.
                </span>
                <h3 className="text-xl font-bold text-white">{ctx.title}</h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {ctx.description}
                </p>
                <p className="text-xs text-blue-200 pt-2 border-t border-white/10 leading-relaxed">
                  {ctx.example}
                </p>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. OS DESAFIOS QUE BUSCAMOS SOLUCIONAR
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Desafios Recorrentes
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Atuação orientada a desafios reais.
            </h2>
            <p className="text-base text-slate-100 leading-relaxed">
              Situações frequentes no dia a dia organizacional em que o apoio
              técnico e consultivo contribui para maior clareza e estrutura.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CHALLENGE_ITEMS.map((item) => (
              <LiquidMetalCard
                key={item.number}
                wrapperClassName="h-full"
                className="p-6 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-editorial italic text-base text-gold-300">
                    {item.number}.
                  </span>
                  <AlertCircle className="w-4 h-4 text-blue-200 shrink-0" />
                </div>
                <h3 className="text-base font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {item.description}
                </p>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. NOSSA ABORDAGEM MULTIDISCIPLINAR (DIAGRAMA INTERATIVO)
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Abordagem Multidisciplinar
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Diferentes especialidades.{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                Uma visão integrada.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Alguns desafios exigem mais de uma perspectiva. Por isso,
              buscamos compreender a relação entre tecnologia, processos,
              informações e pessoas, considerando como esses elementos se
              conectam dentro de cada organização.
            </p>
          </div>

          <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-4 p-5 rounded-2xl border border-gold-400/50 bg-[#102245]/90">
                  <div className="w-11 h-11 rounded-full border border-gold-400/70 bg-[#091326] flex items-center justify-center text-gold-300 shrink-0">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                      Núcleo Central
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      Necessidades do negócio
                    </h3>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Dimensões da abordagem multidisciplinar"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  {MULTIDISCIPLINARY_DIMENSIONS.map((dim) => {
                    const Icon = DIMENSION_ICONS[dim.id];
                    const accent = DIMENSION_ACCENTS[dim.id];
                    const isSelected = dim.id === selectedDimensionId;

                    return (
                      <button
                        key={dim.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedDimensionId(dim.id)}
                        className={`text-left p-5 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                          isSelected
                            ? `bg-[#102245]/95 ${accent.border} shadow-[0_0_20px_rgba(96,165,250,0.14)]`
                            : 'bg-[#0C1933]/60 border-white/15 hover:border-white/30'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${accent.iconBg}`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <h4 className="text-base font-bold text-white">
                            {dim.label}
                          </h4>
                        </div>
                        <p className="text-xs text-slate-200 leading-relaxed">
                          {dim.shortSubtitle}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                role="tabpanel"
                className="lg:col-span-5 p-7 sm:p-8 rounded-2xl border border-white/15 bg-[#091326]/75 space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      DIMENSION_ACCENTS[activeDimension.id].iconBg
                    }`}
                  >
                    <ActiveDimensionIcon className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                      Dimensão Selecionada
                    </span>
                    <h3 className="text-xl font-bold text-white">
                      {activeDimension.label}
                    </h3>
                  </div>
                </div>

                <p className="text-sm font-medium text-gold-300 leading-relaxed">
                  {activeDimension.summary}
                </p>

                <p className="text-sm text-slate-100 leading-relaxed">
                  {activeDimension.contextDetail}
                </p>

                <div className="pt-3 border-t border-white/10 text-xs text-slate-300">
                  Conectada às <strong className="text-white">Necessidades do negócio</strong>{' '}
                  para evitar soluções isoladas.
                </div>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>

      {/* =====================================================================
          7. NOSSO CONHECIMENTO NA PRÁTICA (3 FORMATOS COM EXEMPLOS)
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Conhecimento na Prática
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Conhecimento que ganha forma na prática.
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              É na aplicação do conhecimento que as soluções se tornam
              relevantes. Cada projeto representa uma oportunidade de compreender
              necessidades, aplicar especialidades e desenvolver um trabalho
              alinhado aos objetivos estabelecidos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PRACTICE_FORMATS.map((fmt) => (
              <LiquidMetalCard
                key={fmt.number}
                borderRadius="1.25rem"
                wrapperClassName="h-full"
                className="h-full p-7 sm:p-8 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <span className="font-editorial italic text-xl text-gold-300">
                    {fmt.number}.
                  </span>
                  <h3 className="text-xl font-bold text-white">{fmt.title}</h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {fmt.description}
                  </p>
                </div>

                <p className="text-xs text-blue-200 pt-4 border-t border-white/10 leading-relaxed">
                  {fmt.example}
                </p>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. EXPERIÊNCIA E RELACIONAMENTO
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeInUp}
              className="lg:col-span-5 space-y-4"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Experiência e Relacionamento
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
                Conhecimento técnico aliado à{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  proximidade com o cliente.
                </span>
              </h2>
              <p className="text-base text-slate-100 leading-relaxed">
                Entendemos que a qualidade de um trabalho também está
                relacionada à forma como as pessoas se comunicam, colaboram e
                acompanham cada etapa. Por isso, valorizamos o diálogo e o
                alinhamento durante o desenvolvimento das atividades.
              </p>
            </motion.div>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {RELATIONSHIP_PRINCIPLES.map((principle) => (
                <div key={principle.number} className="py-6 space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-editorial italic text-lg text-gold-300">
                      {principle.number}.
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed pl-7">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. CTA — CONTE-NOS SOBRE SEU DESAFIO
      ====================================================================== */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-gold-400/50 bg-gradient-to-br from-[#13264A]/95 via-[#0E1D3A]/95 to-[#091326]/95 p-10 sm:p-14 lg:p-16 shadow-[0_0_45px_rgba(212,175,55,0.14)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  <span className="w-6 h-[1.5px] bg-gold-400" />
                  <span>Próximo Passo</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
                  Seu desafio pode ser o ponto de partida para uma nova
                  solução.
                </h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Conheça nossas especialidades e converse com nossa equipe sobre
                  as necessidades da sua organização.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 shadow-lg rounded-full transition-all hover:scale-[1.02]"
                >
                  Fale com nossa equipe
                  <ArrowUpRight className="w-4 h-4 text-gold-300" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}

export default Expertise;
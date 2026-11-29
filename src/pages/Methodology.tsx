import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Eye,
  GitBranch,
  Handshake,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import {
  ADAPTATION_HIGHLIGHTS,
  ADAPTATION_SPLIT_IMAGE,
  CLIENT_RELATIONSHIP_IMAGE,
  CLIENT_RELATIONSHIP_PILLARS,
  METHODOLOGY_HERO_IMAGE,
  METHODOLOGY_STEPS,
  PHILOSOPHY_PILLARS,
  QUALITY_CONCEPTS,
} from '../data/methodologyData';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const PHILOSOPHY_ICONS = [Compass, GitBranch, TrendingUp];
const RELATIONSHIP_ICONS = [MessageSquare, Handshake, Eye, Sparkles];

export function Methodology() {
  const [selectedStepIndex, setSelectedStepIndex] = useState(0);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Metodologia | Mega Brasil Associados — Como Conduzimos Projetos';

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
      'Conheça a metodologia da Mega Brasil Associados: diagnóstico, planejamento, implementação, validação e acompanhamento conduzidos com organização, clareza e proximidade.';

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', 'Metodologia | Mega Brasil Associados');
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}/metodologia`);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const activeStep = METHODOLOGY_STEPS[selectedStepIndex];

  return (
    <article className="relative bg-transparent text-slate-50">
      {/* =====================================================================
          1. HERO — NOSSA METODOLOGIA (COMPOSIÇÃO ASSIMÉTRICA)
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
                  Nossa Metodologia
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.09] text-white drop-shadow-[0_6px_26px_rgba(8,16,36,0.75)]">
                Cada projeto começa com uma compreensão. E evolui com{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  estratégia.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl drop-shadow-[0_2px_12px_rgba(8,16,36,0.7)]">
                Mais do que executar tarefas, acreditamos em processos bem
                estruturados. Nossa metodologia busca compreender cada
                necessidade, planejar soluções adequadas e conduzir cada etapa
                com organização, transparência e compromisso.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#etapas-metodologia"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg shadow-steel-600/35 transition-all hover:scale-[1.02]"
                >
                  Conheça nosso processo
                  <ArrowDown className="w-4 h-4 text-gold-300" />
                </a>

                <a
                  href="#fluxo-conectado"
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-slate-100 hover:text-gold-300 transition-colors"
                >
                  Ver fluxo conectado
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-2.5 sm:p-3 group">
                <div className="relative rounded-2xl overflow-hidden bg-[#091326]">
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={METHODOLOGY_HERO_IMAGE.url}
                      alt={METHODOLOGY_HERO_IMAGE.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/85 via-[#091326]/15 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border border-white/15 bg-[#091326]/80 backdrop-blur-md">
                    <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                      <ShieldCheck className="w-4 h-4 text-gold-300 shrink-0" />
                      <span>Cinco etapas estruturadas do diagnóstico à evolução</span>
                    </div>
                    <span className="font-editorial italic text-sm text-gold-300">
                      Processo Contínuo
                    </span>
                  </div>
                </div>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. NOSSA FILOSOFIA — ENTENDER ANTES DE EXECUTAR
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Cabeçalho Editorial com Espaço Negativo */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeInUp}
              className="lg:col-span-5 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Nossa Filosofia
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.13] drop-shadow">
                Antes de encontrar uma solução, precisamos{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  entender o desafio.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                Cada organização possui uma estrutura, uma realidade operacional e
                necessidades específicas. Por isso, acreditamos que bons
                resultados começam com uma análise cuidadosa. Buscamos
                compreender o contexto de cada cliente para definir caminhos
                coerentes, objetivos e adequados às suas necessidades.
              </p>
            </motion.div>

            {/* Três Princípios com Hierarquia Tipográfica e Linhas (Sem Cards Genéricos) */}
            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => {
                const IconComponent = PHILOSOPHY_ICONS[idx % PHILOSOPHY_ICONS.length];
                return (
                  <motion.div
                    key={pillar.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="py-8 flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7"
                  >
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-editorial italic text-2xl text-gold-300">
                        {pillar.number}.
                      </span>
                      <div className="w-10 h-10 rounded-full border border-steel-300/35 bg-[#0C1933]/65 flex items-center justify-center text-blue-200">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-white">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base font-medium text-gold-300">
                        {pillar.summary}
                      </p>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        {pillar.detail}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. AS ETAPAS DA NOSSA METODOLOGIA (5 ETAPAS DETALHADAS)
      ====================================================================== */}
      <section
        id="etapas-metodologia"
        className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-20">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              As Etapas da Nossa Metodologia
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white leading-[1.12] drop-shadow">
              Como um projeto evolui do diagnóstico ao{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                acompanhamento contínuo
              </span>
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Organizamos a condução dos trabalhos em cinco etapas conectadas.
              Cada fase prepara a seguinte com clareza, registro e alinhamento
              com a realidade do cliente.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l border-gold-400/40 space-y-16">
            {METHODOLOGY_STEPS.map((step, idx) => {
              const imageFirst = idx % 2 === 1;
              return (
                <motion.div
                  key={step.id}
                  id={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55 }}
                  className="relative scroll-mt-28"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[31px] sm:-left-[47px] top-6 w-3.5 h-3.5 rounded-full bg-[#0C1933] border-2 border-gold-400 shadow-[0_0_12px_rgba(250,204,21,0.55)]"
                  />

                  <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-10 lg:p-12">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      {/* Conteúdo textual da etapa */}
                      <div
                        className={`lg:col-span-7 space-y-6 ${
                          imageFirst ? 'lg:order-2' : 'lg:order-1'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-editorial italic text-xl text-gold-300">
                            Etapa {step.number}.
                          </span>
                          <span className="h-3.5 w-[1px] bg-white/20" />
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
                            {step.shortLabel}
                          </span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                          {step.title}
                        </h3>

                        <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                          {step.description}
                        </p>

                        {/* Possíveis atividades */}
                        <div className="pt-2 space-y-3">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                            Possíveis atividades
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {step.activities.map((activity) => (
                              <li
                                key={activity}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                              >
                                <CheckCircle2 className="w-4 h-4 text-emeraldTech-400 shrink-0 mt-0.5" />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Resultado esperado */}
                        <div className="pt-4 border-t border-white/15">
                          <span className="block text-xs font-semibold uppercase tracking-wider text-blue-200 mb-1">
                            Resultado esperado
                          </span>
                          <p className="text-sm font-medium text-white leading-relaxed">
                            {step.expectedResult}
                          </p>
                        </div>
                      </div>

                      {/* Fotografia realista da etapa */}
                      <div
                        className={`lg:col-span-5 ${
                          imageFirst ? 'lg:order-1' : 'lg:order-2'
                        }`}
                      >
                        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#091326] shadow-xl">
                          <div className="aspect-[4/3] w-full overflow-hidden">
                            <img
                              src={step.imageUrl}
                              alt={step.imageAlt}
                              loading="lazy"
                              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                            />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/70 via-transparent to-transparent pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </LiquidMetalCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. VISUALIZAÇÃO INTERATIVA — DO DESAFIO À SOLUÇÃO
      ====================================================================== */}
      <section
        id="fluxo-conectado"
        className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-14">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Do Desafio à Solução
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Um processo conectado, do início à evolução.
            </h2>
            <p className="text-base text-slate-100 leading-relaxed">
              Selecione ou passe o cursor sobre cada etapa para visualizar como o
              fluxo conecta diagnóstico, estruturação e evolução contínua.
            </p>
          </div>

          <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-10 lg:p-12 space-y-10">
            {/* Diagrama Horizontal (Desktop) / Vertical (Mobile) com Linha Conectada */}
            <div className="relative">
              {/* Linha conectora horizontal no desktop */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-[1.5px] bg-white/15 overflow-hidden"
              >
                <motion.div
                  animate={{ x: ['-100%', '200%'] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  className="w-1/3 h-full bg-gradient-to-r from-transparent via-gold-400 to-transparent"
                />
              </div>

              {/* Linha conectora vertical no mobile/tablet */}
              <div
                aria-hidden="true"
                className="lg:hidden absolute top-6 bottom-6 left-6 w-[1.5px] bg-white/15 overflow-hidden"
              >
                <motion.div
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-1/3 bg-gradient-to-b from-transparent via-gold-400 to-transparent"
                />
              </div>

              <div
                role="tablist"
                aria-label="Etapas do fluxo conectado"
                className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-5 lg:gap-4"
              >
                {METHODOLOGY_STEPS.map((step, idx) => {
                  const isSelected = idx === selectedStepIndex;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedStepIndex(idx)}
                      onMouseEnter={() => setSelectedStepIndex(idx)}
                      className={`group flex lg:flex-col items-center lg:text-center gap-4 lg:gap-3.5 p-3 lg:p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#102245]/95 border-gold-400/80 shadow-[0_0_20px_rgba(250,204,21,0.16)]'
                          : 'bg-[#0C1933]/55 border-white/10 hover:border-steel-300/50'
                      }`}
                    >
                      {/* Ponto de conexão */}
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-editorial italic text-xs shrink-0 transition-all ${
                          isSelected
                            ? 'bg-gold-400 text-[#091326] font-bold scale-110 shadow-[0_0_14px_rgba(253,224,71,0.7)]'
                            : 'bg-[#091326] text-gold-300 border border-gold-400/50'
                        }`}
                      >
                        {step.number}
                      </span>

                      <div className="text-left lg:text-center">
                        <span className="block text-xs font-bold uppercase tracking-[0.14em] text-white">
                          {step.shortLabel}
                        </span>
                        <span className="block text-[11px] text-slate-300 mt-0.5 line-clamp-1">
                          Etapa {step.number}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Descrição Contextual da Etapa Selecionada */}
            <div
              role="tabpanel"
              className="pt-8 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-2">
                <div className="flex items-center gap-3">
                  <span className="font-editorial italic text-lg text-gold-300">
                    {activeStep.number}.
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                    {activeStep.shortLabel}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {activeStep.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {activeStep.description}
                </p>
              </div>

              <div className="lg:col-span-4 p-5 rounded-2xl border border-gold-400/30 bg-[#0E1E3D]/80 space-y-2">
                <span className="block text-xs font-semibold uppercase tracking-wider text-gold-300">
                  Resultado esperado
                </span>
                <p className="text-xs sm:text-sm text-white leading-relaxed">
                  {activeStep.expectedResult}
                </p>
                <a
                  href={`#${activeStep.id}`}
                  className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-blue-200 hover:text-gold-300 transition-colors"
                >
                  Ler detalhes desta etapa
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>

      {/* =====================================================================
          5. NOSSA RELAÇÃO COM O CLIENTE
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeInUp}
              className="lg:col-span-6 space-y-8"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  <span className="w-6 h-[1.5px] bg-gold-400" />
                  Nossa Relação com o Cliente
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
                  Trabalhamos junto com quem{' '}
                  <span className="font-editorial italic font-normal text-gold-300">
                    confia em nosso trabalho.
                  </span>
                </h2>
                <p className="text-base text-slate-100 leading-relaxed">
                  Acreditamos que uma boa relação profissional é construída com
                  comunicação, alinhamento e transparência. Por isso, buscamos
                  manter o cliente informado sobre as etapas do projeto,
                  compreender suas necessidades e conduzir o trabalho de forma
                  colaborativa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CLIENT_RELATIONSHIP_PILLARS.map((pillar, idx) => {
                  const Icon = RELATIONSHIP_ICONS[idx % RELATIONSHIP_ICONS.length];
                  return (
                    <LiquidMetalCard
                      key={pillar.title}
                      wrapperClassName="h-full"
                      className="p-5 space-y-2"
                    >
                      <div className="flex items-center gap-2.5 text-gold-300">
                        <Icon className="w-4 h-4 shrink-0" />
                        <h3 className="text-base font-semibold text-white">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {pillar.description}
                      </p>
                    </LiquidMetalCard>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-2.5 sm:p-3">
                <div className="relative rounded-2xl overflow-hidden bg-[#091326]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={CLIENT_RELATIONSHIP_IMAGE.url}
                      alt={CLIENT_RELATIONSHIP_IMAGE.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/65 via-transparent to-transparent pointer-events-none" />
                </div>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. ADAPTAÇÃO — CADA PROJETO TEM SUA REALIDADE
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 order-2 lg:order-1"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-2.5 sm:p-3">
                <div className="relative rounded-2xl overflow-hidden bg-[#091326]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={ADAPTATION_SPLIT_IMAGE.url}
                      alt={ADAPTATION_SPLIT_IMAGE.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#091326]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </LiquidMetalCard>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeInUp}
              className="lg:col-span-6 order-1 lg:order-2 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Adaptação e Flexibilidade
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.13] drop-shadow">
                Uma metodologia estruturada.{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  Soluções adequadas a cada realidade.
                </span>
              </h2>

              <p className="text-base text-slate-100 leading-relaxed">
                Embora cada projeto exija organização e planejamento, entendemos
                que diferentes necessidades podem exigir abordagens distintas.
                Por isso, buscamos adaptar a condução do trabalho às
                características, aos objetivos e às particularidades de cada
                cliente.
              </p>

              <ul className="space-y-3.5 pt-2">
                {ADAPTATION_HIGHLIGHTS.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 text-sm text-slate-100"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-white">
                        {item.title}:{' '}
                      </span>
                      <span className="text-slate-200">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. QUALIDADE E COMPROMISSO
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Qualidade e Compromisso
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              A qualidade está presente em todo o processo.
            </h2>
            <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
              Nosso compromisso é conduzir cada atividade com responsabilidade,
              atenção técnica e organização, respeitando as necessidades do
              cliente e os objetivos definidos para cada trabalho.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {QUALITY_CONCEPTS.map((concept, idx) => (
              <motion.div
                key={concept.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="h-full"
              >
                <LiquidMetalCard
                  wrapperClassName="h-full"
                  className="p-7 sm:p-8 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial italic text-2xl text-gold-300">
                      {concept.number}.
                    </span>
                    <ShieldCheck className="w-5 h-5 text-blue-200" />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {concept.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {concept.description}
                  </p>
                </LiquidMetalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. CTA — VAMOS CONSTRUIR O PRÓXIMO PROJETO?
      ====================================================================== */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="rounded-3xl border border-gold-400/50 bg-gradient-to-br from-[#13264A]/95 via-[#0E1D3A]/95 to-[#091326]/95 p-10 sm:p-14 lg:p-16 shadow-[0_0_45px_rgba(212,175,55,0.14)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  <span className="w-6 h-[1.5px] bg-gold-400" />
                  <span>Próximo Projeto</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
                  Toda boa solução começa com uma boa conversa.
                </h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Conte-nos sobre suas necessidades e descubra como podemos
                  trabalhar juntos na construção de uma solução adequada ao seu
                  negócio.
                </p>
              </div>

              <div className="shrink-0">
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 shadow-lg rounded-full transition-all hover:scale-[1.02]"
                >
                  Entre em contato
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

export default Methodology;
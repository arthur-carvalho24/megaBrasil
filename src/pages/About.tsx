import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, type Variants } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Database,
  Layers,
  MapPin,
  Users,
  Workflow,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import {
  ABOUT_DIFFERENTIALS,
  CLIENT_RELATIONSHIP_PILLARS,
  CORE_VALUES,
  ENGAGEMENT_MODES,
  HISTORY_STAGES,
  PHILOSOPHY_PRINCIPLES,
  PURPOSE_NEXUS,
  QUEM_SOMOS_ITEMS,
  SPECIALIZATION_AREAS,
  WORK_STAGES,
} from '../data/aboutData';

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const QUICK_SECTIONS = [
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Trajetória', href: '#historia' },
  { label: 'Propósito', href: '#proposito' },
  { label: 'Missão & Princípios', href: '#missao-valores' },
  { label: 'Filosofia', href: '#filosofia' },
  { label: 'Como Trabalhamos', href: '#como-trabalhamos' },
  { label: 'Especialização', href: '#especializacao' },
  { label: 'Atuação', href: '#atuacao' },
];

export function About() {
  const [activePhilosophy, setActivePhilosophy] = useState(0);
  const [selectedSpecId, setSelectedSpecId] = useState(SPECIALIZATION_AREAS[0].id);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Sobre Nós | Mega Brasil Associados — Tecnologia, Sistemas e Dados';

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
      'Conheça a Mega Brasil Associados: consultoria especializada em arquitetura de sistemas, saneamento de bases de dados, inteligência gerencial e tecnologia aplicada a operações empresariais e jurídicas.';

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', 'Sobre Nós | Mega Brasil Associados');
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}/sobre`);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  const currentPrinciple = PHILOSOPHY_PRINCIPLES[activePhilosophy];
  const currentSpec =
    SPECIALIZATION_AREAS.find((item) => item.id === selectedSpecId) ?? SPECIALIZATION_AREAS[0];

  return (
    <article className="relative bg-transparent text-slate-50">
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-steel-400 via-gold-300 to-emeraldTech-400 origin-left z-50 pointer-events-none"
      />

      {/* =====================================================================
          SEÇÃO 01 — INTRODUÇÃO INSTITUCIONAL
      ====================================================================== */}
      <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-7 space-y-7"
            >
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-[1.5px] bg-gold-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                  Sobre Nós
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.08] text-white drop-shadow-[0_6px_26px_rgba(8,16,36,0.75)]">
                Conectamos conhecimento operacional, tecnologia e estratégia para{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  estruturar decisões empresariais.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl drop-shadow-[0_2px_12px_rgba(8,16,36,0.7)]">
                A <strong className="font-semibold text-white">Mega Brasil Associados</strong> atua na
                organização de ambientes tecnológicos, governança de bases de
                dados e consultoria de sistemas para empresas e operações
                jurídicas que exigem rigor técnico, rastreabilidade e clareza
                gerencial.
              </p>

              <nav
                aria-label="Seções da página Sobre Nós"
                className="pt-4 flex flex-wrap items-center gap-2"
              >
                {QUICK_SECTIONS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-200 hover:text-gold-300 border border-white/15 hover:border-gold-400/50 bg-[#0C1933]/55 backdrop-blur-md transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </motion.div>

            {/* Diagrama Institucional com Brilho Metálico */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <LiquidMetalCard borderRadius="1.5rem" className="p-7 sm:p-9">
                <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/10">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-200">
                    Arquitetura Institucional
                  </span>
                  <span className="font-editorial italic text-sm text-gold-300">
                    Visão Integrada
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 250"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Diagrama de integração entre Conhecimento Operacional, Tecnologia e Estratégia"
                >
                  <circle cx="180" cy="125" r="96" stroke="#60A5FA" strokeOpacity="0.2" strokeDasharray="4 4" />
                  <circle cx="180" cy="125" r="62" stroke="#D4AF37" strokeOpacity="0.32" />
                  <line x1="72" y1="62" x2="180" y2="125" stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1.2" />
                  <line x1="288" y1="62" x2="180" y2="125" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.2" />
                  <line x1="180" y1="218" x2="180" y2="125" stroke="#34D399" strokeOpacity="0.5" strokeWidth="1.2" />

                  <rect x="16" y="34" width="114" height="44" rx="10" fill="#102142" stroke="#60A5FA" strokeOpacity="0.5" />
                  <text x="73" y="52" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="500" fontFamily="Manrope">
                    Base Operacional
                  </text>
                  <text x="73" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Manrope">
                    Conhecimento
                  </text>

                  <rect x="230" y="34" width="114" height="44" rx="10" fill="#102142" stroke="#D4AF37" strokeOpacity="0.6" />
                  <text x="287" y="52" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="500" fontFamily="Manrope">
                    Infraestrutura
                  </text>
                  <text x="287" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Manrope">
                    Tecnologia
                  </text>

                  <rect x="123" y="194" width="114" height="44" rx="10" fill="#102142" stroke="#34D399" strokeOpacity="0.55" />
                  <text x="180" y="212" textAnchor="middle" fill="#34D399" fontSize="9.5" fontWeight="500" fontFamily="Manrope">
                    Direcionamento
                  </text>
                  <text x="180" y="228" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Manrope">
                    Estratégia
                  </text>

                  <circle cx="180" cy="125" r="35" fill="#091326" stroke="#FDE047" strokeWidth="1.8" />
                  <text x="180" y="121" textAnchor="middle" fill="#FDE047" fontSize="9.5" fontWeight="600" fontFamily="Manrope">
                    Governança
                  </text>
                  <text x="180" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Manrope">
                    & Dados
                  </text>
                </svg>

                <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-medium">Sistemas · Processos · BI</span>
                  <span className="text-gold-300 font-medium">CNPJ 43.695.928/0001-40</span>
                </div>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 02 — QUEM SOMOS
      ====================================================================== */}
      <section id="quem-somos" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Quem Somos
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.12] drop-shadow">
                Engenharia de sistemas e dados traduzida em{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  clareza para a gestão.
                </span>
              </h2>

              <p className="text-base text-slate-100 leading-relaxed">
                Não é preciso dominar linguagem técnica ou arquitetura de banco
                de dados para compreender nosso trabalho: organizamos as
                ferramentas e as informações da sua empresa para que a equipe
                trabalhe sem atrito e a liderança decida com segurança.
              </p>

              <LiquidMetalCard className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-sm font-semibold text-white">
                  <Compass className="w-4 h-4 text-gold-300 shrink-0" />
                  <span>Eixos da nossa atuação institucional</span>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-200 border-t border-white/10 pt-4">
                  <li className="flex items-center justify-between">
                    <span className="text-slate-300">Segmento</span>
                    <span className="font-medium text-white">Tecnologia Empresarial & LegalTech</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-slate-300">Público atendido</span>
                    <span className="font-medium text-white">Empresas, Jurídicos & Escritórios</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-slate-300">Foco central</span>
                    <span className="font-medium text-gold-300">Sistemas, Saneamento & BI</span>
                  </li>
                </ul>
              </LiquidMetalCard>
            </div>

            <div className="lg:col-span-7 divide-y divide-white/15 border-t border-b border-white/15">
              {QUEM_SOMOS_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="py-8 sm:py-10 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-editorial italic text-base text-gold-300">
                      0{idx + 1}.
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-blue-200">
                      {item.question}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {item.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 03 — NOSSA HISTÓRIA
      ====================================================================== */}
      <section id="historia" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-16">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Nossa História
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
              Uma trajetória construída pela resolução de desafios concretos
            </h2>
            <p className="text-base text-slate-100 leading-relaxed">
              Nossa evolução acompanha o amadurecimento das demandas de gestão
              dos nossos clientes: da organização básica de registros à
              estruturação completa de inteligência analítica.
            </p>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l border-gold-400/40 space-y-12">
            {HISTORY_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.phase}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#0C1933] border-2 border-gold-400 shadow-[0_0_12px_rgba(250,204,21,0.55)]"
                />

                <LiquidMetalCard className="p-7 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                      {stage.phase}
                    </span>
                    {stage.period && (
                      <span className="text-xs font-medium px-3 py-1 rounded-full bg-steel-500/20 border border-steel-300/30 text-blue-200">
                        {stage.period}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">
                    {stage.title}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-100 leading-relaxed">
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-blue-200 mb-1.5">
                        Contexto e Necessidade
                      </span>
                      <p>{stage.context}</p>
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wider text-emeraldTech-400 mb-1.5">
                        Consolidação Técnica
                      </span>
                      <p>{stage.evolution}</p>
                    </div>
                  </div>

                  {stage.milestoneNote && (
                    <p className="mt-4 pt-4 border-t border-white/10 text-xs font-medium text-gold-300">
                      {stage.milestoneNote}
                    </p>
                  )}
                </LiquidMetalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 04 — NOSSO PROPÓSITO
      ====================================================================== */}
      <section id="proposito" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <LiquidMetalCard borderRadius="1.5rem" className="p-8 sm:p-12 lg:p-16">
            <div className="max-w-4xl space-y-6">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Nosso Propósito
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold text-white leading-[1.12]">
                Existimos para transformar ambientes operacionais fragmentados em{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  estruturas organizadas, inteligentes e previsíveis.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                Acreditamos que o verdadeiro valor da tecnologia empresarial está
                na cadeia lógica que ela sustenta: quando sistemas bem
                configurados geram organização, a operação ganha eficiência; com
                dados íntegros surge inteligência; e com inteligência a
                liderança formula estratégias que produzem resultados
                consistentes.
              </p>
            </div>

            <div className="mt-12 pt-10 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
              {PURPOSE_NEXUS.map((node, index) => (
                <LiquidMetalCard
                  key={node.label}
                  borderRadius="1rem"
                  wrapperClassName="h-full"
                  className="p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-editorial italic text-base text-gold-300">
                        {node.step}.
                      </span>
                      {index < PURPOSE_NEXUS.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-steel-300 hidden lg:block" />
                      )}
                    </div>
                    <h3 className="text-base font-semibold text-white mb-1.5">
                      {node.label}
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {node.description}
                    </p>
                  </div>
                </LiquidMetalCard>
              ))}
            </div>
          </LiquidMetalCard>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 05 — MISSÃO, VISÃO E VALORES
      ====================================================================== */}
      <section id="missao-valores" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Diretrizes Institucionais
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
              Missão, Visão e Princípios de Conduta
            </h2>
          </div>

          <div className="border-l-4 border-gold-400 pl-6 sm:pl-10 py-2 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
              Missão
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold text-white max-w-4xl leading-snug">
              Estruturar, implantar e sustentar soluções de tecnologia, gestão de
              sistemas e inteligência de dados para empresas e operações
              jurídicas, gerando organização operacional, segurança documental e
              clareza na tomada de decisão.
            </h3>
          </div>

          <LiquidMetalCard className="p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
                  Visão
                </span>
                <h3 className="text-2xl font-bold text-white">
                  Onde buscamos estar no mercado
                </h3>
              </div>
              <div className="lg:col-span-8 lg:border-l lg:border-white/15 lg:pl-8">
                <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                  Ser reconhecida como referência técnica e consultiva em
                  arquitetura de sistemas, saneamento de dados e inteligência
                  gerencial, destacando-se pela seriedade na execução, pela
                  proximidade com cada cliente e pela solidez das entregas.
                </p>
              </div>
            </div>
          </LiquidMetalCard>

          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emeraldTech-400">
                  Valores e Princípios
                </span>
                <h3 className="text-2xl font-bold text-white mt-1">
                  Critérios que orientam nossas decisões e relacionamentos
                </h3>
              </div>
              <p className="text-xs text-slate-300 max-w-md">
                Compromissos práticos adotados pela equipe técnica e consultiva
                na condução de cada projeto.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CORE_VALUES.map((val, idx) => (
                <LiquidMetalCard
                  key={val.title}
                  wrapperClassName="h-full"
                  className="p-6 space-y-2"
                >
                  <span className="font-editorial italic text-base text-gold-300">
                    0{idx + 1}.
                  </span>
                  <h4 className="text-base font-semibold text-white">
                    {val.title}
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {val.description}
                  </p>
                </LiquidMetalCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 06 — NOSSA FILOSOFIA DE TRABALHO
      ====================================================================== */}
      <section id="filosofia" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-14">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Nossa Filosofia de Trabalho
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight drop-shadow">
              Tecnologia não se implanta por tendência, mas para resolver uma
              necessidade real.
            </h2>
            <p className="text-base text-slate-100 leading-relaxed">
              Adotar uma ferramenta moderna sem revisar processos ou higienizar
              dados apenas automatiza o retrabalho. Por isso, nossa atuação
              obedece a cinco princípios inegociáveis:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Princípios da filosofia de trabalho">
              {PHILOSOPHY_PRINCIPLES.map((item, idx) => {
                const isSelected = idx === activePhilosophy;
                return (
                  <button
                    key={item.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActivePhilosophy(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#102245]/95 border-gold-400/80 shadow-[0_0_24px_rgba(250,204,21,0.18)]'
                        : 'bg-[#0C1933]/60 border-white/15 hover:border-steel-300/60'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-editorial italic text-base px-2.5 py-0.5 rounded-md ${
                          isSelected
                            ? 'bg-gold-400/20 text-gold-300 border border-gold-400/40'
                            : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="font-semibold text-base text-white">
                        {item.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected ? 'text-gold-300 translate-x-0.5' : 'text-slate-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <LiquidMetalCard
                borderRadius="1.5rem"
                wrapperClassName="h-full"
                className="p-8 sm:p-11 flex flex-col justify-between space-y-8"
              >
                <div role="tabpanel" className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                      Princípio {currentPrinciple.number} de 05
                    </span>
                    <span className="text-xs font-medium text-blue-200">
                      Disciplina Operacional
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-white">
                    {currentPrinciple.title}
                  </h3>

                  <p className="text-lg font-medium text-blue-200">
                    {currentPrinciple.summary}
                  </p>

                  <p className="text-base text-slate-100 leading-relaxed">
                    {currentPrinciple.detail}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/15 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emeraldTech-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-emeraldTech-400">
                      Aplicação prática no projeto
                    </span>
                    <p className="text-sm text-white mt-0.5">
                      {currentPrinciple.practicalImpact}
                    </p>
                  </div>
                </div>
              </LiquidMetalCard>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 07 — COMO TRABALHAMOS
      ====================================================================== */}
      <section id="como-trabalhamos" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Como Trabalhamos
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
                A jornada de condução de um projeto técnico
              </h2>
              <p className="text-base text-slate-100 leading-relaxed">
                Cada operação possui características, prazos e prioridades
                próprias. Nossa metodologia organiza a execução em sete marcos
                adaptáveis à realidade de cada demanda.
              </p>
            </div>

            <Link
              to="/metodologia"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-white transition-colors shrink-0"
            >
              Ver detalhamento da metodologia
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4">
            {WORK_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="h-full"
              >
                <LiquidMetalCard
                  borderRadius="1rem"
                  wrapperClassName="h-full"
                  className="p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-editorial italic text-base text-gold-300">
                        {stage.step}.
                      </span>
                      <span className="h-[1px] flex-1 mx-2 bg-gradient-to-r from-gold-400/50 to-transparent" />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2">
                      {stage.name}
                    </h3>
                    <p className="text-xs text-slate-200 leading-relaxed">
                      {stage.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                      Entrega
                    </span>
                    <span className="text-xs text-white font-medium">
                      {stage.deliverable}
                    </span>
                  </div>
                </LiquidMetalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 08 — NOSSA ESPECIALIZAÇÃO
      ====================================================================== */}
      <section id="especializacao" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Nossa Especialização
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
                Competências complementares que sustentam a operação
              </h2>
              <p className="text-base text-slate-100 leading-relaxed">
                Nossas frentes de conhecimento atuam de forma integrada: da
                estruturação de sistemas e saneamento cadastral até a leitura
                analítica de indicadores.
              </p>
            </div>

            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400/55 bg-[#0C1933]/60 backdrop-blur-md text-xs font-semibold text-gold-300 hover:border-gold-300 transition-colors shrink-0"
            >
              Explorar página de Serviços
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SPECIALIZATION_AREAS.map((area) => {
                const active = area.id === selectedSpecId;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelectedSpecId(area.id)}
                    className={`text-left p-5 rounded-2xl border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#102245]/95 border-gold-400/85 shadow-[0_0_22px_rgba(250,204,21,0.18)]'
                        : 'bg-[#0C1933]/60 border-white/15 hover:border-steel-300/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-editorial italic text-sm text-gold-300">
                        {area.code}.
                      </span>
                      <span className="text-[11px] font-medium text-blue-200">
                        {area.roleInEcosystem}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-white">
                      {area.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <LiquidMetalCard borderRadius="1.5rem" className="p-8 space-y-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-editorial italic text-base px-3 py-0.5 rounded-full bg-steel-500/20 border border-steel-300/35 text-blue-200">
                    Área {currentSpec.code}
                  </span>
                  <span className="text-xs font-medium text-gold-300 text-right">
                    {currentSpec.roleInEcosystem}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {currentSpec.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {currentSpec.description}
                </p>

                <div className="pt-4 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-slate-300">
                    Integrada às demais frentes técnicas
                  </span>
                  <Link
                    to={currentSpec.serviceAnchor}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-gold-300 hover:text-white transition-colors"
                  >
                    Ver em Serviços
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </LiquidMetalCard>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 09 — NOSSO RELACIONAMENTO COM OS CLIENTES
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Relacionamento com Clientes
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight drop-shadow">
                Parceria pautada por clareza, escuta e respeito à realidade de
                cada operação
              </h2>
              <p className="text-base text-slate-100 leading-relaxed">
                Cada organização possui histórico, equipe e ritmo próprios. Não
                trabalhamos com promessas genéricas nem receitas padronizadas:
                construímos soluções aderentes ao contexto real de cada cliente,
                mantendo transparência sobre prazos, etapas e responsabilidades.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {CLIENT_RELATIONSHIP_PILLARS.map((pillar) => (
                <LiquidMetalCard
                  key={pillar.title}
                  wrapperClassName="h-full"
                  className="p-6 space-y-2"
                >
                  <h3 className="text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {pillar.description}
                  </p>
                </LiquidMetalCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 10 — NOSSA FORMA DE ATUAÇÃO
      ====================================================================== */}
      <section id="atuacao" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 mb-14">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              <span className="w-6 h-[1.5px] bg-gold-400" />
              Nossa Forma de Atuação
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
              Formatos de atendimento adaptados à natureza de cada projeto
            </h2>
            <p className="text-base text-slate-100 leading-relaxed">
              Combinamos condução remota estruturada e presença técnica em campo
              conforme a complexidade da implantação, o perfil da equipe e a
              necessidade de acompanhamento local nas instalações do cliente.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENGAGEMENT_MODES.map((item) => (
              <LiquidMetalCard
                key={item.title}
                wrapperClassName="h-full"
                className="p-7 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border border-gold-400/40 bg-gold-400/10 text-gold-300">
                    <MapPin className="w-3 h-3" />
                    {item.mode}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 11 — CULTURA TÉCNICA E COLABORAÇÃO
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <LiquidMetalCard borderRadius="1.5rem" className="p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  <span className="w-6 h-[1.5px] bg-gold-400" />
                  Cultura Técnica e Colaboração
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Atuação integrada entre especialistas de sistemas, dados e
                  processos
                </h2>
                <p className="text-base text-slate-100 leading-relaxed">
                  Nossos projetos são conduzidos de forma colaborativa por
                  profissionais que combinam visão analítica, domínio de
                  arquitetura de sistemas e compreensão das rotinas
                  administrativas e jurídicas dos clientes.
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Valorizamos a troca técnica contínua, a documentação clara das
                  decisões e o trabalho conjunto com os responsáveis internos de
                  cada empresa para que o conhecimento permaneça consolidado na
                  operação.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="p-6 rounded-2xl border border-steel-300/35 bg-[#102142]/80 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-steel-500/20 text-steel-300 shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Arquitetura e Sustentação de Sistemas
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                      Foco em parametrização coerente, segurança de acesso e
                      estabilidade operacional no uso diário.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-gold-400/40 bg-[#102142]/80 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-gold-500/20 text-gold-300 shrink-0">
                    <Database className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Engenharia e Governança de Dados
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                      Rigor na higienização cadastral, migração entre plataformas
                      e modelagem de indicadores gerenciais.
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-emeraldTech-400/35 bg-[#102142]/80 flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-emeraldTech-500/20 text-emeraldTech-400 shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Consultoria de Processos e Capacitação
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                      Alinhamento próximo com gestores e usuários para assegurar
                      adoção prática e continuidade operacional.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 12 — DIFERENCIAIS
      ====================================================================== */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Diferenciais
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight drop-shadow">
                Fundamentos que sustentam a relevância do nosso trabalho
              </h2>
              <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                Cada entrega é conduzida sob critérios técnicos claros,
                priorizando consistência operacional e clareza para quem gerencia
                o negócio.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-t border-b border-white/15">
              {ABOUT_DIFFERENTIALS.map((item) => (
                <div
                  key={item.code}
                  className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-8"
                >
                  <span className="font-editorial italic text-base text-gold-300 shrink-0">
                    {item.code}.
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SEÇÃO 13 — CONVITE INSTITUCIONAL
      ====================================================================== */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <LiquidMetalCard
            borderRadius="1.5rem"
            className="p-10 sm:p-14 lg:p-16 overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                  <Workflow className="w-4 h-4" />
                  <span>Próximo Passo</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight">
                  Conheça o que podemos construir juntos.
                </h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Cada operação possui desafios próprios. Estamos preparados para
                  conversar, compreender suas necessidades e avaliar como a
                  tecnologia pode contribuir para o seu negócio.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/servicos"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-steel-300 bg-[#15284B]/70 rounded-full transition-colors"
                >
                  Conheça nossas soluções
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 shadow-lg rounded-full transition-all"
                >
                  Entre em contato
                  <ArrowUpRight className="w-4 h-4 text-gold-300" />
                </Link>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>
    </article>
  );
}

export default About;
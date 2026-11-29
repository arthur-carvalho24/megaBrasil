import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion,AnimatePresence, type Variants } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import {
  CONSULTING_SPLIT_IMAGE,
  HERO_CORPORATE_IMAGE,
  SERVICES_LIST,
  type ServiceItem,
} from '../data/servicesData';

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

export function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'Serviços | Mega Brasil Associados — Soluções em Sistemas e Dados';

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
      'Conheça as soluções da Mega Brasil Associados: Consultoria e Diagnóstico, Implantação de Sistemas, Suporte e Acompanhamento, Dados e Inteligência de Negócios, Migração e Treinamento.';

    setMetaTag('name', 'description', description);
    setMetaTag('property', 'og:title', 'Serviços | Mega Brasil Associados');
    setMetaTag('property', 'og:description', description);
    setMetaTag('property', 'og:type', 'website');
    setMetaTag('property', 'og:url', `${window.location.origin}/servicos`);

    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedService(null);
      }
    };
    if (selectedService) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedService]);

  return (
    <article className="relative bg-transparent text-slate-50">
      {/* =====================================================================
          1. HERO — APRESENTAÇÃO DOS SERVIÇOS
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
                  Nossas Soluções
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.09] text-white drop-shadow-[0_6px_26px_rgba(8,16,36,0.75)]">
                Soluções inteligentes para transformar{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  desafios em resultados.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-xl drop-shadow-[0_2px_12px_rgba(8,16,36,0.7)]">
                Conheça nossas soluções e descubra como podemos contribuir para
                otimizar processos, aprimorar operações e desenvolver resultados
                mais eficientes para o seu negócio.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#nossos-servicos"
                  className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg shadow-steel-600/35 transition-all hover:scale-[1.02]"
                >
                  Conheça nossas soluções
                  <ArrowDown className="w-4 h-4 text-gold-300" />
                </a>

                <Link
                  to="/metodologia"
                  className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-slate-100 hover:text-gold-300 transition-colors"
                >
                  Como conduzimos projetos
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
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
                      src={HERO_CORPORATE_IMAGE.url}
                      alt={HERO_CORPORATE_IMAGE.alt}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#091326]/85 via-[#091326]/15 to-transparent pointer-events-none" />

                  <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl border border-white/15 bg-[#091326]/80 backdrop-blur-md">
                    <div className="flex items-center gap-2.5 text-xs font-medium text-white">
                      <ShieldCheck className="w-4 h-4 text-gold-300 shrink-0" />
                      <span>Arquitetura de Sistemas, Dados & Business Intelligence</span>
                    </div>
                    <span className="font-editorial italic text-sm text-gold-300">
                      Atuação Consultiva
                    </span>
                  </div>
                </div>
              </LiquidMetalCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. APRESENTAÇÃO — COMO PODEMOS AJUDAR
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
                  <div className="aspect-[16/11] w-full overflow-hidden">
                    <img
                      src={CONSULTING_SPLIT_IMAGE.url}
                      alt={CONSULTING_SPLIT_IMAGE.alt}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#091326]/55 via-transparent to-transparent pointer-events-none" />
                </div>
              </LiquidMetalCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-6 order-1 lg:order-2 space-y-6"
            >
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Como Podemos Ajudar
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.13] drop-shadow">
                Mais do que serviços,{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  entregamos soluções.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                Cada empresa possui desafios, necessidades e objetivos próprios.
                Por isso, nosso trabalho busca compreender cada realidade e
                desenvolver soluções adequadas, combinando conhecimento,
                tecnologia e estratégia.
              </p>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                Em vez de aplicar pacotes genéricos, diagnosticamos os gargalos
                da operação, organizamos a base cadastral e estruturamos fluxos
                que dão autonomia à equipe e previsibilidade à gestão.
              </p>

              <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <span className="font-editorial italic text-base text-gold-300">
                    01.
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    Conhecimento
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Compreensão prática de rotinas empresariais e jurídicas.
                  </p>
                </div>

                <div>
                  <span className="font-editorial italic text-base text-gold-300">
                    02.
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    Tecnologia
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Sistemas configurados com rigor e dados íntegros na origem.
                  </p>
                </div>

                <div>
                  <span className="font-editorial italic text-base text-gold-300">
                    03.
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    Estratégia
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Indicadores claros para decisões seguras da diretoria.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. NOSSOS SERVIÇOS — CARDS PRINCIPAIS COM BRILHO METÁLICO
      ====================================================================== */}
      <section id="nossos-servicos" className="py-24 lg:py-32 border-b border-white/15 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Nossos Serviços
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-tight drop-shadow">
                Frentes especializadas para estruturar e evoluir sua operação
              </h2>
              <p className="text-base text-slate-100 leading-relaxed">
                Cada frente pode ser contratada de forma dedicada ou combinada
                em um projeto completo, conforme o momento e a maturidade
                tecnológica da sua organização.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES_LIST.map((service, idx) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
                className="h-full scroll-mt-28"
              >
                <LiquidMetalCard
                  borderRadius="1.25rem"
                  wrapperClassName="h-full"
                  className="group h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#091326]">
                      <img
                        src={service.imageUrl}
                        alt={service.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0C1933] via-[#0C1933]/20 to-transparent" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#091326]/80 backdrop-blur-md border border-white/15 text-blue-200">
                          {service.category}
                        </span>
                        <span className="w-8 h-8 rounded-full flex items-center justify-center font-editorial italic text-sm bg-[#091326]/85 backdrop-blur-md border border-gold-400/50 text-gold-300">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <div className="p-7 pb-5 space-y-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-gold-300 transition-colors">
                        {service.title}
                      </h3>

                      <p className="text-sm text-slate-100 leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <div className="pt-3 border-t border-white/10 space-y-2">
                        <span className="block text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                          O que ajuda a resolver
                        </span>
                        <ul className="space-y-1.5">
                          {service.problemsSolved.map((problem) => (
                            <li
                              key={problem}
                              className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emeraldTech-400 shrink-0 mt-0.5" />
                              <span>{problem}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="w-full inline-flex items-center justify-between px-5 py-3 rounded-xl border border-white/15 group-hover:border-gold-400/60 bg-[#102142]/70 group-hover:bg-gold-400/10 text-sm font-semibold text-white group-hover:text-gold-300 transition-all cursor-pointer"
                    >
                      <span>Saiba mais</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </LiquidMetalCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. CONVITE INSTITUCIONAL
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
                  <Layers className="w-4 h-4" />
                  <span>Atendimento Consultivo</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Não sabe por qual frente iniciar? Começamos pelo diagnóstico.
                </h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Conversamos com a sua equipe para entender o cenário atual dos
                  sistemas, identificar gargalos operacionais e indicar o plano
                  técnico mais adequado para a sua realidade.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/sobre"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-steel-300 bg-[#15284B]/70 rounded-full transition-colors"
                >
                  Conhecer a empresa
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 shadow-lg rounded-full transition-all"
                >
                  Solicitar conversa técnica
                  <ArrowUpRight className="w-4 h-4 text-gold-300" />
                </Link>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>

      {/* =====================================================================
          MODAL DETALHADO ("SAIBA MAIS" DE CADA SERVIÇO)
      ====================================================================== */}
      <AnimatePresence>
        {selectedService && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-service-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-[#060D1C]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-gold-400/45 bg-[#0C1933] shadow-2xl"
            >
              <div className="relative h-56 sm:h-64 w-full overflow-hidden">
                <img
                  src={selectedService.imageUrl}
                  alt={selectedService.imageAlt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1933] via-[#0C1933]/45 to-transparent" />

                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Fechar detalhes do serviço"
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-[#091326]/85 border border-white/20 text-slate-200 hover:text-white hover:border-gold-400 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-5 left-6 right-6 sm:left-8 sm:right-8">
                  <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-gold-300 mb-1">
                    {selectedService.category}
                  </span>
                  <h3
                    id="modal-service-title"
                    className="text-2xl sm:text-3xl font-bold text-white"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  {selectedService.fullDescription}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="p-5 rounded-2xl border border-white/10 bg-[#102142]/75 space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                      Desafios que solucionamos
                    </h4>
                    <ul className="space-y-2">
                      {selectedService.problemsSolved.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-emeraldTech-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-2xl border border-gold-400/25 bg-[#102142]/75 space-y-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gold-300">
                      Principais entregas técnicas
                    </h4>
                    <ul className="space-y-2">
                      {selectedService.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-200"
                        >
                          <Sparkles className="w-4 h-4 text-gold-300 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs text-slate-300">
                    Escopo adaptado à estrutura e rotina da sua operação.
                  </span>
                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedService(null)}
                      className="px-5 py-2.5 text-xs font-medium text-slate-300 hover:text-white border border-white/15 rounded-full transition-colors cursor-pointer"
                    >
                      Fechar
                    </button>
                    <Link
                      to="/contato"
                      onClick={() => setSelectedService(null)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg transition-all"
                    >
                      Conversar sobre esta solução
                      <ArrowUpRight className="w-4 h-4 text-gold-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default Services;
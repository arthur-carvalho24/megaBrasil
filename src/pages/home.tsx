import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';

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
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  Layers,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
} from 'lucide-react';
import { LiquidMetalCard } from '../components/ui/LiquidMetalCard';
import { HOME_SERVICES } from '../data/siteData';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Levantamento Técnico',
    description:
      'Mapeamos como o sistema é usado hoje, onde ocorrem falhas de cadastro e quais relatórios não fecham.',
  },
  {
    step: '02',
    title: 'Plano de Ajuste',
    description:
      'Definimos prioridades, cronograma e regras de negócio antes de mexer na base em produção.',
  },
  {
    step: '03',
    title: 'Configuração e Limpeza',
    description:
      'Parametrizamos fluxos, corrigimos duplicidades e preparamos o ambiente para operar sem retrabalho.',
  },
  {
    step: '04',
    title: 'Validação com a Equipe',
    description:
      'Testamos cada rotina junto aos usuários-chave para garantir aderência real ao dia a dia.',
  },
  {
    step: '05',
    title: 'Operação Assistida',
    description:
      'Acompanhamos a virada e entregamos painéis gerenciais prontos para o controle da diretoria.',
  },
];

const DIFFERENTIALS = [
  {
    title: 'Diagnóstico antes de qualquer alteração',
    description:
      'Não aplicamos soluções prontas. Primeiro identificamos a origem real do retrabalho ou da inconsistência nos dados.',
  },
  {
    title: 'Domínio de rotinas jurídicas e corporativas',
    description:
      'Conhecemos a exigência documental, os prazos e o rigor cadastral que escritórios e empresas precisam manter.',
  },
  {
    title: 'Dados limpos na origem, não só no relatório',
    description:
      'Estruturamos regras de preenchimento e validação para que o indicador gerencial nasça confiável.',
  },
  {
    title: 'Acompanhamento técnico próximo',
    description:
      'Trabalhamos lado a lado com a liderança e a equipe operacional até que o processo esteja estável.',
  },
];

export function Home() {
  return (
    <div className="bg-transparent">
      {/* 1. ABERTURA */}
      <section className="relative min-h-[85vh] flex flex-col justify-between border-b border-white/15">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 pt-16 pb-12 lg:pt-24 lg:pb-16 flex-1 flex flex-col justify-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-4xl mx-auto text-center space-y-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-gold-300/95">
              Mega Brasil Associados • Sistemas, Dados e Inteligência Gerencial
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-[62px] font-bold leading-[1.08] text-white drop-shadow-[0_6px_28px_rgba(8,16,36,0.75)]">
              Sistemas bem implantados e bases de dados confiáveis para{' '}
              <span className="font-editorial italic font-normal text-gold-300">
                operações que exigem precisão.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-100 leading-relaxed max-w-2xl mx-auto font-normal drop-shadow-[0_2px_16px_rgba(8,16,36,0.8)]">
              Ajudamos empresas e operações jurídicas a colocar seus sistemas em
              ordem, sanear cadastros antigos e transformar informações dispersas
              em indicadores claros para a tomada de decisão.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <Link
                to="/servicos"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 rounded-full shadow-lg shadow-steel-600/35 transition-all hover:scale-[1.02]"
              >
                Conhecer nossos serviços
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contato"
                className="inline-flex items-center gap-2.5 px-8 py-4 text-sm font-medium text-white border border-gold-400/75 hover:border-gold-300 bg-[#0C1933]/55 hover:bg-[#0C1933]/80 backdrop-blur-md rounded-full transition-all hover:scale-[1.02]"
              >
                Agendar reunião técnica
                <ArrowUpRight className="w-4 h-4 text-gold-300" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* 3 Pilares Inferiores */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="max-w-7xl mx-auto w-full px-6 lg:px-8 pb-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <LiquidMetalCard className="p-6 flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-steel-500/20 border border-steel-300/30 text-steel-300 shrink-0 mt-0.5">
                <Layers className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Implantação e Suporte
                </h2>
                <p className="text-xs text-slate-200 leading-relaxed mt-1">
                  Parametrização sob medida e sustentação contínua para o sistema
                  funcionar no ritmo da equipe.
                </p>
              </div>
            </LiquidMetalCard>

            <LiquidMetalCard className="p-6 flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-gold-500/20 border border-gold-400/35 text-gold-300 shrink-0 mt-0.5">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Saneamento e Integrações
                </h2>
                <p className="text-xs text-slate-200 leading-relaxed mt-1">
                  Limpeza de cadastros duplicados, migração segura de bases legadas
                  e conexão entre plataformas.
                </p>
              </div>
            </LiquidMetalCard>

            <LiquidMetalCard className="p-6 flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-emeraldTech-500/20 border border-emeraldTech-400/35 text-emeraldTech-400 shrink-0 mt-0.5">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-semibold text-white">
                  Painéis Gerenciais e BI
                </h2>
                <p className="text-xs text-slate-200 leading-relaxed mt-1">
                  Indicadores confiáveis para acompanhar carteira, prazos e
                  resultados sem depender de planilhas.
                </p>
              </div>
            </LiquidMetalCard>
          </div>
        </motion.div>
      </section>

      {/* 2. SOBRE A ATUAÇÃO */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
            <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Sobre a atuação
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white leading-[1.14] drop-shadow">
                Tecnologia organizada para resolver{' '}
                <span className="font-editorial italic font-normal text-gold-300">
                  problemas reais
                </span>{' '}
                da rotina.
              </h2>

              <p className="text-base text-slate-100 leading-relaxed">
                Muitas organizações investem em bons softwares, mas seguem presas
                a planilhas paralelas, cadastros incompletos e relatórios que
                não batem. Nosso papel é estruturar o ambiente tecnológico para
                que a operação tenha controle e previsibilidade.
              </p>

              <div className="pt-2">
                <Link
                  to="/sobre"
                  className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 hover:text-white transition-colors"
                >
                  Conhecer a Mega Brasil Associados
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <LiquidMetalCard className="p-7">
                <span className="font-mono text-xs uppercase tracking-wider text-steel-300">
                  Quem somos
                </span>
                <h3 className="text-xl font-semibold text-white mt-1.5 mb-2">
                  Consultoria especializada em sistemas corporativos e jurídicos
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  Atuamos lado a lado com gestores e equipes internas para
                  alinhar ferramentas de gestão às regras de negócio e à rotina
                  prática de cada setor.
                </p>
              </LiquidMetalCard>

              <LiquidMetalCard className="p-7">
                <span className="font-mono text-xs uppercase tracking-wider text-emeraldTech-400">
                  O que corrigimos
                </span>
                <h3 className="text-xl font-semibold text-white mt-1.5 mb-2">
                  Sistemas subutilizados, retrabalho manual e bases desencontradas
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  Eliminamos falhas de parametrização, duplicidades cadastrais e
                  a dependência de controles paralelos que comprometem a
                  segurança dos números apresentados à diretoria.
                </p>
              </LiquidMetalCard>

              <LiquidMetalCard className="p-7">
                <span className="font-mono text-xs uppercase tracking-wider text-gold-300">
                  Como trabalhamos
                </span>
                <h3 className="text-xl font-semibold text-white mt-1.5 mb-2">
                  Diagnóstico objetivo e entrega validada etapa por etapa
                </h3>
                <p className="text-sm text-slate-100 leading-relaxed">
                  Identificamos a causa do problema antes de propor qualquer
                  intervenção, conduzindo implantações, saneamentos e painéis de
                  BI com total transparência.
                </p>
              </LiquidMetalCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FRENTES DE SERVIÇO */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                O que fazemos
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
                Frentes de atendimento técnico
              </h2>
            </div>
            <Link
              to="/servicos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold-400/50 bg-[#0C1933]/55 backdrop-blur-md text-xs font-medium text-gold-300 hover:border-gold-300 transition-colors"
            >
              Ver todos os serviços
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {HOME_SERVICES.map((service) => (
              <LiquidMetalCard key={service.id} className="p-0">
                <Link
                  to={`/servicos#${service.id}`}
                  className="group p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 hover:bg-steel-500/10 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-6 lg:w-5/12">
                    <span className="font-mono text-sm font-medium text-gold-300 pt-1 sm:pt-0">
                      {service.code}
                    </span>
                    <div>
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-steel-300 mb-1">
                        {service.category}
                      </span>
                      <h3 className="text-xl font-semibold text-white group-hover:text-blue-200 transition-colors">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm text-slate-100 leading-relaxed lg:w-5/12">
                    {service.summary}
                  </p>

                  <div className="lg:w-2/12 flex lg:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 group-hover:text-gold-300 transition-colors">
                      Detalhes
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* 4. METODOLOGIA */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Como conduzimos os projetos
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow">
                Etapas claras do diagnóstico à entrega
              </h2>
            </div>
            <Link
              to="/metodologia"
              className="inline-flex items-center gap-2 text-sm font-medium text-steel-300 hover:text-gold-300 transition-colors"
            >
              Conhecer metodologia completa
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {METHODOLOGY_STEPS.map((item, idx) => (
              <LiquidMetalCard
                key={item.step}
                wrapperClassName="h-full"
                className="p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs px-3 py-1 rounded-full bg-steel-500/20 border border-gold-400/50 text-gold-300">
                      Etapa {item.step}
                    </span>
                    {idx === METHODOLOGY_STEPS.length - 1 && (
                      <ShieldCheck className="w-4 h-4 text-emeraldTech-400" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-100 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-300">
                  <span>Fase {item.step}</span>
                  <CheckCircle2
                    className={`w-3.5 h-3.5 ${
                      idx === METHODOLOGY_STEPS.length - 1
                        ? 'text-emeraldTech-400'
                        : 'text-gold-300/80'
                    }`}
                  />
                </div>
              </LiquidMetalCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DIFERENCIAIS */}
      <section className="py-24 lg:py-32 border-b border-white/15">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-mono uppercase tracking-[0.2em] text-gold-300">
                <span className="w-6 h-[1.5px] bg-gold-400" />
                Por que a Mega Brasil
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight drop-shadow">
                Critérios que sustentam a qualidade de cada entrega
              </h2>
              <p className="text-sm text-slate-100 leading-relaxed">
                Mais do que configurar telas, organizamos processos para que a
                tecnologia responda com segurança às demandas da operação.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {DIFFERENTIALS.map((diff, index) => (
                <LiquidMetalCard
                  key={diff.title}
                  wrapperClassName="h-full"
                  className="p-6 space-y-2"
                >
                  <span className="font-mono text-xs text-gold-300">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {diff.title}
                  </h3>
                  <p className="text-sm text-slate-100 leading-relaxed">
                    {diff.description}
                  </p>
                </LiquidMetalCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONVITE PARA CONVERSA */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <LiquidMetalCard
            borderRadius="1.5rem"
            className="p-10 sm:p-14 lg:p-16 overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-300">
                  Conversa inicial
                </p>
                <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight">
                  Precisa organizar seus sistemas ou dar confiabilidade aos seus
                  dados?
                </h2>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Apresente o cenário atual da sua empresa ou escritório. Nossa
                  equipe avalia a estrutura e indica o caminho técnico mais
                  adequado.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <Link
                  to="/sobre"
                  className="px-7 py-3.5 text-sm font-medium text-white border border-white/30 hover:border-steel-300 bg-[#15284B]/60 rounded-full transition-colors"
                >
                  Sobre a empresa
                </Link>
                <Link
                  to="/contato"
                  className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/50 shadow-lg rounded-full transition-all"
                >
                  Falar com a equipe
                  <ArrowUpRight className="w-4 h-4 text-gold-300" />
                </Link>
              </div>
            </div>
          </LiquidMetalCard>
        </div>
      </section>
    </div>
  );
}

export default Home;
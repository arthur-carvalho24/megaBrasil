import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, ShieldCheck } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Início', to: '/' },
  { label: 'Sobre nós', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Metodologia', to: '/metodologia' },
  { label: 'Atuação', to: '/atuacao' },
  { label: 'Contato', to: '/contato' },
];

const SERVICE_LINKS = [
  { label: 'Implantação e Sustentação', to: '/servicos' },
  { label: 'Saneamento e Integrações', to: '/servicos' },
  { label: 'Business Intelligence e BI', to: '/servicos' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/15 bg-[#091326]/80 backdrop-blur-xl text-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Coluna 1: Identidade Institucional e CNPJ */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="group inline-flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shrink-0 border-2 border-gold-400/75 bg-[#091326] shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                <img
                  src="/logomegabrasil.jpg"
                  alt="Mega Brasil Associados"
                  className="w-full h-full object-cover scale-105 transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-center">
                <span className="font-display font-bold text-2xl tracking-tight text-white leading-none">
                  Mega Brasil
                </span>
                <span className="font-semibold text-xs uppercase tracking-[0.26em] text-gold-300 leading-none mt-2">
                  Associados
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Arquitetura de sistemas, saneamento de bases de dados e
              inteligência gerencial para empresas e operações jurídicas.
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gold-400/30 bg-[#0E1C38]/80 text-xs font-medium text-slate-200">
              <ShieldCheck className="w-4 h-4 text-gold-300 shrink-0" />
              <span>CNPJ: 43.695.928/0001-40</span>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Navegação
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 3: Frentes Técnicas */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Frentes Técnicas
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm text-slate-300 hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna 4: Atendimento Oficial */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-300">
              Atendimento
            </h3>

            <div className="space-y-3.5">
              <a
                href="tel:+558331900110"
                className="group flex items-start gap-3 p-3 rounded-xl border border-white/10 bg-[#0E1C38]/60 hover:border-steel-300/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-steel-500/20 text-steel-300 shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-sm font-semibold text-white group-hover:text-blue-200 transition-colors">
                    (83) 3190-0110
                  </span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">
                    Telefone fixo · Atendimento comercial
                  </span>
                </div>
              </a>

              <a
                href="mailto:financeiro@megabrasilassociados.com.br"
                className="group flex items-start gap-3 p-3 rounded-xl border border-white/10 bg-[#0E1C38]/60 hover:border-gold-400/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-gold-500/20 text-gold-300 shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-white group-hover:text-gold-300 transition-colors break-all">
                    financeiro@megabrasilassociados.com.br
                  </span>
                  <span className="block text-[11px] text-slate-400 mt-0.5">
                    Contato institucional e financeiro
                  </span>
                </div>
              </a>
            </div>

            <div className="pt-1">
              <Link
                to="/contato"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:text-white transition-colors"
              >
                Enviar mensagem pelo formulário
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} Mega Brasil Associados. Todos os direitos reservados.
          </p>
          <p className="text-xs font-medium text-slate-400">
            CNPJ 43.695.928/0001-40
          </p>
        </div>
      </div>
    </footer>
  );
}
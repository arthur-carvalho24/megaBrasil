import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

const NAV_ITEMS = [
  { label: 'Início', to: '/' },
  { label: 'Sobre nós', to: '/sobre' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Metodologia', to: '/metodologia' },
  { label: 'Atuação', to: '/atuacao' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-2xl border border-white/15 bg-[#0C1933]/75 backdrop-blur-xl shadow-[0_12px_40px_rgba(6,13,28,0.55)] px-5 sm:px-7 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo e Letreiro */}
          <Link
            to="/"
            aria-label={COMPANY_INFO.name}
            className="inline-flex items-center gap-3 sm:gap-4 shrink-0 group focus:outline-none"
          >
            <img
              src={COMPANY_INFO.logoSymbol}
              alt=""
              aria-hidden="true"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <img
              src={COMPANY_INFO.logoWordmark}
              alt={COMPANY_INFO.name}
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain brightness-150 contrast-125 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            />
          </Link>

          {/* Menu Central Desktop */}
          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full border border-white/10 bg-[#081226]/65">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-steel-600/80 text-white border border-steel-300/40 shadow-sm'
                      : 'text-slate-200 hover:text-white hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA Desktop */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/contato"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-steel-600 to-steel-500 hover:from-steel-500 hover:to-steel-400 border border-steel-300/45 shadow-md shadow-steel-600/30 transition-all hover:scale-[1.02]"
            >
              Falar com Consultor
              <ArrowUpRight className="w-4 h-4 text-gold-300" />
            </Link>
          </div>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl border border-white/15 bg-white/5 text-white hover:border-gold-400/50 transition-colors"
            aria-label="Abrir menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-steel-600/70 text-white border border-steel-300/30'
                      : 'text-slate-200 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contato"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-steel-600 to-steel-500 border border-steel-300/40"
            >
              Falar com Consultor
              <ArrowUpRight className="w-4 h-4 text-gold-300" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
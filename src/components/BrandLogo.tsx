import { useId } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export function BrandLogo({ size = 'md', showTagline = true }: BrandLogoProps) {
  const uid = useId();
  const goldRingId = `gold-ring-${uid}`;
  const goldInnerId = `gold-inner-${uid}`;
  const navyCoreId = `navy-core-${uid}`;
  const blueRibbonId = `blue-ribbon-${uid}`;
  const silverRibbonId = `silver-ribbon-${uid}`;

  const dimensions = {
    sm: { icon: 'w-11 h-11', title: 'text-lg', sub: 'text-[10px]' },
    md: { icon: 'w-13 h-13 sm:w-14 sm:h-14', title: 'text-xl sm:text-[22px]', sub: 'text-[11px]' },
    lg: { icon: 'w-16 h-16', title: 'text-2xl', sub: 'text-xs' },
  }[size];

  return (
    <div className="group inline-flex items-center gap-3.5 select-none">
      {/* Emblema Vetorial SVG (Nitidez infinita) */}
      <div
        className={`relative shrink-0 ${dimensions.icon} transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_4px_14px_rgba(212,175,55,0.32)]"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={goldRingId} x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="35%" stopColor="#D4AF37" />
              <stop offset="70%" stopColor="#8C6514" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>

            <linearGradient id={goldInnerId} x1="100" y1="18" x2="20" y2="102" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FACC15" />
              <stop offset="50%" stopColor="#A17419" />
              <stop offset="100%" stopColor="#FEF08A" />
            </linearGradient>

            <radialGradient id={navyCoreId} cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="65%" stopColor="#0F1E3A" />
              <stop offset="100%" stopColor="#081124" />
            </radialGradient>

            <linearGradient id={blueRibbonId} x1="32" y1="36" x2="64" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>

            <linearGradient id={silverRibbonId} x1="56" y1="34" x2="90" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>
          </defs>

          {/* Anel Externo Dourado */}
          <circle cx="60" cy="60" r="57" fill="#091326" stroke={`url(#${goldRingId})`} strokeWidth="3.5" />

          {/* Núcleo Azul Profundo */}
          <circle cx="60" cy="60" r="50.5" fill={`url(#${navyCoreId})`} stroke={`url(#${goldInnerId})`} strokeWidth="1.6" />

          {/* Arco de Precisão Interno */}
          <circle
            cx="60"
            cy="60"
            r="44"
            stroke="#60A5FA"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 4"
          />

          {/* Monograma Arquitetônico "M" de Alta Leitura */}
          {/* Perna Esquerda + Diagonal Descendente (Azul Royal Metálico) */}
          <path
            d="M32 82V42C32 39.8 33.8 38 36 38H42.5C44.2 38 45.7 38.9 46.5 40.4L60 65.5L53.5 76.5L43 57V82H32Z"
            fill={`url(#${blueRibbonId})`}
          />

          {/* Diagonal Ascendente + Perna Direita (Prata / Branco Metálico) */}
          <path
            d="M60 65.5L73.5 40.4C74.3 38.9 75.8 38 77.5 38H84C86.2 38 88 39.8 88 42V82H77V57L64.5 79.5C62.5 83 57.5 83 55.5 79.5L53.5 76.5L60 65.5Z"
            fill={`url(#${silverRibbonId})`}
          />

          {/* Base de Sustentação Dourada */}
          <rect x="38" y="88" width="44" height="3.2" rx="1.6" fill={`url(#${goldRingId})`} />
        </svg>
      </div>

      {/* Tipografia Institucional Ampliada */}
      <div className="flex flex-col justify-center">
        <span
          className={`font-display font-bold tracking-tight text-white leading-none group-hover:text-blue-100 transition-colors ${dimensions.title}`}
        >
          Mega Brasil
        </span>
        {showTagline && (
          <span
            className={`font-mono font-semibold uppercase tracking-[0.28em] text-gold-300 leading-none mt-1.5 ${dimensions.sub}`}
          >
            Associados
          </span>
        )}
      </div>
    </div>
  );
}
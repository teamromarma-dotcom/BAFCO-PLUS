interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  textColor?: string;
  light?: boolean;
}

export function Logo({
  className = '',
  size = 'md',
  showText = true,
  textColor,
  light = false,
}: LogoProps) {
  const sizeMap = {
    sm: { icon: 32, text: 'text-lg', sub: 'text-[9px]' },
    md: { icon: 42, text: 'text-xl', sub: 'text-[10px]' },
    lg: { icon: 56, text: 'text-2xl', sub: 'text-xs' },
    xl: { icon: 72, text: 'text-3xl', sub: 'text-sm' },
  };

  const currentSize = sizeMap[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Official BAFCO PLUS "B+" Badge with Africa silhouette inside */}
      <svg
        width={currentSize.icon}
        height={currentSize.icon}
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 drop-shadow-md transition-transform hover:scale-105 duration-200"
        aria-label="Logo BAFCO PLUS"
      >
        <defs>
          <linearGradient id="bafcoBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#1E40AF" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Outer Rounded Container / Main B Shape */}
        {/* Letter 'B' base with rounded aesthetic */}
        <path
          d="M20 24 C20 18, 25 14, 32 14 H75 C95 14, 108 24, 108 44 C108 55, 101 64, 91 69 C104 74, 112 85, 112 102 C112 124, 96 136, 75 136 H32 C25 136, 20 132, 20 126 Z"
          fill="url(#bafcoBlue)"
          filter="url(#glow)"
        />

        {/* Stylized African Continent Silhouette nested seamlessly inside the B */}
        <path
          d="M 58 35
             C 65 33, 76 34, 82 38
             C 86 41, 88 47, 85 53
             C 82 57, 75 60, 77 65
             C 79 70, 83 74, 82 80
             C 81 85, 78 91, 75 97
             C 72 104, 69 112, 63 118
             C 60 121, 57 122, 56 117
             C 54 110, 52 101, 51 92
             C 50 86, 44 82, 42 76
             C 39 68, 38 58, 44 51
             C 48 46, 52 42, 54 37 Z"
          fill={light ? '#0B132B' : '#0F172A'}
          opacity="0.95"
        />

        {/* Small Island Madagascar accent */}
        <path
          d="M 86 96 C 88 94, 90 98, 89 104 C 88 108, 86 109, 85 106 Z"
          fill={light ? '#0B132B' : '#0F172A'}
          opacity="0.95"
        />

        {/* Glowing Benin / Cotonou gold origin dot on the map */}
        <circle cx="56" cy="67" r="2.8" fill="#F59E0B" />
        <circle cx="56" cy="67" r="5" stroke="#FBBF24" strokeWidth="1" opacity="0.75" />

        {/* Royal Blue Bold Plus '+' Sign beside the B */}
        <path
          d="M 125 62 H 137 V 74 H 149 V 86 H 137 V 98 H 125 V 86 H 113 V 74 H 125 Z"
          fill="url(#bafcoBlue)"
          filter="url(#glow)"
        />
      </svg>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1 leading-none">
            <span
              className={`font-black tracking-tight ${currentSize.text} ${
                textColor ? textColor : light ? 'text-white' : 'text-slate-900'
              }`}
            >
              BAFCO
            </span>
            <span className={`font-black tracking-tight ${currentSize.text} text-blue-600`}>
              PLUS
            </span>
          </div>
          <span
            className={`font-semibold tracking-wider uppercase text-blue-500 ${currentSize.sub} mt-0.5`}
          >
            Marketplace Africaine
          </span>
        </div>
      )}
    </div>
  );
}

import React from 'react';

interface IllustrationProps {
  kind:
    | 'hoang-thanh'
    | 'ho-tay'
    | 'long-bien'
    | 'cha-ca'
    | 'banh-cuon'
    | 'com-lang-vong'
    | 'ca-phe-trung';
  className?: string;
}

export const HeritageIllustration: React.FC<IllustrationProps> = ({ kind, className = '' }) => {
  switch (kind) {
    case 'hoang-thanh':
      return (
        <svg
          viewBox="0 0 400 300"
          className={`w-full h-full object-cover ${className}`}
          aria-label="Minh họa Đoan Môn Hoàng Thành Thăng Long"
        >
          <defs>
            <linearGradient id="htSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F5EBD8" />
              <stop offset="65%" stopColor="#EAD7B7" />
              <stop offset="100%" stopColor="#DFC69D" />
            </linearGradient>
          </defs>
          <rect width="400" height="300" fill="url(#htSky)" />
          <circle cx="315" cy="68" r="32" fill="#D97706" opacity="0.22" />
          <circle cx="315" cy="68" r="20" fill="#B45309" opacity="0.35" />
          {/* Distant trees */}
          <ellipse cx="48" cy="200" rx="45" ry="38" fill="#5F7152" opacity="0.55" />
          <ellipse cx="352" cy="196" rx="50" ry="42" fill="#5F7152" opacity="0.55" />
          {/* Courtyard */}
          <rect x="0" y="220" width="400" height="80" fill="#D7CAB5" />
          <line x1="0" y1="220" x2="400" y2="220" stroke="#9A8C74" strokeWidth="2" />
          <path d="M120 220 L80 300 M280 220 L320 300 M200 220 L200 300" stroke="#B7A991" strokeWidth="1.5" />
          {/* Citadel Wall */}
          <rect x="52" y="138" width="296" height="82" fill="#B68B59" stroke="#6D4C2D" strokeWidth="2" />
          <rect x="46" y="132" width="308" height="10" fill="#8C6239" />
          {/* 5 Arches */}
          <path d="M84 220 L84 186 A14 14 0 0 1 112 186 L112 220 Z" fill="#433021" />
          <path d="M128 220 L128 180 A16 16 0 0 1 160 180 L160 220 Z" fill="#433021" />
          <path d="M178 220 L178 168 A22 22 0 0 1 222 168 L222 220 Z" fill="#2F2015" />
          <path d="M240 220 L240 180 A16 16 0 0 1 272 180 L272 220 Z" fill="#433021" />
          <path d="M288 220 L288 186 A14 14 0 0 1 316 186 L316 220 Z" fill="#433021" />
          {/* Upper Pavilion */}
          <rect x="135" y="92" width="130" height="40" fill="#9E2A2B" stroke="#5E1919" strokeWidth="1.5" />
          <rect x="155" y="102" width="18" height="24" fill="#E6B86A" opacity="0.8" />
          <rect x="191" y="102" width="18" height="24" fill="#E6B86A" opacity="0.8" />
          <rect x="227" y="102" width="18" height="24" fill="#E6B86A" opacity="0.8" />
          {/* Curved Roofs */}
          <path d="M112 96 Q200 66 288 96 L272 104 L128 104 Z" fill="#7C2D12" />
          <path d="M126 76 Q200 48 274 76 L262 84 L138 84 Z" fill="#9A3412" />
          <circle cx="200" cy="54" r="4" fill="#D97706" />
        </svg>
      );

    case 'ho-tay':
      return (
        <svg
          viewBox="0 0 400 300"
          className={`w-full h-full object-cover ${className}`}
          aria-label="Minh họa Hồ Tây và Chùa Trấn Quốc"
        >
          <defs>
            <linearGradient id="wtSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBE5C8" />
              <stop offset="55%" stopColor="#F5B882" />
              <stop offset="100%" stopColor="#E48B61" />
            </linearGradient>
            <linearGradient id="wtWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A6E7A" />
              <stop offset="100%" stopColor="#26404A" />
            </linearGradient>
          </defs>
          <rect width="400" height="190" fill="url(#wtSky)" />
          <circle cx="115" cy="145" r="34" fill="#FDE68A" opacity="0.85" />
          <rect x="0" y="190" width="400" height="110" fill="url(#wtWater)" />
          {/* Water reflection */}
          <ellipse cx="115" cy="222" rx="45" ry="6" fill="#FDE68A" opacity="0.4" />
          <ellipse cx="115" cy="242" rx="30" ry="4" fill="#FDE68A" opacity="0.28" />
          {/* Peninsula */}
          <path d="M180 202 Q265 186 355 202 L380 218 L165 218 Z" fill="#44543D" />
          {/* Trees */}
          <circle cx="220" cy="176" r="24" fill="#3D5236" />
          <circle cx="315" cy="174" r="26" fill="#354A2E" />
          {/* 11-tier Bao Thap Stupa */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((tier) => {
            const w = 42 - tier * 3.4;
            const y = 178 - tier * 15;
            return (
              <g key={tier}>
                <rect
                  x={268 - w / 2}
                  y={y}
                  width={w}
                  height={13}
                  fill={tier % 2 === 0 ? '#9E2A2B' : '#B43E32'}
                  stroke="#5E1616"
                  strokeWidth="1"
                />
                <path
                  d={`M${268 - w / 2 - 4} ${y} L${268 + w / 2 + 4} ${y} L${268 + w / 2} ${y - 4} L${268 - w / 2} ${y - 4} Z`}
                  fill="#78201E"
                />
              </g>
            );
          })}
          <polygon points="268,42 262,58 274,58" fill="#D97706" />
          {/* Lotus leaves */}
          <ellipse cx="75" cy="255" rx="22" ry="6" fill="#2F5D46" />
          <ellipse cx="325" cy="268" rx="28" ry="7" fill="#2F5D46" />
          <path d="M70 253 Q75 240 80 253 Z" fill="#F472B6" />
        </svg>
      );

    case 'long-bien':
      return (
        <svg
          viewBox="0 0 400 300"
          className={`w-full h-full object-cover ${className}`}
          aria-label="Minh họa Cầu Long Biên bắc qua sông Hồng"
        >
          <defs>
            <linearGradient id="lbSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EFE5D5" />
              <stop offset="100%" stopColor="#F3D6B3" />
            </linearGradient>
          </defs>
          <rect width="400" height="205" fill="url(#lbSky)" />
          <circle cx="300" cy="82" r="28" fill="#EA580C" opacity="0.28" />
          {/* Red River */}
          <rect x="0" y="205" width="400" height="95" fill="#B56E52" />
          <path d="M20 232 Q90 226 160 232 M220 252 Q300 246 375 252" stroke="#D99B7E" strokeWidth="2" fill="none" opacity="0.5" />
          {/* Bridge Piers */}
          <rect x="78" y="170" width="22" height="105" fill="#78716C" stroke="#44403C" strokeWidth="1.5" />
          <rect x="190" y="170" width="24" height="105" fill="#78716C" stroke="#44403C" strokeWidth="1.5" />
          <rect x="302" y="170" width="22" height="105" fill="#78716C" stroke="#44403C" strokeWidth="1.5" />
          {/* Bridge Deck */}
          <rect x="0" y="166" width="400" height="8" fill="#3F3A36" />
          {/* Cantilever Truss Arches */}
          <path
            d="M0 166 Q45 122 89 96 Q145 130 202 96 Q258 130 313 96 Q356 122 400 166"
            fill="none"
            stroke="#4B443E"
            strokeWidth="4.5"
          />
          {[20, 45, 70, 89, 115, 145, 175, 202, 230, 258, 286, 313, 340, 370].map((x, idx) => (
            <line
              key={idx}
              x1={x}
              y1="166"
              x2={x + (idx % 2 === 0 ? 12 : -12)}
              y2={114 + (idx % 3) * 8}
              stroke="#575049"
              strokeWidth="2"
            />
          ))}
          {/* Silhouette train */}
          <rect x="135" y="152" width="52" height="14" rx="2" fill="#9E2A2B" />
          <rect x="192" y="152" width="46" height="14" rx="2" fill="#7F1D1D" />
        </svg>
      );

    case 'cha-ca':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full object-cover ${className}`} aria-label="Minh họa Chả Cá Lã Vọng">
          <rect width="400" height="300" fill="#F2E8D8" />
          <rect x="24" y="24" width="352" height="252" rx="16" fill="#E7D8C3" />
          {/* Cast iron pan */}
          <circle cx="200" cy="155" r="88" fill="#292524" stroke="#1C1917" strokeWidth="6" />
          <rect x="284" y="147" width="58" height="16" rx="8" fill="#292524" />
          <circle cx="200" cy="155" r="74" fill="#44403C" />
          {/* Golden turmeric fish chunks */}
          <rect x="150" y="122" width="34" height="24" rx="6" fill="#EAB308" stroke="#A16207" strokeWidth="2" />
          <rect x="196" y="114" width="38" height="26" rx="6" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
          <rect x="166" y="162" width="36" height="26" rx="6" fill="#EAB308" stroke="#A16207" strokeWidth="2" />
          <rect x="212" y="156" width="34" height="24" rx="6" fill="#CA8A04" stroke="#854D0E" strokeWidth="2" />
          {/* Dill & scallions */}
          <path d="M142 150 Q180 135 245 148 M155 182 Q200 172 252 190 M175 112 Q210 140 230 198" stroke="#15803D" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M148 135 Q195 152 248 132" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          {/* Roasted peanuts */}
          <circle cx="145" cy="170" r="4" fill="#FDE68A" />
          <circle cx="242" cy="138" r="4" fill="#FDE68A" />
          <circle cx="195" cy="195" r="4" fill="#FDE68A" />
          {/* Small bowl of mam tom */}
          <circle cx="78" cy="218" r="28" fill="#FAF7F2" stroke="#9A8C74" strokeWidth="2" />
          <circle cx="78" cy="218" r="19" fill="#7E22CE" opacity="0.65" />
          <circle cx="82" cy="215" r="5" fill="#EF4444" />
        </svg>
      );

    case 'banh-cuon':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full object-cover ${className}`} aria-label="Minh họa Bánh Cuốn Thanh Trì">
          <rect width="400" height="300" fill="#EFE7DA" />
          {/* Bat Trang ceramic plate */}
          <circle cx="195" cy="152" r="96" fill="#FAF7F2" stroke="#1E3A8A" strokeWidth="3" />
          <circle cx="195" cy="152" r="82" fill="none" stroke="#3B82F6" strokeWidth="1.5" strokeDasharray="4 4" />
          {/* Delicate translucent rice rolls */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${142 + i * 24}, ${112 + (i % 2) * 14}) rotate(-18)`}>
              <rect x="0" y="0" width="22" height="72" rx="10" fill="#F5F5F4" stroke="#D6D3D1" strokeWidth="1.5" />
              <ellipse cx="11" cy="36" rx="4" ry="18" fill="#A8A29E" opacity="0.45" />
            </g>
          ))}
          {/* Crispy fried shallots */}
          <circle cx="176" cy="140" r="3" fill="#B45309" />
          <circle cx="204" cy="158" r="3.5" fill="#92400E" />
          <circle cx="222" cy="134" r="3" fill="#B45309" />
          <circle cx="188" cy="176" r="3" fill="#92400E" />
          {/* Cha Que slices */}
          <path d="M236 168 L268 182 L254 202 L222 188 Z" fill="#FDE68A" stroke="#B45309" strokeWidth="2" />
          {/* Dipping bowl */}
          <circle cx="322" cy="212" r="32" fill="#FAF7F2" stroke="#1E3A8A" strokeWidth="2.5" />
          <circle cx="322" cy="212" r="24" fill="#F59E0B" opacity="0.7" />
          <circle cx="328" cy="208" r="4" fill="#DC2626" />
        </svg>
      );

    case 'com-lang-vong':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full object-cover ${className}`} aria-label="Minh họa Cốm Làng Vòng">
          <rect width="400" height="300" fill="#EDF0E6" />
          {/* Lotus leaf wrap */}
          <ellipse cx="200" cy="164" rx="112" ry="82" fill="#3F6212" />
          <ellipse cx="200" cy="160" rx="98" ry="70" fill="#4D7C0F" />
          <path d="M200 95 L200 225 M120 140 L280 180 M120 180 L280 140" stroke="#65A30D" strokeWidth="1.5" opacity="0.6" />
          {/* Young green rice flakes mound */}
          <ellipse cx="200" cy="156" rx="64" ry="44" fill="#A3E635" />
          <ellipse cx="195" cy="150" rx="54" ry="34" fill="#BEF264" />
          {/* Rice flake texture */}
          {Array.from({ length: 18 }).map((_, idx) => (
            <ellipse
              key={idx}
              cx={155 + (idx * 17) % 88}
              cy={132 + (idx * 13) % 44}
              rx="4"
              ry="2"
              transform={`rotate(${idx * 25} ${155 + (idx * 17) % 88} ${132 + (idx * 13) % 44})`}
              fill="#65A30D"
              opacity="0.7"
            />
          ))}
          {/* Pink lotus flower & bamboo tie */}
          <path d="M98 118 Q200 102 302 118" stroke="#D97706" strokeWidth="3" fill="none" />
          <circle cx="312" cy="86" r="18" fill="#F472B6" opacity="0.85" />
          <circle cx="312" cy="86" r="8" fill="#FACC15" />
        </svg>
      );

    case 'ca-phe-trung':
      return (
        <svg viewBox="0 0 400 300" className={`w-full h-full object-cover ${className}`} aria-label="Minh họa Cà Phê Trứng Giảng">
          <rect width="400" height="300" fill="#EFE4D6" />
          {/* Saucer / Warm water bowl */}
          <ellipse cx="200" cy="226" rx="92" ry="26" fill="#FAF7F2" stroke="#78716C" strokeWidth="2.5" />
          <ellipse cx="200" cy="220" rx="74" ry="18" fill="#E7E5E4" />
          {/* Glass body */}
          <path d="M148 92 L162 216 Q200 226 238 216 L252 92 Z" fill="#FFFFFF" opacity="0.6" stroke="#57534E" strokeWidth="2.5" />
          {/* Coffee base layer */}
          <path d="M158 164 L164 212 Q200 220 236 212 L242 164 Z" fill="#3B1E08" />
          {/* Creamy egg foam layer */}
          <path d="M150 98 L158 164 Q200 172 242 164 L250 98 Z" fill="#FDE68A" />
          <ellipse cx="200" cy="98" rx="50" ry="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" />
          {/* Cocoa dusting */}
          <ellipse cx="200" cy="98" rx="28" ry="6" fill="#78350F" opacity="0.45" />
          {/* Spoon */}
          <path d="M254 222 L298 192" stroke="#A8A29E" strokeWidth="5" strokeLinecap="round" />
          {/* Steam wisps */}
          <path d="M180 76 Q172 56 184 42 M212 72 Q222 54 210 38" stroke="#A8A29E" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );
  }
};

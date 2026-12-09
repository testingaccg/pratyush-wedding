import { motion } from 'framer-motion';

/**
 * Animated Bengali Alpona Mandala (traditional rice-paste & sindoor floor art).
 * Gently rotates and pulses.
 */
export function AlponaMandala({ className = 'h-64 w-64', opacity = 0.22, duration = 80 }) {
  const reduced = false;

  return (
    <motion.svg
      viewBox="0 0 240 240"
      className={`pointer-events-none select-none ${className}`}
      style={{ opacity, willChange: 'transform' }}
      fill="none"
      aria-hidden="true"
      animate={reduced ? undefined : { rotate: 360 }}
      transition={reduced ? undefined : { duration, repeat: Infinity, ease: 'linear' }}
    >
      {/* Outer scalloped rice-paste ring */}
      <circle cx="120" cy="120" r="112" stroke="#C59B38" strokeWidth="0.9" strokeDasharray="3 5" />
      <circle cx="120" cy="120" r="102" stroke="#A61C24" strokeWidth="1.1" />

      {/* 16 outer kolka (paisley/mango) petals */}
      {Array.from({ length: 16 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 22.5} 120 120)`}>
          <path
            d="M120 18 C127 28, 129 40, 120 48 C111 40, 113 28, 120 18 Z"
            fill="#A61C24"
            fillOpacity="0.1"
            stroke="#A61C24"
            strokeWidth="0.9"
          />
          <circle cx="120" cy="12" r="1.8" fill="#C59B38" />
        </g>
      ))}

      {/* Middle dashed alpona ring */}
      <circle cx="120" cy="120" r="70" stroke="#C59B38" strokeWidth="1" strokeDasharray="2 3" />

      {/* 8 inner lotus petals */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={`inner-${i}`} transform={`rotate(${i * 45} 120 120)`}>
          <path
            d="M120 52 C131 68, 131 86, 120 96 C109 86, 109 68, 120 52 Z"
            fill="#E6CA7E"
            fillOpacity="0.22"
            stroke="#C59B38"
            strokeWidth="1.1"
          />
          <circle cx="120" cy="76" r="2" fill="#A61C24" />
        </g>
      ))}

      {/* Innermost bindu & sindoor ring */}
      <circle cx="120" cy="120" r="24" stroke="#A61C24" strokeWidth="1.1" fill="#FAF7F2" fillOpacity="0.4" />
      <circle cx="120" cy="120" r="16" stroke="#C59B38" strokeWidth="0.8" strokeDasharray="2 2" />
      <circle cx="120" cy="120" r="5" fill="#A61C24" />
    </motion.svg>
  );
}

/**
 * Traditional Bengali Topor (Groom's shola-pith crown) & Mukut (Bride's crown)
 * flanking a Mangalik Paan Pata (betel leaf) & Shankha (conch shell).
 */
export function ToporMukutEmblem({ className = 'h-16 w-44' }) {
  const reduced = false;

  return (
    <motion.svg
      viewBox="0 0 220 76"
      className={className}
      fill="none"
      aria-hidden="true"
      initial={reduced ? undefined : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Left: Groom's Topor */}
      <g transform="translate(26, 8)">
        <path
          d="M28 8 L33 20 L42 36 L44 50 H12 L14 36 L23 20 Z"
          fill="#FAF7F2"
          stroke="#C59B38"
          strokeWidth="1.3"
        />
        <path d="M12 50 Q28 55 44 50" stroke="#A61C24" strokeWidth="1.8" />
        <path d="M16 38 H40 M19 28 H37" stroke="#C59B38" strokeWidth="0.8" strokeDasharray="2 2" />
        <circle cx="28" cy="6" r="2.5" fill="#A61C24" />
        <path d="M28 10 V18" stroke="#C59B38" strokeWidth="1" />
        {/* Kodom/floral side tassel */}
        <circle cx="10" cy="48" r="2.2" fill="#E6CA7E" stroke="#C59B38" strokeWidth="0.6" />
        <circle cx="46" cy="48" r="2.2" fill="#E6CA7E" stroke="#C59B38" strokeWidth="0.6" />
      </g>

      {/* Centre: Sacred Paan Pata (Betel Leaf) & Sindoor Bindu */}
      <motion.g
        transform="translate(88, 10)"
        animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
        transition={reduced ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M22 4 C10 14, 4 28, 8 42 C11 52, 22 56, 22 56 C22 56, 33 52, 36 42 C40 28, 34 14, 22 4 Z"
          fill="#2D6A4F"
          fillOpacity="0.16"
          stroke="#2D6A4F"
          strokeWidth="1.2"
        />
        <path d="M22 8 V54" stroke="#2D6A4F" strokeWidth="0.8" opacity="0.7" />
        <path d="M22 24 Q14 28 11 33 M22 24 Q30 28 33 33 M22 36 Q15 40 13 44 M22 36 Q29 40 31 44" stroke="#2D6A4F" strokeWidth="0.6" opacity="0.6" />
        <circle cx="22" cy="30" r="4" fill="#A61C24" />
        <circle cx="22" cy="30" r="1.4" fill="#E6CA7E" />
      </motion.g>

      {/* Right: Bride's Mukut */}
      <g transform="translate(138, 12)">
        <path
          d="M12 46 C12 30, 18 18, 28 14 C38 18, 44 30, 44 46 Z"
          fill="#FAF7F2"
          stroke="#C59B38"
          strokeWidth="1.3"
        />
        <path d="M10 46 Q28 52 46 46" stroke="#A61C24" strokeWidth="1.8" />
        <path d="M16 36 Q28 24 40 36" stroke="#C59B38" strokeWidth="0.9" />
        <circle cx="28" cy="11" r="2.6" fill="#A61C24" />
        <circle cx="20" cy="22" r="1.4" fill="#C59B38" />
        <circle cx="36" cy="22" r="1.4" fill="#C59B38" />
      </g>

      {/* Connecting golden filigree */}
      <path d="M74 42 Q82 38 88 42 M132 42 Q138 38 146 42" stroke="#C59B38" strokeWidth="0.9" strokeDasharray="2 2" />
    </motion.svg>
  );
}

/**
 * Editorial Bengali Bor & Kone (Sayanee & Pratyush) watermark artwork
 * framed by an Alpona lotus halo & Paan Pata motifs (zero candles/architecture).
 */
export function BengaliCoupleWatermark({ className = 'h-full w-full' }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-ivory via-cream/70 to-ivory ${className}`}>
      {/* Soft rotating Alpona halo behind the couple */}
      <AlponaMandala
        className="absolute h-[112%] w-[112%]"
        opacity={0.18}
        duration={90}
      />

      <svg viewBox="0 0 320 400" className="relative z-10 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="coupleHaloGlow" cx="50%" cy="48%" r="46%">
            <stop offset="0%" stopColor="#E6CA7E" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#FAF7F2" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine-art double hairline frame */}
        <rect x="14" y="14" width="292" height="372" rx="146" fill="url(#coupleHaloGlow)" stroke="#C59B38" strokeOpacity="0.45" strokeWidth="1" />
        <rect x="22" y="22" width="276" height="356" rx="138" fill="none" stroke="#A61C24" strokeOpacity="0.22" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Top Shubho Swastika / Lotus flourish */}
        <g transform="translate(160, 48)">
          <path d="M 0 -14 C 6 -6, 6 4, 0 10 C -6 4, -6 -6, 0 -14 Z" fill="#A61C24" fillOpacity="0.16" stroke="#C59B38" strokeWidth="1" />
          <path d="M -12 -3 C -6 -2, -2 2, 0 8 C -6 8, -11 4, -12 -3 Z" fill="#E6CA7E" fillOpacity="0.25" stroke="#C59B38" strokeWidth="0.9" />
          <path d="M 12 -3 C 6 -2, 2 2, 0 8 C 6 8, 11 4, 12 -3 Z" fill="#E6CA7E" fillOpacity="0.25" stroke="#C59B38" strokeWidth="0.9" />
          <circle cx="0" cy="-16" r="2.2" fill="#A61C24" fillOpacity="0.65" />
        </g>

        {/* Left: Bengali Bride (Kone — Mukut, Chandan, Banarasi Drape & Veil) */}
        <g transform="translate(18, 28)" opacity="0.88">
          {/* Crimson silk veil / Lajja Bastra */}
          <path d="M 52 285 C 50 185, 76 112, 108 104 C 138 112, 160 185, 162 285 Z" fill="#A61C24" fillOpacity="0.14" stroke="#A61C24" strokeOpacity="0.55" strokeWidth="1.3" />
          <path d="M 58 282 C 62 190, 82 122, 108 114 C 132 122, 152 190, 154 282" fill="none" stroke="#C59B38" strokeWidth="1.4" strokeDasharray="2.5 2.5" />

          {/* Bridal Banarasi Silhouette & Gold Garland */}
          <path d="M 60 288 C 62 225, 154 225, 156 288 Z" fill="#A61C24" fillOpacity="0.24" stroke="#A61C24" strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M 78 236 Q 108 264 138 236" fill="none" stroke="#C59B38" strokeWidth="2.4" />
          <path d="M 84 242 Q 108 268 132 242" fill="none" stroke="#FAF7F2" strokeWidth="1.1" strokeDasharray="2 3" />

          {/* Hair bun & Head */}
          <circle cx="108" cy="176" r="30" fill="#2A2320" fillOpacity="0.85" />
          <circle cx="108" cy="182" r="25" fill="#F6D8BE" stroke="#C59B38" strokeWidth="1.2" />

          {/* Traditional White Shola Mukut */}
          <path d="M 82 162 C 84 140, 94 126, 108 122 C 122 126, 132 140, 134 162 Z" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.4" />
          <path d="M 80 162 Q 108 168 136 162" stroke="#A61C24" strokeWidth="1.8" />
          <circle cx="108" cy="118" r="2.8" fill="#A61C24" />
          <path d="M 90 152 Q 108 136 126 152" fill="none" stroke="#C59B38" strokeWidth="0.9" />

          {/* Chandan dots, Sindoor bindi, Eyes & Nath */}
          <circle cx="108" cy="170" r="3" fill="#A61C24" />
          {[-11, -6, 6, 11].map((dx) => (
            <circle key={dx} cx={108 + dx} cy={167 + Math.abs(dx) * 0.22} r="1.2" fill="#FAF7F2" />
          ))}
          <path d="M 93 182 Q 98 185 103 182 M 113 182 Q 118 185 123 182" fill="none" stroke="#2A2320" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="116" cy="190" r="3.4" fill="none" stroke="#C59B38" strokeWidth="1.1" />
          <path d="M 101 196 Q 108 201 115 196" fill="none" stroke="#A61C24" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Right: Bengali Groom (Bor — Topor, Jor & Panjabi) */}
        <g transform="translate(88, 22)" opacity="0.88">
          {/* Ivory Panjabi & Crimson-Gold Jor Stole */}
          <path d="M 88 294 C 90 226, 182 226, 184 294 Z" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.4" />
          <path d="M 106 238 L 166 294" stroke="#A61C24" strokeOpacity="0.65" strokeWidth="8" strokeLinecap="round" />
          <path d="M 110 242 Q 136 266 162 242" fill="none" stroke="#C59B38" strokeWidth="2.2" />

          {/* Head & Hair */}
          <circle cx="136" cy="180" r="25" fill="#F2CEB0" stroke="#C59B38" strokeWidth="1.2" />
          <path d="M 111 174 C 111 154, 161 154, 161 174 C 151 163, 121 163, 111 174 Z" fill="#2A2320" fillOpacity="0.85" />

          {/* Conical Bengali Topor */}
          <path d="M 112 158 L 136 102 L 160 158 Z" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.5" />
          <ellipse cx="136" cy="158" rx="26" ry="5" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.4" />
          <path d="M 118 144 H 154 M 124 130 H 148" stroke="#C59B38" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="136" cy="99" r="3" fill="#A61C24" />
          <circle cx="110" cy="158" r="2.2" fill="#E6CA7E" stroke="#C59B38" strokeWidth="0.7" />
          <circle cx="162" cy="158" r="2.2" fill="#E6CA7E" stroke="#C59B38" strokeWidth="0.7" />

          {/* Eyes & Gentle Smile */}
          <circle cx="127" cy="182" r="2" fill="#2A2320" />
          <circle cx="145" cy="182" r="2" fill="#2A2320" />
          <path d="M 129 193 Q 136 198 143 193" fill="none" stroke="#781117" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Twin Paan Pata & Sacred Sindoor Dots Below */}
        <g transform="translate(160, 336)">
          <path d="M -24 -6 C -16 -18, -2 -18, 0 -4 C -6 6, -18 4, -24 -6 Z" fill="#2D6A4F" fillOpacity="0.16" stroke="#2D6A4F" strokeOpacity="0.55" strokeWidth="1" />
          <path d="M 24 -6 C 16 -18, 2 -18, 0 -4 C 6 6, 18 4, 24 -6 Z" fill="#2D6A4F" fillOpacity="0.16" stroke="#2D6A4F" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="0" cy="-4" r="3.2" fill="#A61C24" fillOpacity="0.7" />
        </g>

        <text
          x="160"
          y="366"
          textAnchor="middle"
          fill="#7D5E1B"
          fontFamily="Noto Serif Bengali, serif"
          fontSize="13"
          letterSpacing="1.2"
          opacity="0.85"
        >
          শুভদৃষ্টি · সায়নী ও প্রত্যূষ
        </text>
      </svg>
    </div>
  );
}

/**
 * Animated Shankha (Conch) icon for interactive blessings or headings.
 */
export function ShankhaIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path
        d="M6 21 C6 13, 12 6, 20 6 C24 6, 26 9, 26 12 C26 17, 21 22, 14 25 L8 26 Z"
        fill="#FAF7F2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 10 C15 11, 18 14, 19 19 M16 7 C19 9, 21 12, 22 16" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="21" cy="11" r="1.3" fill="#A61C24" />
    </svg>
  );
}

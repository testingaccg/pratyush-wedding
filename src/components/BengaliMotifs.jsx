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

      {/* Right: Bride's Mukut (tiered Bengali shola crown) */}
      <g transform="translate(138, 12)">
        <path
          d="M 10 46 L 8 34 L 16 38 L 20 22 L 24 30 L 28 12 L 32 30 L 36 22 L 40 38 L 48 34 L 46 46 Q 28 51 10 46 Z"
          fill="#FAF7F2"
          stroke="#C59B38"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M10 46 Q28 52 46 46" stroke="#A61C24" strokeWidth="1.8" />
        <path d="M14 42 Q21 33 28 40 Q35 33 42 42" stroke="#C59B38" strokeWidth="0.85" />
        <circle cx="28" cy="10" r="2.4" fill="#A61C24" />
        <circle cx="20" cy="20" r="1.4" fill="#C59B38" />
        <circle cx="36" cy="20" r="1.4" fill="#C59B38" />
        <circle cx="8" cy="33" r="1.2" fill="#A61C24" />
        <circle cx="48" cy="33" r="1.2" fill="#A61C24" />
      </g>

      {/* Connecting golden filigree */}
      <path d="M74 42 Q82 38 88 42 M132 42 Q138 38 146 42" stroke="#C59B38" strokeWidth="0.9" strokeDasharray="2 2" />
    </motion.svg>
  );
}

/**
 * Fine-art Kolkata Alpona / Kolka corner engraving for Biye Patro framing.
 */
export function AlponaCorner({ className = 'h-12 w-12' }) {
  return (
    <svg viewBox="0 0 64 64" className={`pointer-events-none select-none ${className}`} fill="none" aria-hidden="true">
      <path d="M 4 56 V 12 Q 4 4 12 4 H 56" stroke="#B88A2E" strokeWidth="1.2" />
      <path d="M 10 46 V 14 Q 10 10 14 10 H 46" stroke="#8E141C" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="2 2.5" />
      {/* Stylized Kolkata Kolka & lotus petal curve */}
      <path d="M 14 14 C 24 14, 30 18, 32 25 C 23 26, 16 22, 14 14 Z" fill="#E4C77B" fillOpacity="0.32" stroke="#B88A2E" strokeWidth="0.95" />
      <path d="M 14 14 C 14 24, 18 30, 25 32 C 26 23, 22 16, 14 14 Z" fill="#8E141C" fillOpacity="0.14" stroke="#8E141C" strokeOpacity="0.55" strokeWidth="0.95" />
      <circle cx="13" cy="13" r="2.2" fill="#8E141C" fillOpacity="0.75" />
      <circle cx="38" cy="10" r="1.4" fill="#B88A2E" />
      <circle cx="10" cy="38" r="1.4" fill="#B88A2E" />
    </svg>
  );
}

/**
 * Editorial Bengali Bor & Kone (Sayanee & Pratyush) watermark artwork
 * framed by an Alpona lotus halo & Paan Pata motifs (zero candles/architecture).
 */
export function BengaliCoupleWatermark({ className = 'h-full w-full' }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F4E8D8] via-[#EEDEC8] to-[#F4E8D8] ${className}`}>
      {/* Soft rotating Alpona halo behind the couple */}
      <AlponaMandala
        className="absolute h-[112%] w-[112%]"
        opacity={0.2}
        duration={90}
      />

      <svg viewBox="0 0 320 400" className="relative z-10 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="coupleHaloGlow" cx="50%" cy="48%" r="46%">
            <stop offset="0%" stopColor="#E4C77B" stopOpacity="0.34" />
            <stop offset="65%" stopColor="#FBF6EE" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#F4E8D8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine-art double hairline frame */}
        <rect x="14" y="14" width="292" height="372" rx="146" fill="url(#coupleHaloGlow)" stroke="#B88A2E" strokeOpacity="0.55" strokeWidth="1" />
        <rect x="22" y="22" width="276" height="356" rx="138" fill="none" stroke="#8E141C" strokeOpacity="0.26" strokeWidth="0.9" strokeDasharray="3 4" />

        {/* Top Shubho Swastika / Lotus flourish */}
        <g transform="translate(160, 48)">
          <path d="M 0 -14 C 6 -6, 6 4, 0 10 C -6 4, -6 -6, 0 -14 Z" fill="#8E141C" fillOpacity="0.18" stroke="#B88A2E" strokeWidth="1" />
          <path d="M -12 -3 C -6 -2, -2 2, 0 8 C -6 8, -11 4, -12 -3 Z" fill="#E4C77B" fillOpacity="0.28" stroke="#B88A2E" strokeWidth="0.9" />
          <path d="M 12 -3 C 6 -2, 2 2, 0 8 C 6 8, 11 4, 12 -3 Z" fill="#E4C77B" fillOpacity="0.28" stroke="#B88A2E" strokeWidth="0.9" />
          <circle cx="0" cy="-16" r="2.2" fill="#8E141C" fillOpacity="0.7" />
        </g>

        {/* Left: Bengali Bride (Kone — Mukut, Chandan, Banarasi Drape & Veil) */}
        <g transform="translate(18, 28)" opacity="0.92">
          {/* Crimson silk veil / Lajja Bastra */}
          <path d="M 50 288 C 48 185, 76 112, 108 104 C 138 112, 164 185, 166 288 Z" fill="#8E141C" fillOpacity="0.16" stroke="#8E141C" strokeOpacity="0.6" strokeWidth="1.3" />
          <path d="M 56 285 C 60 190, 82 122, 108 114 C 132 122, 154 190, 158 285" fill="none" stroke="#B88A2E" strokeWidth="1.4" strokeDasharray="2.5 2.5" />

          {/* Bridal Banarasi Shoulders & Draped Garlands */}
          <path d="M 58 288 C 58 232, 78 214, 108 214 C 138 214, 158 232, 158 288 Z" fill="#8E141C" fillOpacity="0.26" stroke="#8E141C" strokeOpacity="0.75" strokeWidth="1.3" />
          <rect x="99" y="201" width="18" height="22" rx="7" fill="#F6D8BE" stroke="#B88A2E" strokeWidth="1" />
          <path d="M 94 215 Q 108 224 122 215" fill="none" stroke="#B88A2E" strokeWidth="1.6" />
          <path d="M 78 224 Q 108 256 138 224" fill="none" stroke="#B88A2E" strokeWidth="2.4" />
          <path d="M 85 230 Q 108 260 131 230" fill="none" stroke="#FBF6EE" strokeWidth="1.1" strokeDasharray="2 3" />

          {/* Hair bun & Head */}
          <circle cx="108" cy="176" r="30" fill="#2A2320" fillOpacity="0.88" />
          <circle cx="108" cy="182" r="25" fill="#F6D8BE" stroke="#B88A2E" strokeWidth="1.2" />

          {/* Traditional Bengali Shola Mukut (ornate tiered crown with central spire & side latkans) */}
          <g>
            <path d="M 80 162 L 77 174 M 136 162 L 139 174" stroke="#B88A2E" strokeWidth="1" />
            <circle cx="77" cy="176" r="2.2" fill="#FBF6EE" stroke="#B88A2E" strokeWidth="0.9" />
            <circle cx="139" cy="176" r="2.2" fill="#FBF6EE" stroke="#B88A2E" strokeWidth="0.9" />
            <path
              d="M 80 161 L 78 148 L 88 152 L 94 134 L 101 143 L 108 119 L 115 143 L 122 134 L 128 152 L 138 148 L 136 161 Q 108 166 80 161 Z"
              fill="#FBF6EE"
              stroke="#B88A2E"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path d="M 86 157 Q 95 145 102 155 Q 108 140 114 155 Q 121 145 130 157" fill="none" stroke="#B88A2E" strokeWidth="0.85" />
            <path d="M 80 161 Q 108 167 136 161" fill="none" stroke="#8E141C" strokeWidth="1.9" />
            <circle cx="108" cy="117" r="2.6" fill="#8E141C" />
            <circle cx="94" cy="132" r="1.7" fill="#E4C77B" stroke="#B88A2E" strokeWidth="0.7" />
            <circle cx="122" cy="132" r="1.7" fill="#E4C77B" stroke="#B88A2E" strokeWidth="0.7" />
            <circle cx="78" cy="146" r="1.4" fill="#8E141C" />
            <circle cx="138" cy="146" r="1.4" fill="#8E141C" />
          </g>

          {/* Chandan dots, Sindoor bindi, Eyes & Nath */}
          <circle cx="108" cy="170" r="3" fill="#8E141C" />
          {[-11, -6, 6, 11].map((dx) => (
            <circle key={dx} cx={108 + dx} cy={167 + Math.abs(dx) * 0.22} r="1.2" fill="#FBF6EE" />
          ))}
          <path d="M 93 182 Q 98 185 103 182 M 113 182 Q 118 185 123 182" fill="none" stroke="#2A2320" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="116" cy="190" r="3.4" fill="none" stroke="#B88A2E" strokeWidth="1.1" />
          <path d="M 101 196 Q 108 201 115 196" fill="none" stroke="#8E141C" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Right: Bengali Groom (Bor — Topor, Jor & Panjabi) */}
        <g transform="translate(88, 22)" opacity="0.92">
          {/* Ivory Panjabi Shoulders, Neck & Crimson-Gold Jor Stole */}
          <path d="M 86 294 C 86 234, 106 216, 136 216 C 166 216, 186 234, 186 294 Z" fill="#FBF6EE" stroke="#B88A2E" strokeWidth="1.4" />
          <rect x="127" y="199" width="18" height="24" rx="7" fill="#F2CEB0" stroke="#B88A2E" strokeWidth="1" />
          <path d="M 122 216 Q 136 224 150 216" fill="none" stroke="#B88A2E" strokeWidth="1.5" />
          <path d="M 111 223 L 165 292" stroke="#8E141C" strokeOpacity="0.68" strokeWidth="8" strokeLinecap="round" />
          <path d="M 112 224 Q 136 254 160 224" fill="none" stroke="#B88A2E" strokeWidth="2.2" />

          {/* Head & Hair */}
          <circle cx="136" cy="180" r="25" fill="#F2CEB0" stroke="#B88A2E" strokeWidth="1.2" />
          <path d="M 111 174 C 111 154, 161 154, 161 174 C 151 163, 121 163, 111 174 Z" fill="#2A2320" fillOpacity="0.88" />

          {/* Conical Bengali Topor */}
          <path d="M 112 158 L 136 102 L 160 158 Z" fill="#FBF6EE" stroke="#B88A2E" strokeWidth="1.5" />
          <ellipse cx="136" cy="158" rx="26" ry="5" fill="#FBF6EE" stroke="#B88A2E" strokeWidth="1.4" />
          <path d="M 118 144 H 154 M 124 130 H 148" stroke="#B88A2E" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="136" cy="99" r="3" fill="#8E141C" />
          <circle cx="110" cy="158" r="2.2" fill="#E4C77B" stroke="#B88A2E" strokeWidth="0.7" />
          <circle cx="162" cy="158" r="2.2" fill="#E4C77B" stroke="#B88A2E" strokeWidth="0.7" />

          {/* Eyes & Gentle Smile */}
          <circle cx="127" cy="182" r="2" fill="#2A2320" />
          <circle cx="145" cy="182" r="2" fill="#2A2320" />
          <path d="M 129 193 Q 136 198 143 193" fill="none" stroke="#5E0B10" strokeWidth="1.3" strokeLinecap="round" />
        </g>

        {/* Twin Paan Pata & Sacred Sindoor Dots Below */}
        <g transform="translate(160, 336)">
          <path d="M -24 -6 C -16 -18, -2 -18, 0 -4 C -6 6, -18 4, -24 -6 Z" fill="#2D6A4F" fillOpacity="0.18" stroke="#2D6A4F" strokeOpacity="0.58" strokeWidth="1" />
          <path d="M 24 -6 C 16 -18, 2 -18, 0 -4 C 6 6, 18 4, 24 -6 Z" fill="#2D6A4F" fillOpacity="0.18" stroke="#2D6A4F" strokeOpacity="0.58" strokeWidth="1" />
          <circle cx="0" cy="-4" r="3.2" fill="#8E141C" fillOpacity="0.75" />
        </g>

        <text
          x="160"
          y="366"
          textAnchor="middle"
          fill="#735316"
          fontFamily="Noto Serif Bengali, serif"
          fontSize="13"
          letterSpacing="1.2"
          opacity="0.9"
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

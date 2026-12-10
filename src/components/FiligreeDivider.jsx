import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered self-drawing Bengali Alpona hairline dividers:
 * - 'lotus'  : Wide hairline stems with Central Lotus Mandala
 * - 'fish'   : Auspicious Jora Maach (Twin Fish) & Lotus
 * - 'kalash' : Sacred Kalash, Mango Leaves & Sweeping Zari Garland
 */
export default function FiligreeDivider({ variant = 'lotus' }) {
  if (variant === 'fish') {
    return (
      <div className="mx-auto flex max-w-xl items-center justify-center px-6 py-4" aria-hidden="true">
        <svg viewBox="0 0 460 110" className="h-20 w-full" fill="none">
          <motion.path
            d="M 16 55 L 72 55 M 388 55 L 444 55"
            stroke="#B88A2E"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.0, ease: EASE }}
          />
          <motion.path
            d="M 212 55 C 182 29, 138 29, 112 55 C 138 81, 182 81, 212 55 Z M 112 55 L 88 38 Q 98 55 88 72 Z"
            stroke="#8E141C"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          <motion.path
            d="M 248 55 C 278 29, 322 29, 348 55 C 322 81, 278 81, 248 55 Z M 348 55 L 372 38 Q 362 55 372 72 Z"
            stroke="#8E141C"
            strokeWidth="1.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, ease: EASE }}
          />
          <motion.path
            d="M 230 12 C 244 28, 244 46, 230 55 C 216 46, 216 28, 230 12 Z M 230 98 C 244 82, 244 64, 230 55 C 216 64, 216 82, 230 98 Z"
            stroke="#B88A2E"
            strokeWidth="1.3"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, delay: 0.25, ease: EASE }}
          />
          <circle cx="230" cy="55" r="3" fill="#8E141C" />
        </svg>
      </div>
    );
  }

  if (variant === 'kalash') {
    return (
      <div className="mx-auto flex max-w-2xl items-center justify-center px-6 py-4" aria-hidden="true">
        <svg viewBox="0 0 560 120" className="h-24 w-full" fill="none">
          {/* Wide sweeping Alpona side stems */}
          <motion.path
            d="M 218 62 L 18 62"
            stroke="#B88A2E"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          <motion.path
            d="M 342 62 L 542 62"
            stroke="#B88A2E"
            strokeOpacity="0.55"
            strokeWidth="0.9"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          <circle cx="14" cy="62" r="2" fill="#8E141C" fillOpacity="0.65" />
          <circle cx="546" cy="62" r="2" fill="#8E141C" fillOpacity="0.65" />
          <circle cx="88" cy="62" r="1.6" fill="#B88A2E" />
          <circle cx="472" cy="62" r="1.6" fill="#B88A2E" />

          <motion.path
            d="M 140 20 Q 210 50, 280 20 Q 350 50, 420 20"
            stroke="#B88A2E"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.78 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.2, ease: EASE }}
          />
          <motion.path
            d="M 256 58 C 238 74, 242 102, 262 110 L 298 110 C 318 102, 322 74, 304 58 Z"
            stroke="#8E141C"
            strokeWidth="1.6"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.9 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.3, delay: 0.15, ease: EASE }}
          />
          <motion.path
            d="M 254 58 L 306 58 M 260 50 L 300 50"
            stroke="#B88A2E"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          />
          <motion.path
            d="M 280 50 C 270 34, 290 34, 280 50 Z M 266 50 C 248 40, 252 28, 270 43 M 294 50 C 312 40, 308 28, 290 43"
            stroke="#246A3B"
            strokeWidth="1.4"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.85 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 0.35, ease: EASE }}
          />
          <circle cx="280" cy="84" r="7" stroke="#B88A2E" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  /* Default: 'lotus' */
  return (
    <div className="mx-auto flex max-w-2xl items-center justify-center px-6 py-4" aria-hidden="true">
      <svg viewBox="0 0 560 96" className="h-20 w-full" fill="none">
        {/* Outward self-drawing editorial Alpona hairlines */}
        <motion.path
          d="M 220 48 L 16 48"
          stroke="#B88A2E"
          strokeOpacity="0.58"
          strokeWidth="0.9"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, ease: EASE }}
        />
        <motion.path
          d="M 340 48 L 544 48"
          stroke="#B88A2E"
          strokeOpacity="0.58"
          strokeWidth="0.9"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.25, ease: EASE }}
        />
        {/* Kolka teardrop tendrils flanking the central lotus */}
        <motion.path
          d="M 116 48 Q 195 16 246 48 Q 195 80 116 48 Z"
          stroke="#B88A2E"
          strokeWidth="1"
          strokeOpacity="0.62"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, delay: 0.1, ease: EASE }}
        />
        <motion.path
          d="M 444 48 Q 365 16 314 48 Q 365 80 444 48 Z"
          stroke="#B88A2E"
          strokeWidth="1"
          strokeOpacity="0.62"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.15, delay: 0.1, ease: EASE }}
        />
        {/* End Kolka dots */}
        <circle cx="14" cy="48" r="2" fill="#8E141C" fillOpacity="0.65" />
        <circle cx="546" cy="48" r="2" fill="#8E141C" fillOpacity="0.65" />
        <circle cx="76" cy="48" r="1.5" fill="#B88A2E" />
        <circle cx="484" cy="48" r="1.5" fill="#B88A2E" />

        {/* Central Lotus Petals */}
        <motion.path
          d="M 280 16 C 294 34, 294 54, 280 68 C 266 54, 266 34, 280 16 Z"
          stroke="#8E141C"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.2, ease: EASE }}
        />
        <motion.path
          d="M 280 68 C 302 56, 314 38, 306 24 C 292 30, 284 46, 280 68 Z M 280 68 C 258 56, 246 38, 254 24 C 268 30, 276 46, 280 68 Z"
          stroke="#B88A2E"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
        />
        <motion.circle
          cx="280"
          cy="74"
          r="3.2"
          fill="#8E141C"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.5 }}
        />
      </svg>
    </div>
  );
}

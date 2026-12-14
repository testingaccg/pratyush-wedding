import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';
import { WEDDING_DATA } from '../data/weddingData';

const EASE = [0.22, 1, 0.36, 1];

/* 1. BORON · বরণ — Welcoming the Groom with the Ceremonial Boron Thali, Pradip & Tilak */
function BoronStage() {
  const [circles, setCircles] = useState(0);
  const [sweeping, setSweeping] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const bless = () => {
    if (sweeping) return;
    if (circles >= 3) {
      setCircles(0);
      soundEngine.playSoftTick();
      return;
    }
    const next = circles + 1;
    setSweeping(true);
    setCircles(next);
    if (next === 3) {
      soundEngine.playShankha();
      window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
      toast('বরণ · Boron blessings complete');
    } else {
      soundEngine.playKansaThali();
    }
    timerRef.current = setTimeout(() => setSweeping(false), 900);
  };

  const completed = circles === 3;

  return (
    <div className="flex flex-col items-center gap-5 py-2 sm:flex-row sm:justify-between">
      <div
        onClick={bless}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            bless();
          }
        }}
        aria-label={completed ? 'Replay Boron Thali welcome' : 'Welcome groom with Boron Thali'}
        className="relative flex h-44 w-full max-w-[256px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-kansa/35 bg-gradient-to-b from-ivory to-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-kansa sm:w-64"
      >
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-sm border border-kansa/30 bg-ivory/85 px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
          {circles === 0 ? 'Threshold · বরণ' : completed ? '3 / 3 · Welcomed' : `Aarti ${circles} / 3`}
        </span>

        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          {/* Sacred Pirhi threshold mat & Mangal Ghat (auspicious pot with mango leaves) on far left */}
          <ellipse cx="86" cy="153" rx="44" ry="5" fill="#C59B38" fillOpacity="0.24" stroke="#C59B38" strokeWidth="0.9" />
          <g transform="translate(26, 122)">
            <ellipse cx="10" cy="24" rx="9" ry="7" fill="#C85A32" stroke="#8F6D22" strokeWidth="1" />
            <ellipse cx="10" cy="17" rx="5.5" ry="2.2" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="0.8" />
            <path d="M 5 16 Q 2 9 7 11 M 15 16 Q 18 9 13 11 M 10 15 V 8" stroke="#2D6A4F" strokeWidth="1.3" strokeLinecap="round" />
            <circle cx="10" cy="14" r="3.2" fill="#8F6D22" />
          </g>

          {/* Golden Aarti blessing arc in front of Pratyush */}
          <motion.circle
            cx="106"
            cy="88"
            r="34"
            fill="none"
            stroke="#E6CA7E"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            animate={{ opacity: sweeping ? 0.85 : circles > 0 ? 0.4 : 0.14, scale: sweeping ? 1.06 : 1 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ transformOrigin: '106px 88px' }}
          />

          {/* Pratyush standing at the threshold */}
          <g transform="translate(-34, 0)">
            <path d="M 88 154 C 88 122, 102 113, 120 113 C 138 113, 152 122, 152 154 Z" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.5" />
            <rect x="113" y="103" width="14" height="16" rx="5" fill="#F2C8A4" stroke="#2A2320" strokeWidth="1" />
            <path d="M 103 118 L 136 153" stroke="#A61C24" strokeWidth="6.5" strokeLinecap="round" opacity="0.9" />
            <circle cx="120" cy="88" r="20" fill="#F2C8A4" stroke="#2A2320" strokeWidth="1.2" />
            <path d="M 100 84 C 100 66, 140 66, 140 84 C 132 75, 108 75, 100 84 Z" fill="#2A2320" />
            <path d="M 102 70 L 120 30 L 138 70 Z" fill="#FFFFFF" stroke="#C59B38" strokeWidth="1.5" />
            <ellipse cx="120" cy="70" rx="20" ry="4" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.3" />
            <circle cx="120" cy="29" r="2.4" fill="#A61C24" />

            {/* Tilak blooms on forehead on 3rd blessing */}
            <motion.path
              d="M 120 77 L 120 82"
              stroke="#A61C24"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={false}
              animate={{ opacity: completed ? 1 : 0, scaleY: completed ? 1 : 0.2 }}
              transition={{ duration: 0.45, ease: EASE }}
              style={{ transformOrigin: '120px 82px' }}
            />

            <circle cx="113" cy="88" r="2" fill="#2A2320" />
            <circle cx="127" cy="88" r="2" fill="#2A2320" />
            <motion.ellipse cx="108" cy="93" rx="3" ry="1.8" fill="#E88B8E" animate={{ opacity: completed ? 0.8 : 0.25 }} />
            <motion.ellipse cx="132" cy="93" rx="3" ry="1.8" fill="#E88B8E" animate={{ opacity: completed ? 0.8 : 0.25 }} />
            <path d={completed ? 'M 114 95 Q 120 101 126 95' : 'M 115 96 Q 120 100 125 96'} fill="none" stroke="#781117" strokeWidth="1.5" strokeLinecap="round" />

            {/* Dhan-Durba shower on completion */}
            {completed && (
              <g>
                {[-16, -6, 6, 16].map((dx, idx) => (
                  <motion.g
                    key={dx}
                    initial={{ y: -14, opacity: 0 }}
                    animate={{ y: 12, opacity: [0, 1, 0] }}
                    transition={{ duration: 1.1, delay: idx * 0.1 }}
                  >
                    <ellipse cx={120 + dx} cy={46 + (idx % 2) * 8} rx="2.4" ry="1.2" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="0.4" />
                    <path d={`M ${120 + dx + 3} ${44 + (idx % 2) * 6} L ${120 + dx + 6} ${39 + (idx % 2) * 6}`} stroke="#2D6A4F" strokeWidth="1" strokeLinecap="round" />
                  </motion.g>
                ))}
              </g>
            )}
          </g>

          {/* Welcoming Hands holding Kansa Boron Thali — sweeps in a smooth clockwise Aarti circle in front of Pratyush */}
          <motion.g
            key={circles}
            initial={false}
            animate={
              sweeping
                ? {
                    x: [0, -28, -42, -20, 0],
                    y: [0, -24, -6, 10, 0],
                    scale: [1, 1.04, 1.06, 1.03, 1],
                  }
                : { x: 0, y: 0, scale: 1 }
            }
            transition={{ duration: 0.88, ease: 'easeInOut' }}
          >
            <g transform="translate(166, 98)">
              {/* Welcoming forearm & Shankha-Pola bangles entering from right */}
              <path d="M 24 8 L 54 16" stroke="#F4CEAE" strokeWidth="8.5" strokeLinecap="round" />
              <path d="M 38 6 L 36 16" stroke="#FAF7F2" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 42 7 L 40 17" stroke="#A61C24" strokeWidth="1.9" strokeLinecap="round" />
              <circle cx="22" cy="7" r="4.5" fill="#F4CEAE" stroke="#C59B38" strokeWidth="0.8" />
              <circle cx="21" cy="6" r="1.3" fill="#A61C24" opacity="0.82" />

              {/* Ornate Brass / Kansa Boron Thali */}
              <ellipse cx="0" cy="4" rx="28" ry="11" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="1.4" />
              <ellipse cx="0" cy="3" rx="23" ry="8" fill="#FBF6EE" fillOpacity="0.45" stroke="#B88A2E" strokeWidth="0.7" />

              {/* Green Durba & Golden Dhan on Thali */}
              <path d="M -14 2 L -19 -6 M -10 1 L -13 -8" stroke="#2D6A4F" strokeWidth="1.3" strokeLinecap="round" />
              <ellipse cx="-8" cy="2" rx="2.3" ry="1.1" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="0.5" />

              {/* Sindoor / Chandan Katori (small bowl) */}
              <ellipse cx="12" cy="3" rx="5" ry="2.6" fill="#C59B38" stroke="#8F6D22" strokeWidth="0.6" />
              <ellipse cx="12" cy="2.3" rx="3.5" ry="1.6" fill="#A61C24" />

              {/* Glowing Clay Pradip Lamp on Thali */}
              <path d="M -3 3 Q 2 9 7 3 Z" fill="#C85A32" stroke="#781117" strokeWidth="0.6" />
              <motion.path
                d="M 2 -10 Q 6 -4 2 2 Q -2 -4 2 -10 Z"
                fill="#FFE699"
                stroke="#E8B923"
                strokeWidth="0.5"
                animate={{ scaleY: [1, 1.2, 0.92, 1], opacity: [0.9, 1, 0.85, 0.9] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                style={{ transformOrigin: '2px 2px' }}
              />
              <circle cx="2" cy="-3" r="8" fill="#FFE699" opacity={sweeping ? 0.28 : 0.14} />
            </g>
          </motion.g>
        </svg>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted">
          Boron · বরণ · {circles} / 3 Blessings
        </p>
        <h4 className="mt-1 font-serif text-2xl font-semibold text-sindoor">
          {completed ? 'Threshold Welcomed' : 'The Boron Thali Welcome'}
        </h4>
        <p className="mt-1 font-serif text-base italic text-ink/80">
          {completed
            ? 'Three circular Aarti sweeps with the Boron Thali complete — Tilak & Dhan-Durba seal the welcome!'
            : 'Tap to welcome Pratyush at the threshold by circling the Boron Thali, Pradip & Dhan-Durba.'}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={bless}
          className="mt-4 inline-flex min-h-[42px] items-center rounded-sm bg-sindoor px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-sindoor-deep"
        >
          {completed ? 'Replay Boron' : `Welcome with Thali (${circles + 1} / 3)`}
        </motion.button>
      </div>
    </div>
  );
}

/* 2. BOR & KONE · শুভদৃষ্টি — Bengali Couple Caricature & Ritual Process */
function PaanPataLeaf({ fill = '#1E5631', stemSide = 'left' }) {
  return (
    <g>
      {/* Petiole stem held by the bride's hand */}
      <path d="M 0 11 L 0 26" stroke="#1E5631" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M 0 11 L 0 26" stroke="#E6CA7E" strokeWidth="0.7" strokeLinecap="round" opacity="0.65" />
      {/* Authentic heart-shaped Bengali Paan Pata tapering cleanly to an upturned apex */}
      <path
        d="M 0 -23 C 8 -14, 16 -4, 14 7 C 13 15, 5 17, 0 11 C -5 17, -13 15, -14 7 C -16 -4, -8 -14, 0 -23 Z"
        fill={fill}
        stroke="#E6CA7E"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      {/* Midrib & delicate lateral golden veins */}
      <path d="M 0 -20 L 0 11" stroke="#E6CA7E" strokeWidth="0.9" strokeLinecap="round" opacity="0.88" />
      <path
        d="M 0 8 C 6 5, 8 -5, 1 -14 M 0 8 C -6 5, -8 -5, -1 -14 M 0 9 C 11 9, 12 -1, 4 -10 M 0 9 C -11 9, -12 -1, -4 -10"
        fill="none"
        stroke="#E6CA7E"
        strokeWidth="0.6"
        opacity="0.78"
        strokeLinecap="round"
      />
      {/* Tiny auspicious chandan/sindoor dot on the leaf */}
      <circle cx={stemSide === 'left' ? -3.5 : 3.5} cy="-5" r="1.4" fill="#A61C24" stroke="#FBF6EE" strokeWidth="0.45" />
    </g>
  );
}

function CoupleCaricatureStage() {
  // 'veiled' -> 'parting' (shy parting & lowering) -> 'revealed' (first auspicious eye contact)
  const [phase, setPhase] = useState('veiled');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const isOpen = phase === 'parting' || phase === 'revealed';
  const revealed = phase === 'revealed';

  const toggle = () => {
    clearTimeout(timerRef.current);
    if (phase === 'veiled') {
      setPhase('parting');
      soundEngine.playShubhoDrishti();
      timerRef.current = setTimeout(() => {
        setPhase('revealed');
        window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
        toast('শুভদৃষ্টি · Sayanee & Pratyush');
      }, 650);
    } else {
      setPhase('veiled');
      soundEngine.playSoftTick();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5 py-2 sm:flex-row sm:justify-between">
      <div
        onClick={toggle}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle();
          }
        }}
        aria-label={isOpen ? 'Veil bride behind betel leaves' : 'Begin Shubho Drishti ritual'}
        className="relative flex h-44 w-full max-w-[256px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-kansa/35 bg-gradient-to-b from-ivory to-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-kansa sm:w-64"
      >
        {revealed && (
          <motion.span
            initial={{ scale: 0.35, opacity: 0.9 }}
            animate={{ scale: 2.3, opacity: 0 }}
            transition={{ duration: 0.95, ease: EASE }}
            className="pointer-events-none absolute h-20 w-20 rounded-full border-2 border-kansa bg-kansa/15"
          />
        )}

        {/* Ritual step indicator inside frame */}
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-sm border border-kansa/30 bg-ivory/85 px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
          {phase === 'veiled' ? '1 · Veiled' : phase === 'parting' ? '2 · Parting Leaves' : '3 · শুভদৃষ্টি'}
        </span>

        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          {/* Warm halo when their eyes meet */}
          <motion.circle
            cx="120"
            cy="88"
            r="34"
            fill="#E6CA7E"
            initial={false}
            animate={{ opacity: revealed ? 0.16 : 0, scale: revealed ? 1.1 : 0.7 }}
            transition={{ duration: 0.7, ease: EASE }}
          />

          {/* Left: Bor (Groom — leans gently forward once leaves begin to part) */}
          <motion.g
            animate={{ x: revealed ? 7 : isOpen ? 3 : 0, rotate: revealed ? 2.5 : isOpen ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 130, damping: 16 }}
            style={{ transformOrigin: '78px 140px' }}
          >
            <path d="M 48 156 C 48 122, 60 113, 78 113 C 96 113, 108 122, 108 156 Z" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.5" />
            <rect x="71" y="103" width="14" height="16" rx="5" fill="#F2C8A4" stroke="#2A2320" strokeWidth="1" />
            <path d="M 62 118 L 94 155" stroke="#A61C24" strokeWidth="7" strokeLinecap="round" opacity="0.9" />
            <circle cx="78" cy="86" r="22" fill="#F2C8A4" stroke="#2A2320" strokeWidth="1.2" />
            <path d="M 56 82 C 56 64, 100 64, 100 82 C 92 72, 64 72, 56 82 Z" fill="#2A2320" />
            <path d="M 58 68 L 78 24 L 98 68 Z" fill="#FFFFFF" stroke="#C59B38" strokeWidth="1.6" />
            <ellipse cx="78" cy="68" rx="22" ry="4.5" fill="#FAF7F2" stroke="#C59B38" strokeWidth="1.4" />
            <circle cx="78" cy="23" r="2.6" fill="#A61C24" />
            <circle cx="70" cy="86" r="2.2" fill="#2A2320" />
            <circle cx="86" cy="86" r="2.2" fill="#2A2320" />
            <motion.ellipse cx="65" cy="92" rx="3.5" ry="2" fill="#E88B8E" animate={{ opacity: revealed ? 0.85 : 0.3 }} />
            <motion.ellipse cx="91" cy="92" rx="3.5" ry="2" fill="#E88B8E" animate={{ opacity: revealed ? 0.85 : 0.3 }} />
            <path d={revealed ? 'M 71 95 Q 78 102 85 95' : 'M 73 96 Q 78 99 83 96'} fill="none" stroke="#781117" strokeWidth="1.6" strokeLinecap="round" />
          </motion.g>

          {/* Right: Kone (Bride — shy veiled downcast eyes, then turns & opens into joyful gaze) */}
          <motion.g
            animate={{ x: revealed ? -7 : isOpen ? -3 : 0, rotate: revealed ? -2.5 : isOpen ? -1 : 0 }}
            transition={{ type: 'spring', stiffness: 130, damping: 16 }}
            style={{ transformOrigin: '162px 140px' }}
          >
            <path d="M 132 156 C 132 122, 144 113, 162 113 C 180 113, 192 122, 192 156 Z" fill="#A61C24" stroke="#E6CA7E" strokeWidth="1.5" />
            <rect x="155" y="104" width="14" height="15" rx="5" fill="#F4CEAE" stroke="#2A2320" strokeWidth="1" />
            <path d="M 142 120 Q 162 138 182 120" fill="none" stroke="#E6CA7E" strokeWidth="2.2" />
            <circle cx="162" cy="84" r="25" fill="#2A2320" />
            <circle cx="162" cy="88" r="21" fill="#F4CEAE" stroke="#2A2320" strokeWidth="1.2" />
            <path
              d="M 140 68 L 138 58 L 146 61 L 151 48 L 156 55 L 162 38 L 168 55 L 173 48 L 178 61 L 186 58 L 184 68 Q 162 72 140 68 Z"
              fill="#FFFFFF"
              stroke="#C59B38"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M 140 68 Q 162 73 184 68" fill="none" stroke="#A61C24" strokeWidth="1.6" />
            <circle cx="162" cy="36" r="2.4" fill="#A61C24" />
            <circle cx="151" cy="46" r="1.4" fill="#C59B38" />
            <circle cx="173" cy="46" r="1.4" fill="#C59B38" />
            <circle cx="162" cy="76" r="2.2" fill="#A61C24" />
            {[-8, -4, 4, 8].map((dx) => (
              <circle key={dx} cx={162 + dx} cy={74 + Math.abs(dx) * 0.25} r="1" fill="#FAF7F2" />
            ))}

            {/* Bride's eyes: downcast lashes behind leaves -> bright warm gaze on Shubho Drishti */}
            {revealed ? (
              <g>
                <circle cx="154" cy="88" r="2.2" fill="#2A2320" />
                <circle cx="170" cy="88" r="2.2" fill="#2A2320" />
              </g>
            ) : (
              <g fill="none" stroke="#2A2320" strokeWidth="1.35" strokeLinecap="round">
                <path d="M 151 88 Q 154 91 157 88" />
                <path d="M 167 88 Q 170 91 173 88" />
              </g>
            )}

            <motion.ellipse cx="149" cy="94" rx="3.5" ry="2" fill="#E88B8E" animate={{ opacity: revealed ? 0.9 : 0.35 }} />
            <motion.ellipse cx="175" cy="94" rx="3.5" ry="2" fill="#E88B8E" animate={{ opacity: revealed ? 0.9 : 0.35 }} />
            <circle cx="168" cy="95" r="3" fill="none" stroke="#E6CA7E" strokeWidth="1.1" />
            <path d={revealed ? 'M 155 97 Q 162 103 169 97' : 'M 157 98 Q 162 101 167 98'} fill="none" stroke="#781117" strokeWidth="1.6" strokeLinecap="round" />

            {/* Left hand & Paan Pata — held up by the stem over center-left of her face, then sweeps left & down to her side */}
            <motion.g
              initial={false}
              animate={
                phase === 'veiled'
                  ? { x: 0, y: 0, rotate: 9, scale: 1 }
                  : phase === 'parting'
                    ? { x: -11, y: 9, rotate: -22, scale: 0.96 }
                    : { x: -17, y: 27, rotate: -38, scale: 0.85 }
              }
              transition={{ duration: phase === 'parting' ? 0.65 : 0.7, ease: EASE }}
              style={{ transformOrigin: '155px 115px' }}
            >
              <g transform="translate(157, 89)">
                <PaanPataLeaf fill="#1E5631" stemSide="left" />
                {/* Stylized bride's left hand with Shankha-Pola bangles & Alta fingertips holding stem */}
                <circle cx="-1" cy="24" r="5" fill="#F4CEAE" stroke="#C59B38" strokeWidth="0.8" />
                <circle cx="1.2" cy="22.8" r="1.4" fill="#A61C24" opacity="0.82" />
                <path d="M -4.5 28.5 H 2.5" stroke="#FAF7F2" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M -4.5 30.6 H 2.5" stroke="#A61C24" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </motion.g>

            {/* Right hand & Paan Pata — overlaps gracefully across center-right, then sweeps right & down */}
            <motion.g
              initial={false}
              animate={
                phase === 'veiled'
                  ? { x: 0, y: 0, rotate: -9, scale: 1 }
                  : phase === 'parting'
                    ? { x: 11, y: 9, rotate: 22, scale: 0.96 }
                    : { x: 17, y: 27, rotate: 38, scale: 0.85 }
              }
              transition={{ duration: phase === 'parting' ? 0.65 : 0.7, ease: EASE }}
              style={{ transformOrigin: '169px 115px' }}
            >
              <g transform="translate(167, 89)">
                <PaanPataLeaf fill="#246A3B" stemSide="right" />
                {/* Stylized bride's right hand with Shankha-Pola bangles & Alta fingertips holding stem */}
                <circle cx="1" cy="24" r="5" fill="#F4CEAE" stroke="#C59B38" strokeWidth="0.8" />
                <circle cx="-1.2" cy="22.8" r="1.4" fill="#A61C24" opacity="0.82" />
                <path d="M -2.5 28.5 H 4.5" stroke="#FAF7F2" strokeWidth="1.8" strokeLinecap="round" />
                <path d="M -2.5 30.6 H 4.5" stroke="#A61C24" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </motion.g>
          </motion.g>

          {/* Subtle golden eye-contact thread & star glints once Shubho Drishti completes */}
          {revealed && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
              <motion.path
                d="M 94 86 Q 118 81 142 88"
                fill="none"
                stroke="#C59B38"
                strokeWidth="1.15"
                strokeDasharray="2.5 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.85 }}
                transition={{ duration: 0.75, ease: EASE }}
              />
              <motion.path
                d="M 118 75 L 119.5 79 L 123.5 80.5 L 119.5 82 L 118 86 L 116.5 82 L 112.5 80.5 L 116.5 79 Z"
                fill="#E6CA7E"
                stroke="#A61C24"
                strokeWidth="0.5"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [0, 1.25, 1], opacity: [0, 1, 0.9] }}
                transition={{ duration: 0.7, delay: 0.2 }}
                style={{ transformOrigin: '118px 80.5px' }}
              />
            </motion.g>
          )}
        </svg>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted">
          Bor &amp; Kone · শুভদৃষ্টি
        </p>
        <h4 className="mt-1 font-serif text-2xl font-semibold text-sindoor">
          {revealed ? `${WEDDING_DATA.couple.bride} & ${WEDDING_DATA.couple.groom}` : 'Shubho Drishti Moment'}
        </h4>
        <p className="mt-1 font-serif text-base italic text-ink/80">
          {phase === 'veiled' &&
            'Sayanee shields her shy gaze behind twin Paan Pata leaves held in her alta-painted hands.'}
          {phase === 'parting' &&
            'Slowly parting the betel leaves outward as the Sankha resonates and hearts race…'}
          {phase === 'revealed' &&
            'The Paan Pata part and lower — their eyes meet for the very first time amid Uludhwani.'}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggle}
          className="mt-4 inline-flex min-h-[42px] items-center rounded-sm bg-sindoor px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-sindoor-deep"
        >
          {isOpen ? 'Reset Betel Leaves' : 'Reveal Shubho Drishti'}
        </motion.button>
      </div>
    </div>
  );
}

/* 3. KHOI DAAN · খই দান — Brother pours Khoi, Groom supports Bride's hands into Sacred Agni */
function KhoiDaanStage() {
  const [offerings, setOfferings] = useState(0);
  const [pouring, setPouring] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const tossKhoi = () => {
    if (pouring) return;
    const next = offerings >= 3 ? 1 : offerings + 1;
    setPouring(true);
    setOfferings(next);
    soundEngine.playHoludSplash();
    if (next === 3) {
      setTimeout(() => soundEngine.playPradipLit(), 350);
      window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
      toast('খই দান · Three sacred Ahutis offered to Agni');
    }
    timerRef.current = setTimeout(() => setPouring(false), 950);
  };

  const grains = Array.from({ length: 14 }, (_, i) => ({
    id: i,
    x: ((i * 17) % 44) - 22,
    delay: (i % 5) * 0.055,
  }));

  const complete = offerings === 3;

  return (
    <div className="flex flex-col items-center gap-5 py-2 sm:flex-row sm:justify-between">
      <div
        onClick={tossKhoi}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            tossKhoi();
          }
        }}
        aria-label="Offer Khoi into the sacred fire"
        className="relative flex h-44 w-full max-w-[256px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-kansa/35 bg-gradient-to-b from-ivory to-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-kansa sm:w-64"
      >
        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-sm border border-kansa/30 bg-ivory/85 px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
          {offerings === 0 ? '3 Sacred Ahutis' : complete ? '3 / 3 · অগ্নিসাক্ষী' : `Ahuti ${offerings} / 3`}
        </span>

        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          {/* Brother's brass Kulo tilting in from upper left to pour Khoi */}
          <motion.g
            animate={{ rotate: pouring ? 18 : 0, x: pouring ? 6 : 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            style={{ transformOrigin: '60px 24px' }}
          >
            <ellipse cx="64" cy="24" rx="20" ry="7" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="1.2" />
            <ellipse cx="66" cy="23" rx="13" ry="3.5" fill="#FAF7F2" />
          </motion.g>

          {/* Groom's supporting hands cradling Bride's alta-painted palms + Shankha-Pola */}
          <motion.g
            animate={{ y: pouring ? 7 : 0, rotate: pouring ? 6 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ transformOrigin: '120px 38px' }}
          >
            {/* Groom's outer supporting hands */}
            <path d="M 80 34 Q 120 52 160 34" fill="none" stroke="#E8B892" strokeWidth="6" strokeLinecap="round" />
            {/* Bride's inner cupped palms with Shankha-Pola & Khoi mound */}
            <path d="M 88 30 Q 120 45 152 30" fill="#F4CEAE" stroke="#8F6D22" strokeWidth="1.1" />
            <path d="M 96 31 Q 120 38 144 31" fill="#FAF7F2" stroke="#E6CA7E" strokeWidth="1" />
            <path d="M 84 31 L 88 26 M 156 31 L 152 26" stroke="#A61C24" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 81 33 L 85 28 M 159 33 L 155 28" stroke="#FAF7F2" strokeWidth="2" strokeLinecap="round" />
          </motion.g>

          {/* Falling Golden Khoi Grains on Tap */}
          {offerings > 0 && (
            <g key={offerings}>
              {grains.map((gr) => (
                <motion.ellipse
                  key={gr.id}
                  cx={120 + gr.x * 0.45}
                  cy={40}
                  rx="3"
                  ry="2"
                  fill={gr.id % 2 === 0 ? '#FAF7F2' : '#FFE699'}
                  stroke="#C59B38"
                  strokeWidth="0.5"
                  initial={{ y: 0, opacity: 1, scale: 0.95 }}
                  animate={{ y: 74, x: gr.x * 0.2, opacity: 0, scale: 0.55 }}
                  transition={{ duration: 0.85, delay: gr.delay, ease: 'easeIn' }}
                />
              ))}
            </g>
          )}

          {/* Sacred Homa Kund & Brightening Flames */}
          <ellipse cx="120" cy="136" rx="36" ry="8" fill="#C85A32" opacity="0.88" />
          <rect x="94" y="127" width="52" height="9" rx="3" fill="#781117" />
          <motion.path
            d="M 120 70 C 139 96, 141 121, 120 129 C 99 121, 101 96, 120 70 Z"
            fill="#E8B923"
            animate={{
              scaleY: pouring ? [1, 1.32, 1.08] : [1, 1.08, 0.96, 1],
            }}
            transition={{ duration: pouring ? 0.6 : 0.85, repeat: pouring ? 0 : Infinity }}
            style={{ transformOrigin: '120px 128px' }}
          />
          <path d="M 120 86 C 130 102, 131 120, 120 127 C 109 120, 110 102, 120 86 Z" fill="#A61C24" />
          <circle cx="120" cy="117" r="5" fill="#FFF3C9" opacity="0.92" />
        </svg>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted">
          Khoi Daan · খই দান · {offerings} / 3 Ahutis
        </p>
        <h4 className="mt-1 font-serif text-2xl font-semibold text-sindoor">
          {complete ? 'Witnessed by Sacred Agni' : 'Offerings to the Sacred Fire'}
        </h4>
        <p className="mt-1 font-serif text-base italic text-ink/80">
          {complete
            ? 'All three Khoi offerings accepted by Homa Agni — sealing abundance & lifelong warmth.'
            : 'Tap as Sayanee’s brother pours Khoi and Pratyush guides her hands to offer it into Agni.'}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={tossKhoi}
          className="mt-4 inline-flex min-h-[42px] items-center rounded-sm bg-sindoor px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-sindoor-deep"
        >
          {complete ? 'Replay Khoi Daan' : `Offer Khoi (${offerings + 1} / 3)`}
        </motion.button>
      </div>
    </div>
  );
}

/* 4. SINDOOR DAAN · সিঁদুরদান — Groom's hand lifts vermilion from Sindoor Kouto beneath Lajja Bastra */
function SindoorDaanStage() {
  const [phase, setPhase] = useState('ready'); // 'ready' -> 'applying' -> 'applied'
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const applied = phase === 'applied';

  const applySindoor = () => {
    clearTimeout(timerRef.current);
    if (phase === 'ready') {
      setPhase('applying');
      soundEngine.playPradipLit();
      timerRef.current = setTimeout(() => {
        setPhase('applied');
        window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
        toast('সিঁদুরদান · Blessed in eternal vermilion');
      }, 650);
    } else {
      setPhase('ready');
      soundEngine.playSoftTick();
    }
  };

  return (
    <div className="flex flex-col items-center gap-5 py-2 sm:flex-row sm:justify-between">
      <div
        onClick={applySindoor}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            applySindoor();
          }
        }}
        aria-label={phase !== 'ready' ? 'Reset Sindoor Daan' : 'Apply Sindoor blessing'}
        className="relative flex h-44 w-full max-w-[256px] shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-kansa/35 bg-gradient-to-b from-ivory to-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-kansa sm:w-64"
      >
        {applied && (
          <motion.span
            initial={{ scale: 0.4, opacity: 0.9 }}
            animate={{ scale: 2.1, opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="pointer-events-none absolute h-20 w-20 rounded-full border-2 border-sindoor/60 bg-kansa/15"
          />
        )}

        <span className="pointer-events-none absolute left-2 top-2 z-10 rounded-sm border border-kansa/30 bg-ivory/85 px-2 py-0.5 font-sans text-[8.5px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
          {phase === 'ready' ? '1 · Lajja Bastra' : phase === 'applying' ? '2 · Applying Sindoor' : '3 · সিঁদুরদান'}
        </span>

        <svg viewBox="0 0 240 160" className="h-full w-full" aria-hidden="true">
          {/* Lajja Bastra Crimson Bridal Veil Canopy */}
          <path d="M 56 158 C 58 68, 90 22, 120 20 C 150 22, 182 68, 184 158 Z" fill="#A61C24" opacity="0.92" />
          <path d="M 62 156 C 65 76, 94 30, 120 28 C 146 30, 175 76, 178 156" fill="none" stroke="#E6CA7E" strokeWidth="2.4" />

          {/* Sayanee's Hairline, Tiered Mukut Rim & Forehead */}
          <circle cx="120" cy="90" r="27" fill="#2A2320" />
          <circle cx="120" cy="98" r="23" fill="#F4CEAE" />
          {/* Hair parting (Maang) */}
          <line x1="120" y1="64" x2="120" y2="83" stroke="#F4CEAE" strokeWidth="3.5" strokeLinecap="round" />

          {/* Animated Vermilion Sindoor Stroke */}
          <motion.line
            x1="120"
            y1="83"
            x2="120"
            y2="64"
            stroke="#C92A2A"
            strokeWidth="4.4"
            strokeLinecap="round"
            initial={false}
            animate={{ pathLength: applied ? 1 : phase === 'applying' ? 0.35 : 0, opacity: phase === 'ready' ? 0 : 1 }}
            transition={{ duration: 0.65, ease: EASE }}
          />
          {applied && (
            <motion.circle
              cx="120"
              cy="73"
              r="14"
              fill="#A61C24"
              initial={{ opacity: 0.45, scale: 0.5 }}
              animate={{ opacity: 0, scale: 1.85 }}
              transition={{ duration: 1.1 }}
            />
          )}

          {/* Chandan Dots, Bindi, Blush & Serene Smile */}
          <circle cx="120" cy="87" r="2.6" fill="#A61C24" />
          {[-9, -4.5, 4.5, 9].map((dx) => (
            <circle key={dx} cx={120 + dx} cy={84 + Math.abs(dx) * 0.2} r="1.1" fill="#FAF7F2" />
          ))}
          <path d="M 106 97 Q 111 100 116 97 M 124 97 Q 129 100 134 97" fill="none" stroke="#2A2320" strokeWidth="1.5" strokeLinecap="round" />
          <motion.ellipse cx="103" cy="103" rx="3.4" ry="1.8" fill="#E88B8E" animate={{ opacity: applied ? 0.85 : 0.25 }} />
          <motion.ellipse cx="137" cy="103" rx="3.4" ry="1.8" fill="#E88B8E" animate={{ opacity: applied ? 0.85 : 0.25 }} />
          <path d={applied ? 'M 113 108 Q 120 114 127 108' : 'M 114 109 Q 120 113 126 109'} fill="none" stroke="#781117" strokeWidth="1.5" strokeLinecap="round" />

          {/* Golden Sindoor Kouto (Box) on the right */}
          <g transform="translate(174, 114)">
            <ellipse cx="14" cy="18" rx="14" ry="5" fill="#C59B38" stroke="#8F6D22" strokeWidth="1" />
            <ellipse cx="14" cy="14" rx="12" ry="4" fill="#A61C24" />
            <path d="M 6 10 Q 14 2 22 10 Z" fill="#E6CA7E" stroke="#8F6D22" strokeWidth="1" />
          </g>

          {/* Pratyush's hand holding golden ring dipped in vermilion, lifting from Kouto to Maang */}
          <motion.g
            initial={false}
            animate={
              phase === 'ready'
                ? { x: 186, y: 120, rotate: 12, opacity: 0.9 }
                : phase === 'applying'
                  ? { x: 128, y: 66, rotate: -18, opacity: 1 }
                  : { x: 160, y: 102, rotate: 6, opacity: 0 }
            }
            transition={{ duration: 0.6, ease: EASE }}
          >
            {/* Hand & sleeve edge */}
            <path d="M 4 4 L 24 14" stroke="#F2C8A4" strokeWidth="6" strokeLinecap="round" />
            {/* Gold ring / vermilion tip */}
            <circle cx="2" cy="3" r="3.4" fill="none" stroke="#E6CA7E" strokeWidth="1.4" />
            <circle cx="0" cy="2" r="2.2" fill="#C92A2A" />
          </motion.g>
        </svg>
      </div>

      <div className="flex-1 text-center sm:text-left">
        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted">
          Sindoor Daan · সিঁদুরদান
        </p>
        <h4 className="mt-1 font-serif text-2xl font-semibold text-sindoor">
          {applied ? 'Forever Sealed in Sindoor' : 'Sacred Vermilion Blessing'}
        </h4>
        <p className="mt-1 font-serif text-base italic text-ink/80">
          {phase === 'ready' &&
            'Beneath the crimson Lajja Bastra canopy, tap to lift vermilion from the golden Sindoor Kouto.'}
          {phase === 'applying' &&
            'With a gold ring dipped in sindoor, Pratyush gently adorns Sayanee’s Maang…'}
          {phase === 'applied' &&
            'The sacred vermilion stroke is sealed beneath the Lajja Bastra — blessed forever.'}
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          onClick={applySindoor}
          className="mt-4 inline-flex min-h-[42px] items-center rounded-sm bg-sindoor px-5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-sindoor-deep"
        >
          {phase !== 'ready' ? 'Replay Sindoor Daan' : 'Apply Sindoor'}
        </motion.button>
      </div>
    </div>
  );
}

const RITUAL_TABS = [
  { id: 'boron', label: 'Boron · বরণ' },
  { id: 'caricature', label: 'Shubho Drishti · শুভদৃষ্টি' },
  { id: 'khoidaan', label: 'Khoi Daan · খই দান' },
  { id: 'sindoordaan', label: 'Sindoor Daan · সিঁদুরদান' },
];

export default function BiyeRitualsInteractive() {
  const [tab, setTab] = useState('boron');

  return (
    <div className="mt-7 rounded-sm border border-kansa/35 bg-cream/45 p-4 sm:p-6">
      <div className="mb-4 border-b border-kansa/20 pb-3">
        <p className="mb-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted">
          Interactive Ceremony Moments · Tap a Ritual
        </p>

        <div role="tablist" aria-label="Interactive ceremony rituals" className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap sm:items-center">
          {RITUAL_TABS.map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  soundEngine.playSoftTick();
                  setTab(item.id);
                }}
                className={`relative min-h-[38px] rounded-sm px-2.5 text-center font-sans text-[9.5px] font-semibold uppercase tracking-[0.09em] transition-colors sm:px-3 sm:text-[10px] sm:tracking-[0.12em] ${
                  active ? 'text-ivory' : 'text-sindoor hover:bg-ivory'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="biyeRitualPill"
                    transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-sm bg-sindoor"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {tab === 'boron' && <BoronStage />}
          {tab === 'caricature' && <CoupleCaricatureStage />}
          {tab === 'khoidaan' && <KhoiDaanStage />}
          {tab === 'sindoordaan' && <SindoorDaanStage />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

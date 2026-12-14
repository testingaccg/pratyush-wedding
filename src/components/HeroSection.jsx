import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { AlponaMandala, AlponaCorner, ToporMukutEmblem, BengaliCoupleWatermark, ShankhaIcon } from './BengaliMotifs';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';
import { GUEST } from '../utils/guest';
import { getSchedule, now } from '../utils/schedule';
import { useLang } from '../context/LangContext';

/** Ticks every second; re-targets automatically through the wedding week. */
function useLiveCountdown() {
  const calc = () => {
    const schedule = getSchedule();
    const diff = schedule.target ? Math.max(0, schedule.target - now()) : 0;
    return {
      schedule,
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function LiveBanner({ event }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      className="mx-auto mb-4 inline-flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-sm border border-kansa/45 bg-sindoor px-4 py-2 text-ivory lg:mx-0"
    >
      <span className="h-2 w-2 rounded-full bg-kansa-light" aria-hidden="true" />
      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em]">
        Happening now · {event.title}
      </span>
      <a
        href={event.directionsUrl || event.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-[32px] items-center gap-1 font-serif text-sm italic text-kansa-light underline-offset-4 hover:underline"
      >
        <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
        {event.venue}
      </a>
    </motion.div>
  );
}

const LUXURY_EASE = [0.22, 1, 0.36, 1];

function getTimeWhisper(schedule, days) {
  if (schedule?.live) return 'Live right now at Heera Garden — join the celebration!';
  if (days === 0) return 'Tonight at 5:30 PM — the courtyard doors open in Kolkata.';
  if (days === 1) return 'Tomorrow evening — Shankha, Boron & Nolen Gur await.';
  if (days <= 7) return 'This week at Heera Garden — counting down the final days.';
  if (days <= 30) return 'One month to Shubho Biye — Kolkata winter is calling.';
  return 'Winter in Kolkata awaits — save 16 February 2027.';
}

export default function HeroSection() {
  const { lang } = useLang();
  const countdown = useLiveCountdown();
  const { schedule } = countdown;
  const heroRef = useRef(null);
  const [shankhaPulseKey, setShankhaPulseKey] = useState(0);
  const [shankhaActive, setShankhaActive] = useState(false);
  const shankhaTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(shankhaTimerRef.current), []);

  const triggerShankha = (e) => {
    soundEngine.playShankha();
    setShankhaPulseKey((k) => k + 1);
    setShankhaActive(true);
    clearTimeout(shankhaTimerRef.current);
    shankhaTimerRef.current = setTimeout(() => setShankhaActive(false), 5500);
    toast('শঙ্খধ্বনি ও উলুধ্বনি · Auspicious Shankha sounded');

    const r = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(
      new CustomEvent('wedding-petal-burst', {
        detail: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      })
    );
  };

  return (
    <header ref={heroRef} className="relative overflow-hidden bg-gradient-to-b from-cream/35 via-ivory to-ivory">
      <div className="relative">
        {/* Embossed Biye Patro double Zari perimeter & Alpona corner engravings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-2.5 inset-y-2.5 border border-kansa/35 sm:inset-x-5 sm:inset-y-4"
        >
          <div className="absolute inset-1.5 border border-sindoor/15" />
          <AlponaCorner className="absolute left-0.5 top-0.5 h-10 w-10 opacity-45 sm:left-1 sm:top-1 sm:h-14 sm:w-14" />
          <AlponaCorner className="absolute right-0.5 top-0.5 h-10 w-10 rotate-90 opacity-45 sm:right-1 sm:top-1 sm:h-14 sm:w-14" />
          <AlponaCorner className="absolute bottom-0.5 left-0.5 h-10 w-10 -rotate-90 opacity-45 sm:bottom-1 sm:left-1 sm:h-14 sm:w-14" />
          <AlponaCorner className="absolute bottom-0.5 right-0.5 h-10 w-10 rotate-180 opacity-45 sm:bottom-1 sm:right-1 sm:h-14 sm:w-14" />
        </div>

        {/* Rotating Bengali Alpona Mandalas in the background */}
        <AlponaMandala
          className="absolute -right-20 -top-14 h-48 w-48 sm:hidden"
          opacity={0.14}
          duration={90}
        />
        <AlponaMandala
          className="absolute -left-24 -top-20 hidden h-72 w-72 lg:block"
          opacity={0.15}
          duration={95}
        />
        <AlponaMandala
          className="absolute -right-24 bottom-4 hidden h-64 w-64 sm:block sm:h-80 sm:w-80"
          opacity={0.16}
          duration={110}
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-7 px-6 pb-9 pt-[max(2.25rem,env(safe-area-inset-top))] sm:gap-8 sm:px-10 sm:py-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          {schedule.live && <LiveBanner event={schedule.live} />}

          <div className="mb-2 flex flex-col items-center gap-1 lg:items-start">
            <span lang="bn" className="font-bengali text-sm font-semibold tracking-wider text-sindoor/90">
              ॥ শুভ বিবাহ ॥
            </span>
            <p className={lang === 'bn' ? 'font-bengali text-xs font-semibold text-sindoor/85' : 'font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted'}>
              {lang === 'bn' ? WEDDING_DATA.couple.omMantraBn : WEDDING_DATA.couple.omMantraEn}
            </p>
            <ToporMukutEmblem className="h-14 w-40" />
          </div>

          {GUEST.name && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: LUXURY_EASE }}
              className={`mb-2 break-words text-sindoor/90 ${
                lang === 'bn' ? 'font-bengali text-2xl sm:text-3xl' : 'font-script text-3xl sm:text-4xl'
              }`}
            >
              {lang === 'bn' ? `প্রিয় ${GUEST.name},` : `Dearest ${GUEST.name},`}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
            className="mt-0 pb-1 font-script text-[clamp(2.85rem,12vw,4.5rem)] leading-[1.22] text-sindoor sm:text-7xl xl:text-8xl"
          >
            <span className="foil-text inline-block px-3 pt-4 pb-3">
              {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
            </span>
          </motion.h1>

          {WEDDING_DATA.couple.bengaliNames && (
            <motion.p
              lang="bn"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="font-bengali text-lg font-medium tracking-wide text-kansa-muted sm:text-xl"
            >
              {WEDDING_DATA.couple.bengaliNames}
            </motion.p>
          )}

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.35, ease: LUXURY_EASE }}
            className="mx-auto mt-5 max-w-xl font-serif text-lg italic leading-relaxed text-ink/85 sm:text-xl lg:mx-0"
          >
            {WEDDING_DATA.poem.quote}
          </motion.p>

          {/* Live Countdown with Smooth Tick Pop */}
          {schedule.phase === 'after' ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="alpona-frame mx-auto mt-6 max-w-md bg-ivory px-5 py-4 text-center lg:mx-0"
            >
              <p className="font-script text-3xl text-sindoor">Thank you for celebrating with us</p>
              <p className="mt-1 font-serif text-base italic text-ink/75">
                Our forever began in {WEDDING_DATA.couple.city} — share your memories with {WEDDING_DATA.couple.hashtag}
              </p>
            </motion.div>
          ) : schedule.target ? (
          <>
          <p className="sr-only">
            {countdown.days} days and {countdown.hours} hours {schedule.targetLabel}.
          </p>
          <div aria-hidden="true" className="mx-auto mt-6 grid max-w-md grid-cols-4 gap-2 sm:gap-2.5 lg:mx-0">
            {[
              { label: 'Days', value: countdown.days },
              { label: 'Hours', value: countdown.hours },
              { label: 'Mins', value: countdown.minutes },
              { label: 'Secs', value: countdown.seconds },
            ].map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + idx * 0.07, ease: LUXURY_EASE }}
                className="alpona-frame overflow-hidden rounded-md bg-ivory px-1.5 py-2 text-center transition-shadow hover:shadow-md sm:px-2 sm:py-2.5"
              >
                <div className="relative h-8 overflow-hidden sm:h-9">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={item.value}
                      initial={{ y: -12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 12, opacity: 0 }}
                      transition={{ duration: 0.28, ease: LUXURY_EASE }}
                      className="block font-serif text-2xl font-bold tabular-nums text-sindoor sm:text-3xl"
                    >
                      {String(item.value).padStart(2, '0')}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-kansa-muted">
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>
          <p aria-hidden="true" className="mt-2.5 text-center font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-kansa-muted lg:text-left">
            {schedule.targetLabel}
          </p>
          <p className="mt-1 text-center font-serif text-sm italic text-ink/70 lg:text-left">
            {getTimeWhisper(schedule, countdown.days)}
          </p>
          </>
          ) : null}

          {/* Crisp Date & Venue Anchor + Shankha & RSVP Actions */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.68, ease: LUXURY_EASE }}
            className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-sindoor/90"
          >
            {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.events[0].venue}, {WEDDING_DATA.couple.city}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.75, ease: LUXURY_EASE }}
            className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <div className="relative inline-flex items-center justify-center">
              {shankhaPulseKey > 0 && (
                <div key={shankhaPulseKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
                  {[0, 420, 840].map((delayMs, idx) => (
                    <span
                      key={delayMs}
                      style={{ animationDelay: `${delayMs}ms` }}
                      className={`shankha-ring absolute inset-0 rounded-sm border ${
                        idx === 1 ? 'border-sindoor/55' : 'border-kansa/75'
                      }`}
                    />
                  ))}
                </div>
              )}

              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={triggerShankha}
                aria-label="Sound the auspicious Shankha conch shell"
                className={`btn-biye-secondary relative z-10 inline-flex min-h-[46px] items-center gap-2 px-5 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] ${
                  shankhaActive ? 'ring-1 ring-sindoor/40' : ''
                }`}
              >
                <motion.span
                  animate={
                    shankhaActive
                      ? { rotate: [0, -10, 8, -5, 0], scale: [1, 1.14, 1.05, 1] }
                      : undefined
                  }
                  transition={{ duration: 0.9, repeat: shankhaActive ? 4 : 0, ease: 'easeInOut' }}
                  className="inline-flex"
                >
                  <ShankhaIcon className="h-4 w-4 text-sindoor" />
                </motion.span>
                <span>{shankhaActive ? 'Shankha · শঙ্খধ্বনি' : 'Shankha'}</span>
              </motion.button>
            </div>

            <a
              href="#rsvp"
              onClick={() => soundEngine.playSoftTick()}
              className="btn-biye-primary inline-flex min-h-[46px] items-center justify-center px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Confirm RSVP
            </a>
          </motion.div>
        </motion.div>

        {/* Right Heritage Arch Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: LUXURY_EASE }}
          className="relative mx-auto w-full max-w-[290px] sm:max-w-sm lg:col-span-5 lg:max-w-[375px]"
        >
          <div className="rajbari-frame overflow-hidden bg-cream/80 p-2.5 sm:p-3">
            <div className="aspect-[4/4.6] overflow-hidden sm:aspect-[4/5]">
              <BengaliCoupleWatermark />
            </div>
          </div>
        </motion.div>
        </div>
      </div>

      {/* Ornamental Divider Strip — Hashtag Only */}
      <div className="w-full overflow-hidden border-y border-kansa/45 bg-sindoor py-2.5">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-4 text-ivory/95">
          <span className="font-sans text-xs font-semibold uppercase tracking-[0.28em]">
            {WEDDING_DATA.couple.hashtag}
          </span>
        </div>
      </div>
    </header>
  );
}

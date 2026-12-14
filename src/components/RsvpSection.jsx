import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Check, Minus, Plus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { AlponaCorner } from './BengaliMotifs';
import { soundEngine } from '../utils/soundEngine';
import { GUEST } from '../utils/guest';
import { toast } from '../utils/toast';
import { useLang } from '../context/LangContext';

const LUXURY_EASE = [0.22, 1, 0.36, 1];
const MAX_VISIBLE_THALAS = 8;

/** Miniature brass-and-sindoor Pritibhoj thala icon for the guest counter */
function BrassThalaIcon({ active }) {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6 shrink-0" aria-hidden="true">
      <circle
        cx="14"
        cy="14"
        r="11.5"
        fill={active ? '#F2E7D8' : 'transparent'}
        stroke={active ? '#B88A2E' : 'rgba(184, 138, 46, 0.32)'}
        strokeWidth="1.2"
      />
      <circle
        cx="14"
        cy="14"
        r="7.8"
        fill="none"
        stroke={active ? '#8E141C' : 'rgba(184, 138, 46, 0.22)'}
        strokeWidth="0.8"
        strokeDasharray="2 1.5"
      />
      <circle
        cx="14"
        cy="14"
        r="2.4"
        fill={active ? '#8E141C' : 'rgba(184, 138, 46, 0.22)'}
      />
    </svg>
  );
}

/** Crimson wax seal stamped onto the reply card when a choice is made */
function WaxSeal({ mode }) {
  const isYes = mode === 'yes';
  return (
    <motion.div
      key={mode}
      initial={{ scale: 1.45, opacity: 0, rotate: -14 }}
      animate={{ scale: 1, opacity: 1, rotate: -6 }}
      exit={{ scale: 0.7, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      aria-hidden="true"
      className="pointer-events-none mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full shadow-md"
      style={{
        background: isYes
          ? 'radial-gradient(circle at 35% 30%, #A81C24 0%, #8E141C 58%, #5E0B10 100%)'
          : 'radial-gradient(circle at 35% 30%, #E4C77B 0%, #B88A2E 65%, #735316 100%)',
        boxShadow: isYes
          ? 'inset 0 1px 2px rgba(255,255,255,0.28), 0 6px 14px -4px rgba(94, 11, 16, 0.45)'
          : 'inset 0 1px 2px rgba(255,255,255,0.4), 0 6px 14px -4px rgba(115, 83, 22, 0.35)',
      }}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/45">
        <span className="font-serif text-xs font-bold tracking-widest text-ivory">
          {isYes ? 'S · P' : 'শুভ'}
        </span>
      </div>
    </motion.div>
  );
}

/** Mini Bride Shola Mukut + Sindoor icon */
function MukutIcon({ active }) {
  return (
    <svg viewBox="0 0 28 24" className="h-5 w-6 shrink-0" aria-hidden="true">
      <path
        d="M4 18 L3 10 L8 13 L11 6 L14 10 L17 6 L20 13 L25 10 L24 18 Q14 21 4 18 Z"
        fill={active ? '#FBF6EE' : 'rgba(251, 246, 238, 0.9)'}
        stroke={active ? '#E4C77B' : '#B88A2E'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="4" r="2" fill={active ? '#E4C77B' : '#8E141C'} />
    </svg>
  );
}

/** Mini Groom Conical Topor icon */
function ToporIcon({ active }) {
  return (
    <svg viewBox="0 0 28 24" className="h-5 w-6 shrink-0" aria-hidden="true">
      <path
        d="M8 18 L14 3 L20 18 Z"
        fill={active ? '#FBF6EE' : 'rgba(251, 246, 238, 0.9)'}
        stroke={active ? '#E4C77B' : '#B88A2E'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse
        cx="14"
        cy="18"
        rx="8"
        ry="2.3"
        fill={active ? '#FBF6EE' : 'rgba(251, 246, 238, 0.9)'}
        stroke={active ? '#E4C77B' : '#B88A2E'}
        strokeWidth="1.1"
      />
      <circle cx="14" cy="3" r="1.8" fill={active ? '#E4C77B' : '#8E141C'} />
    </svg>
  );
}

/** Shared Team Bride / Team Groom selector pill pair */
function SidePicker({ side, onChange, lang }) {
  const options = [
    {
      id: 'bride',
      label: lang === 'bn' ? 'কনে পক্ষ · সায়নী' : 'Team Bride',
      sub: lang === 'bn' ? 'Team Bride' : `${WEDDING_DATA.couple.bride}’s side`,
      Icon: MukutIcon,
    },
    {
      id: 'groom',
      label: lang === 'bn' ? 'বর পক্ষ · প্রত্যূষ' : 'Team Groom',
      sub: lang === 'bn' ? 'Team Groom' : `${WEDDING_DATA.couple.groom}’s side`,
      Icon: ToporIcon,
    },
  ];

  return (
    <div>
      <span className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted">
        Which side are you celebrating with? (optional)
      </span>
      <div className="mt-2 grid grid-cols-2 gap-2.5">
        {options.map(({ id, label, sub, Icon }) => {
          const active = side === id;
          return (
            <motion.button
              key={id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              aria-pressed={active}
              onClick={() => {
                soundEngine.playSoftTick();
                onChange(active ? null : id);
              }}
              className={`flex min-h-[52px] items-center justify-center gap-2.5 rounded-sm border px-3 py-2 text-left transition-colors ${
                active
                  ? 'border-sindoor bg-sindoor text-ivory shadow-sm'
                  : 'border-kansa/50 bg-cream/45 text-ink hover:border-sindoor/60 hover:bg-cream'
              }`}
            >
              <Icon active={active} />
              <span className="flex flex-col leading-tight">
                <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em]">
                  {label}
                </span>
                <span
                  className={`mt-0.5 font-serif text-xs italic ${
                    active ? 'text-kansa-light' : 'text-kansa-muted'
                  }`}
                >
                  {sub}
                </span>
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export default function RsvpSection() {
  const { lang } = useLang();
  const [choice, setChoice] = useState(null); // null | 'yes' | 'no'
  const [side, setSide] = useState(null); // null | 'bride' | 'groom'
  const [senderName, setSenderName] = useState(GUEST.name || '');
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState('');

  const sideLabel =
    side === 'bride'
      ? `Team Bride (${WEDDING_DATA.couple.bride}’s side)`
      : side === 'groom'
        ? `Team Groom (${WEDDING_DATA.couple.groom}’s side)`
        : '';

  const openWhatsApp = (text) => {
    const phone = (WEDDING_DATA?.couple?.whatsappNumber || '').replace(/[^\d]/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSelectYes = () => {
    soundEngine.playPradipLit();
    setChoice('yes');
  };

  const handleSelectNo = () => {
    soundEngine.playSoftTick();
    setChoice('no');
  };

  const handleSendYes = (e) => {
    e.preventDefault();
    const count = Math.max(1, Math.min(25, Number(guests) || 1));
    const who = senderName.trim();
    const lines = [
      'Hi Sayanee and Pratyush,',
      '',
      'Thank you for inviting us! I will definitely be there to celebrate your special day.',
      '',
      `There will be ${count} of us from my family attending the wedding.`,
    ];
    if (sideLabel) {
      lines.push(`Side: ${sideLabel}`);
    }
    if (note.trim()) {
      lines.push('', `Additional note: ${note.trim()}`);
    }
    if (who) {
      lines.push('', `With love,`, who);
    }
    soundEngine.playShubhoDrishti();
    window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
    openWhatsApp(lines.join('\n'));
    toast('Opening WhatsApp to confirm your arrival');
  };

  const handleSendNo = (e) => {
    e.preventDefault();
    const who = senderName.trim();
    const lines = [
      'Hi Sayanee and Pratyush,',
      '',
      "Thank you so much for inviting me. Unfortunately, I won't be able to make it to your wedding, and I'm really sorry about that.",
      '',
      "I wish you both a wonderful celebration. Hopefully, we'll catch up soon and I'll make it up to you!",
    ];
    if (sideLabel) {
      lines.push('', `Side: ${sideLabel}`);
    }
    if (note.trim()) {
      lines.push('', `Blessings & note: ${note.trim()}`);
    }
    lines.push('', 'Wishing you both a lifetime of happiness.');
    if (who) {
      lines.push(who);
    }
    soundEngine.playSoftTick();
    openWhatsApp(lines.join('\n'));
    toast('Opening WhatsApp with your warm wishes');
  };

  const visibleThalas = Math.min(guests, MAX_VISIBLE_THALAS);
  const extraGuests = Math.max(0, guests - MAX_VISIBLE_THALAS);

  return (
    <section
      id="rsvp"
      className="relative mx-auto max-w-4xl scroll-mt-20 px-4 py-14 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="rajbari-frame relative overflow-hidden bg-ivory px-5 py-8 text-center sm:px-12 sm:py-11"
      >
        {/* Delicate corner alpona filigree inside the reply card */}
        <AlponaCorner className="pointer-events-none absolute left-1 top-1 h-9 w-9 opacity-35" />
        <AlponaCorner className="pointer-events-none absolute right-1 top-1 h-9 w-9 rotate-90 opacity-35" />
        <AlponaCorner className="pointer-events-none absolute bottom-1 left-1 h-9 w-9 -rotate-90 opacity-35" />
        <AlponaCorner className="pointer-events-none absolute bottom-1 right-1 h-9 w-9 rotate-180 opacity-35" />

        <AnimatePresence mode="wait">
          {choice && <WaxSeal mode={choice} />}
        </AnimatePresence>

        <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-kansa-muted">
          {lang === 'bn' ? (
            <span lang="bn" className="font-bengali text-xs">শুভ উপস্থিতি · উত্তর পত্র</span>
          ) : (
            'Confirm Your Presence · Biye Patro Reply'
          )}
        </p>

        <h2 className="mt-1.5 font-serif text-4xl font-semibold text-sindoor sm:text-5xl">
          {lang === 'bn' ? <span lang="bn" className="font-bengali">উপস্থিতি জানান</span> : 'RSVP'}
        </h2>

        {GUEST.name && (
          <p className="mt-2 font-script text-2xl text-sindoor/90 sm:text-3xl">
            {lang === 'bn' ? `প্রিয় ${GUEST.name},` : `For ${GUEST.name}`}
          </p>
        )}

        <p className="mx-auto mt-3 max-w-lg font-serif text-base leading-relaxed text-ink/85 sm:text-lg">
          We would love to know if you can make it! Please let us know your final decision by{' '}
          <span className="font-semibold text-sindoor">16th January 2027</span> so we can plan accordingly.
        </p>

        <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSelectYes}
            aria-pressed={choice === 'yes'}
            className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              choice === 'yes'
                ? 'border-sindoor bg-sindoor text-ivory shadow-sm'
                : 'border-sindoor bg-sindoor/95 text-ivory hover:bg-sindoor-deep'
            }`}
          >
            {choice === 'yes' && <Check className="h-4 w-4" />}
            <span>Yes, I&apos;ll be there</span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSelectNo}
            aria-pressed={choice === 'no'}
            className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
              choice === 'no'
                ? 'border-sindoor bg-cream text-sindoor shadow-sm'
                : 'border-kansa/70 bg-cream/70 text-ink hover:bg-cream'
            }`}
          >
            {choice === 'no' && <Check className="h-4 w-4 text-sindoor" />}
            <span>Sorry, I can&apos;t make it</span>
          </motion.button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {choice === 'yes' && (
            <motion.form
              key="rsvp-yes-form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onSubmit={handleSendYes}
              className="overflow-hidden text-left"
            >
              <div className="mx-auto mt-7 max-w-xl space-y-5 border-t border-kansa/25 pt-6">
                <SidePicker side={side} onChange={setSide} lang={lang} />

                {!GUEST.name && (
                  <div>
                    <label
                      htmlFor="rsvp-name-yes"
                      className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted"
                    >
                      Your Name (optional)
                    </label>
                    <input
                      id="rsvp-name-yes"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="So Sayanee & Pratyush know who is writing"
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-kansa/45 bg-cream/40 px-3 py-2 font-serif text-base text-ink placeholder:text-ink/40"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted"
                  >
                    Number of people attending from your family (including yourself)
                  </label>

                  <div className="mt-2.5 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => {
                          soundEngine.playSoftTick();
                          setGuests((g) => Math.max(1, g - 1));
                        }}
                        aria-label="Decrease guest count"
                        className="flex h-11 w-11 items-center justify-center rounded-sm border border-kansa/55 bg-cream text-sindoor transition-colors hover:bg-kansa/15"
                      >
                        <Minus className="h-4 w-4" />
                      </motion.button>
                      <input
                        id="rsvp-guests"
                        type="number"
                        min={1}
                        max={25}
                        value={guests}
                        onChange={(e) =>
                          setGuests(Math.max(1, Math.min(25, parseInt(e.target.value, 10) || 1)))
                        }
                        className="h-11 w-16 rounded-sm border border-kansa/55 bg-ivory text-center font-serif text-xl font-semibold text-sindoor"
                      />
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.92 }}
                        onClick={() => {
                          soundEngine.playSoftTick();
                          setGuests((g) => Math.min(25, g + 1));
                        }}
                        aria-label="Increase guest count"
                        className="flex h-11 w-11 items-center justify-center rounded-sm border border-kansa/55 bg-cream text-sindoor transition-colors hover:bg-kansa/15"
                      >
                        <Plus className="h-4 w-4" />
                      </motion.button>
                    </div>

                    {/* Playful brass Pritibhoj thalas lighting up per guest */}
                    <div
                      aria-hidden="true"
                      className="flex flex-wrap items-center gap-1 rounded-sm border border-kansa/25 bg-cream/35 px-2.5 py-1.5"
                    >
                      {Array.from({ length: visibleThalas }).map((_, idx) => (
                        <motion.span
                          key={idx}
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.25, ease: LUXURY_EASE }}
                        >
                          <BrassThalaIcon active />
                        </motion.span>
                      ))}
                      {extraGuests > 0 && (
                        <span className="pl-1 font-sans text-[11px] font-semibold text-sindoor">
                          +{extraGuests}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rsvp-note-yes"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted"
                  >
                    Additional notes (optional)
                  </label>
                  <textarea
                    id="rsvp-note-yes"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Optional note or warm wishes for Sayanee & Pratyush..."
                    className="mt-2 w-full rounded-sm border border-kansa/45 bg-cream/40 px-3 py-2 font-serif text-base text-ink placeholder:text-ink/40"
                  />
                </div>

                <div className="pt-1 text-center">
                  <p className="mb-3 font-serif text-sm italic text-kansa-muted">
                    {guests} {guests === 1 ? 'Pritibhoj seat' : 'Pritibhoj seats'}
                    {sideLabel ? ` · ${sideLabel}` : ''}
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-sindoor px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-sindoor-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Notify on WhatsApp</span>
                  </motion.button>
                </div>
              </div>
            </motion.form>
          )}

          {choice === 'no' && (
            <motion.form
              key="rsvp-no-form"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              onSubmit={handleSendNo}
              className="overflow-hidden text-left"
            >
              <div className="mx-auto mt-7 max-w-xl space-y-4 border-t border-kansa/25 pt-6">
                <p className="text-center font-serif text-base italic text-ink/80">
                  We&apos;ll truly miss having you there—feel free to add a short blessing before sending your reply.
                </p>

                <SidePicker side={side} onChange={setSide} lang={lang} />

                {!GUEST.name && (
                  <div>
                    <label
                      htmlFor="rsvp-name-no"
                      className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted"
                    >
                      Your Name (optional)
                    </label>
                    <input
                      id="rsvp-name-no"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="So Sayanee & Pratyush know who is writing"
                      className="mt-2 min-h-[44px] w-full rounded-sm border border-kansa/45 bg-cream/40 px-3 py-2 font-serif text-base text-ink placeholder:text-ink/40"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-note-no"
                    className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted"
                  >
                    Send your blessings or note (optional)
                  </label>
                  <textarea
                    id="rsvp-note-no"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Wishing Sayanee & Pratyush a lifetime of joy..."
                    className="mt-2 w-full rounded-sm border border-kansa/45 bg-cream/40 px-3 py-2 font-serif text-base text-ink placeholder:text-ink/40"
                  />
                </div>

                <div className="pt-1 text-center">
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-sindoor bg-sindoor px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-sindoor-deep"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Send Wishes on WhatsApp</span>
                  </motion.button>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

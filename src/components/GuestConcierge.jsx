import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Check, Minus, Plus } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { soundEngine } from '../utils/soundEngine';
import { toast } from '../utils/toast';
import { useLang } from '../context/LangContext';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

function EveningTimeline() {
  const { lang } = useLang();

  return (
    <div className="mt-8">
      <ol className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-transparent via-kansa/60 to-transparent lg:block"
        />
        {WEDDING_DATA.ceremonyTimeline.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, delay: i * 0.09, ease: LUXURY_EASE }}
            className="relative flex flex-col"
          >
            <div className="relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-kansa bg-sindoor font-serif text-sm font-semibold text-ivory">
              0{i + 1}
            </div>
            <div className="mt-3 flex-1 rounded-sm border border-kansa/35 bg-ivory/85 p-4 text-center">
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
                {step.time}
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold leading-tight text-ink">
                {lang === 'bn' ? <span lang="bn" className="font-bengali">{step.bengali}</span> : step.title}
              </h3>
              {step.title !== 'Feast' && (
                <p lang="bn" className="mt-0.5 font-bengali text-xs text-kansa-muted">
                  {lang === 'bn' ? step.title : step.bengali}
                </p>
              )}
              <p className="mt-2 font-serif text-sm italic leading-relaxed text-ink/75">
                {step.detail}
              </p>
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function RsvpSection() {
  const { lang } = useLang();
  const [choice, setChoice] = useState(null); // null | 'yes' | 'no'
  const [guests, setGuests] = useState(1);
  const [note, setNote] = useState('');

  const openWhatsApp = (text) => {
    const phone = (WEDDING_DATA?.couple?.whatsappNumber || '').replace(/[^\d]/g, '');
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSelectYes = () => {
    soundEngine.playSoftTick();
    setChoice('yes');
  };

  const handleSelectNo = () => {
    soundEngine.playSoftTick();
    setChoice('no');
    const noMsg = [
      'Hi Sayanee and Pratyush,',
      '',
      "Thank you so much for inviting me. Unfortunately, I won't be able to make it to your wedding, and I'm really sorry about that.",
      '',
      "I wish you both a wonderful celebration. Hopefully, we'll catch up soon and I'll make it up to you!",
      '',
      'Wishing you both a lifetime of happiness.',
    ].join('\n');
    openWhatsApp(noMsg);
    toast('Opening WhatsApp with your response');
  };

  const handleSendYes = (e) => {
    e.preventDefault();
    const count = Math.max(1, Math.min(25, Number(guests) || 1));
    const lines = [
      'Hi Sayanee and Pratyush,',
      '',
      'Thank you for inviting us! I will definitely be there to celebrate your special day.',
      '',
      `There will be ${count} of us from my family attending the wedding.`,
    ];
    if (note.trim()) {
      lines.push('', `Additional note: ${note.trim()}`);
    }
    soundEngine.playShubhoDrishti();
    window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
    openWhatsApp(lines.join('\n'));
    toast('Opening WhatsApp to confirm your arrival');
  };

  return (
    <motion.div
      id="rsvp"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: LUXURY_EASE }}
      className="alpona-frame mx-auto mt-12 max-w-2xl scroll-mt-24 bg-ivory px-5 py-7 text-center sm:mt-16 sm:px-10 sm:py-9"
    >
      <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.24em] text-kansa-muted">
        {lang === 'bn' ? <span lang="bn" className="font-bengali text-xs">শুভ উপস্থিতি</span> : 'Confirm Your Presence'}
      </p>
      <h2 className="mt-1.5 font-serif text-4xl font-semibold text-sindoor sm:text-5xl">
        RSVP
      </h2>
      <p className="mx-auto mt-3 max-w-lg font-serif text-base leading-relaxed text-ink/85 sm:text-lg">
        We would love to know if you can make it! Please let us know your final decision by{' '}
        <span className="font-semibold text-sindoor">16th January 2027</span> so we can plan accordingly.
      </p>

      <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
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
        </button>

        <button
          type="button"
          onClick={handleSelectNo}
          aria-pressed={choice === 'no'}
          className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
            choice === 'no'
              ? 'border-sindoor bg-cream text-sindoor'
              : 'border-kansa/70 bg-cream/70 text-ink hover:bg-cream'
          }`}
        >
          <span>Sorry, I can&apos;t make it.</span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {choice === 'yes' && (
          <motion.form
            key="rsvp-yes-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            onSubmit={handleSendYes}
            className="overflow-hidden text-left"
          >
            <div className="mt-6 space-y-4 border-t border-kansa/25 pt-5">
              <div>
                <label htmlFor="rsvp-guests" className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted">
                  Number of people attending from your family (including yourself)
                </label>
                <div className="mt-2 inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSoftTick();
                      setGuests((g) => Math.max(1, g - 1));
                    }}
                    aria-label="Decrease guest count"
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-kansa/55 bg-cream text-sindoor transition-colors hover:bg-kansa/15"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <input
                    id="rsvp-guests"
                    type="number"
                    min={1}
                    max={25}
                    value={guests}
                    onChange={(e) => setGuests(Math.max(1, Math.min(25, parseInt(e.target.value, 10) || 1)))}
                    className="h-10 w-16 rounded-sm border border-kansa/55 bg-ivory text-center font-serif text-lg font-semibold text-sindoor"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playSoftTick();
                      setGuests((g) => Math.min(25, g + 1));
                    }}
                    aria-label="Increase guest count"
                    className="flex h-10 w-10 items-center justify-center rounded-sm border border-kansa/55 bg-cream text-sindoor transition-colors hover:bg-kansa/15"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="rsvp-note" className="block font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-kansa-muted">
                  Additional notes (optional)
                </label>
                <textarea
                  id="rsvp-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Optional note or warm wishes for Sayanee & Pratyush..."
                  className="mt-2 w-full rounded-sm border border-kansa/45 bg-cream/40 px-3 py-2 font-serif text-base text-ink placeholder:text-ink/40"
                />
              </div>

              <div className="pt-1 text-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-sindoor px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-sindoor-deep"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Notify on WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function GuestConcierge() {
  const { lang } = useLang();

  return (
    <section id="concierge" className="mx-auto max-w-5xl scroll-mt-20 px-4 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7, ease: LUXURY_EASE }}
        className="text-center sm:flex sm:items-end sm:justify-between sm:border-b sm:border-kansa/35 sm:pb-5 sm:text-left"
      >
        <h2 className="font-serif text-4xl font-semibold text-sindoor sm:text-5xl">
          {lang === 'bn' ? <span lang="bn" className="font-bengali">জেনে রাখার বিষয়</span> : 'Things To Know'}
        </h2>
        <p className="mt-2 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-kansa-muted sm:mt-0">
          {lang === 'bn'
            ? `সন্ধ্যার অনুষ্ঠানসূচি · ${WEDDING_DATA.couple.weddingDateLabel}`
            : `Evening Flow · ${WEDDING_DATA.couple.weddingDateLabel}`}
        </p>
      </motion.div>

      <EveningTimeline />

      <div className="mt-10 border-y border-kansa/40 bg-ivory/70 px-4 py-6 sm:mt-12 sm:px-10 sm:py-8">
        <div className="grid gap-8 md:grid-cols-3">
          {WEDDING_DATA.concierge.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: LUXURY_EASE }}
              className="border-b border-kansa/20 pb-6 last:border-b-0 md:border-b-0 md:pb-0"
            >
              <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-kansa-muted">
                0{idx + 1} · {item.label}
              </p>
              <h3 className="mt-1.5 break-words font-serif text-2xl font-semibold text-ink">
                {item.value}
              </h3>
              <p className="mt-2 font-serif text-base leading-relaxed text-ink/80">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <RsvpSection />
    </section>
  );
}

import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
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
            <div className="relative z-10 mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-kansa-light/80 bg-sindoor font-serif text-sm font-semibold text-ivory shadow-[0_0_0_3px_#FBF6EE,0_0_0_4px_rgba(184,138,46,0.45)]">
              0{i + 1}
            </div>
            <div className="alpona-frame mt-3 flex-1 rounded-md bg-ivory/90 p-4 text-center transition-transform hover:-translate-y-0.5">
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

      <div className="rajbari-frame mt-10 rounded-md bg-ivory/90 px-4 py-6 sm:mt-12 sm:px-6 sm:py-8">
        <div className="grid gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-kansa/25">
          {WEDDING_DATA.concierge.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: LUXURY_EASE }}
              className="border-b border-kansa/20 pb-6 last:border-b-0 md:border-b-0 md:px-6 md:pb-0"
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

    </section>
  );
}

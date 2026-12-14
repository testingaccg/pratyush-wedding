import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Images } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import RoyalArtwork from './RoyalArtwork';
import ProtectedPhoto from './ProtectedPhoto';
import { soundEngine } from '../utils/soundEngine';
import { useModal } from '../utils/useModal';
import { useLang } from '../context/LangContext';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

export default function StoryGallery() {
  const { lang } = useLang();
  const [activeIdx, setActiveIdx] = useState(null);

  // Flatten chapter photos for the full images-only carousel (falls back to artwork when photos are empty)
  const slides = useMemo(() => {
    const out = [];
    WEDDING_DATA.gallery.forEach((chapter, chapterIdx) => {
      const list = Array.isArray(chapter.photos) && chapter.photos.length > 0
        ? chapter.photos.map((src, pIdx) => ({
            id: `${chapter.id}-${pIdx}`,
            src,
            variant: chapter.variant,
            alt: `${chapter.title} photo ${pIdx + 1}`,
            chapterIdx,
            chapterTitle: chapter.title,
            chapterSubtitle: chapter.subtitle,
          }))
        : [
            {
              id: chapter.id,
              src: chapter.image || null,
              variant: chapter.variant,
              alt: chapter.title,
              chapterIdx,
              chapterTitle: chapter.title,
              chapterSubtitle: chapter.subtitle,
            },
          ];
      out.push(...list);
    });
    return out;
  }, []);

  const openChapter = (chapterIdx) => {
    const firstSlide = slides.findIndex((s) => s.chapterIdx === chapterIdx);
    soundEngine.playSoftTick();
    setActiveIdx(firstSlide >= 0 ? firstSlide : 0);
  };

  const openSlide = (idx) => {
    soundEngine.playSoftTick();
    setActiveIdx(idx);
  };

  const close = () => {
    soundEngine.playSoftTick();
    setActiveIdx(null);
  };

  const prev = () => {
    soundEngine.playSoftTick();
    setActiveIdx((i) => (i === 0 ? slides.length - 1 : i - 1));
  };

  const next = () => {
    soundEngine.playSoftTick();
    setActiveIdx((i) => (i === slides.length - 1 ? 0 : i + 1));
  };

  const dialogRef = useModal(activeIdx !== null, close, {
    onKey: (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    },
  });

  const [touchX, setTouchX] = useState(null);
  const onTouchStart = (e) => setTouchX(e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
    setTouchX(null);
  };

  const activeSlide = activeIdx !== null ? slides[activeIdx] : null;
  const thumbStripRef = useRef(null);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 640
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key?.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (
        (mod && (key === 's' || key === 'u')) ||
        (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    const activeThumb = thumbStripRef.current?.children?.[activeIdx];
    activeThumb?.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [activeIdx]);

  return (
    <section id="story" className="scroll-mt-20 bg-cream/65 py-14 sm:py-24">
      <div className="mx-auto max-w-[1320px] px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.7, ease: LUXURY_EASE }}
          className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left"
        >
          <div>
            <h2 className="font-serif text-4xl font-semibold text-sindoor sm:text-5xl">
              {lang === 'bn' ? <span lang="bn" className="font-bengali">স্মৃতির অ্যালবাম</span> : 'Moments We Cherish'}
            </h2>
            <p className="mt-2 max-w-xl font-serif text-lg italic text-ink/75">
              Glimpses into our story—from college days in Pondicherry to forever together.
            </p>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => openSlide(0)}
            className="btn-biye-primary inline-flex min-h-[46px] shrink-0 items-center gap-2 px-5 py-2.5 font-sans text-[11px] font-semibold uppercase tracking-[0.16em]"
          >
            <Images className="h-4 w-4 text-kansa-light" />
            Open Full Story Carousel
          </motion.button>
        </motion.div>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
          {WEDDING_DATA.gallery.map((item, idx) => {
            const thumb = item.photos?.[0] || item.image;
            const photoCount = Array.isArray(item.photos) ? item.photos.length : 0;
            return (
              <motion.button
                key={item.id}
                onClick={() => openChapter(idx)}
                aria-label={`Open photos for ${item.title}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: LUXURY_EASE }}
                whileHover={{ y: -4 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-sm border border-kansa/45 bg-ivory p-3 text-left transition-colors hover:border-sindoor/55"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-kansa-light/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                />
                <div className="w-full shrink-0 border border-kansa/30 bg-cream/90 p-2">
                  <div
                    onContextMenu={(e) => e.preventDefault()}
                    className="protected-photo-wrap relative h-[360px] w-full overflow-hidden border border-kansa/45 bg-indigoNight sm:h-[370px]"
                  >
                    {thumb ? (
                      <>
                        <motion.div
                          initial={{ filter: 'sepia(0.28) saturate(0.86) contrast(1.03)' }}
                          whileInView={{ filter: 'sepia(0) saturate(1.04) contrast(1.02)' }}
                          viewport={{ once: true, amount: 0.45 }}
                          transition={{ duration: 1.1, ease: LUXURY_EASE }}
                          className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                        >
                          <ProtectedPhoto
                            src={thumb}
                            alt={item.title}
                            fit="cover"
                            focusY={item.id === '02' ? (isMobile ? 0.72 : 0.62) : 0.25}
                          />
                        </motion.div>
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#5E0B10]/10 via-transparent to-[#E4C77B]/12 mix-blend-multiply"
                        />
                        {/* Transparent shield intercepts right-click / long-press off the img */}
                        <span
                          aria-hidden="true"
                          onContextMenu={(e) => e.preventDefault()}
                          className="absolute inset-0 z-[5] select-none"
                        />
                        {photoCount > 1 && (
                          <span className="pointer-events-none absolute bottom-2 right-2 z-10 rounded-full border border-kansa-light/60 bg-indigoNight/80 px-2.5 py-0.5 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
                            {photoCount} Photos
                          </span>
                        )}
                      </>
                    ) : (
                      <RoyalArtwork
                        variant={item.variant}
                        className="transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                  </div>
                </div>
                <div className="pt-3">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-serif text-sm italic text-ink/75">
                    {item.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Images-Only Lightbox Carousel */}
      <AnimatePresence>
        {activeSlide && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-y-auto bg-indigoNight/90 p-2.5 backdrop-blur-md sm:p-4"
            onClick={close}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Story photo ${activeIdx + 1} of ${slides.length}`}
              tabIndex={-1}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              className="flex w-full max-w-3xl flex-col items-center focus:outline-none"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="mb-3 flex max-w-full flex-wrap items-center justify-center gap-1.5"
              >
                {WEDDING_DATA.gallery.map((chapter, cIdx) => {
                  const isCurrent = activeSlide?.chapterIdx === cIdx;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => openChapter(cIdx)}
                      className={`min-h-[34px] rounded-full border px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                        isCurrent
                          ? 'border-kansa-light bg-sindoor text-ivory shadow-sm'
                          : 'border-ivory/25 bg-indigoNight/75 text-ivory/80 hover:border-kansa-light/60 hover:text-ivory'
                      }`}
                    >
                      {chapter.location || chapter.title}
                    </button>
                  );
                })}
              </div>

              <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 12 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 12 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full overflow-hidden rounded-sm border border-kansa/55 bg-indigoNight shadow-2xl"
              >
                <button
                  onClick={close}
                  data-autofocus
                  aria-label="Close carousel"
                  className="absolute right-2.5 top-2.5 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-sindoor text-ivory shadow-md transition-transform hover:scale-105 hover:bg-sindoor-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kansa-light focus-visible:ring-offset-2 sm:right-3 sm:top-3 sm:h-11 sm:w-11"
                >
                  <X className="h-4 w-4" />
                </button>

                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="protected-photo-wrap relative aspect-[4/3] max-h-[68dvh] w-full overflow-hidden sm:aspect-[16/10]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.id}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      className="h-full w-full"
                    >
                      {activeSlide.src ? (
                        <ProtectedPhoto
                          src={activeSlide.src}
                          alt={activeSlide.alt}
                          fit="contain"
                          className="bg-indigoNight sepia-[0.06] contrast-[1.02]"
                        />
                      ) : (
                        <RoyalArtwork variant={activeSlide.variant} />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {/* Transparent shield + faint corner watermark */}
                  <div
                    aria-hidden="true"
                    onContextMenu={(e) => e.preventDefault()}
                    className="absolute inset-0 z-[5] flex select-none items-end justify-end p-3"
                  >
                    <span className="font-serif text-[10px] tracking-[0.22em] text-ivory/20">
                      {WEDDING_DATA.couple.monogram} · {WEDDING_DATA.couple.hashtag}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous photo"
                    className="absolute left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/95 text-sindoor shadow-md transition-transform hover:scale-105 sm:left-3 sm:h-11 sm:w-11"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next photo"
                    className="absolute right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/95 text-sindoor shadow-md transition-transform hover:scale-105 sm:right-3 sm:h-11 sm:w-11"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>

                  <span className="absolute bottom-3 left-3 rounded-sm bg-sindoor/90 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory">
                    {activeIdx + 1} / {slides.length}
                  </span>
                </div>
              </motion.div>

              {activeSlide?.chapterSubtitle && (
                <p
                  onClick={(e) => e.stopPropagation()}
                  className="mt-2.5 max-w-xl px-3 text-center font-serif text-sm italic text-kansa-light/90 sm:text-base"
                >
                  {activeSlide.chapterTitle} — {activeSlide.chapterSubtitle}
                </p>
              )}

              <div
                ref={thumbStripRef}
                onClick={(e) => e.stopPropagation()}
                className="mt-4 flex w-full max-w-3xl items-center gap-2.5 overflow-x-auto px-2 py-1"
              >
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => openSlide(i)}
                    aria-label={`View photo ${i + 1}`}
                    aria-current={i === activeIdx ? 'true' : undefined}
                    className={`relative h-12 w-16 shrink-0 overflow-hidden rounded-sm border-2 transition-[transform,opacity,border-color] ${
                      i === activeIdx
                        ? 'scale-105 border-kansa-light shadow-lg'
                        : 'border-ivory/25 opacity-60 hover:opacity-100'
                    }`}
                  >
                    {s.src ? (
                      <ProtectedPhoto src={s.src} alt="" fit="cover" watermark={false} />
                    ) : (
                      <RoyalArtwork variant={s.variant} />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

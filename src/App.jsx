import { useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import AmbientCanvas from './components/AmbientCanvas';
import ShubhoDrishtiIntro from './components/ShubhoDrishtiIntro';
import Navbar from './components/Navbar';
import MusicToggle from './components/MusicToggle';
import HeroSection from './components/HeroSection';
import SacredThreadEvents from './components/SacredThreadEvents';
import FiligreeDivider from './components/FiligreeDivider';
import StoryGallery from './components/StoryGallery';
import CoupleQuiz from './components/CoupleQuiz';
import GuestConcierge from './components/GuestConcierge';
import CoutureCrest from './components/CoutureCrest';
import Toaster from './components/Toaster';
import PetalButton from './components/PetalButton';
import HostLinkMaker from './components/HostLinkMaker';
import { IS_HOST, GUEST } from './utils/guest';
import { soundEngine } from './utils/soundEngine';
import { toast } from './utils/toast';
import { WEDDING_DATA } from './data/weddingData';
import { LangProvider } from './context/LangContext';

export default function App() {
  const [entered, setEntered] = useState(false);
  // null = undecided (before the doors open). The door tap itself starts the
  // music inside the user gesture via soundEngine.beginCelebration().
  const [musicPlaying, setMusicPlaying] = useState(null);
  const [tattwaKey, setTattwaKey] = useState(0);

  useEffect(() => {
    soundEngine.onPlaybackChange = (playing) => setMusicPlaying(playing);
    soundEngine.startMusic();

    // If the browser blocks unmuted autoplay on initial load, start on the very first gesture.
    const unlockOnGesture = () => {
      if (soundEngine.desiredPlaying && !soundEngine.usingMp3) {
        soundEngine.startMusic();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });

    return () => {
      soundEngine.onPlaybackChange = null;
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
    };
  }, []);

  const handleEnter = () => {
    setEntered(true);
    setMusicPlaying(true);
  };

  const launchTattwa = () => {
    const next = tattwaKey + 1;
    setTattwaKey(next);
    soundEngine.playHoludSplash();
    window.dispatchEvent(new CustomEvent('wedding-petal-burst'));
    const guestQuip = GUEST.name
      ? `${GUEST.name}, the Tattwa Ilish insists you save room for Macher Paturi & Nolen Gur!`
      : 'Two Tattwa Ilish in Topor & Mukut just did a victory shimmy for Sayanee & Pratyush!';
    const quips = [
      guestQuip,
      'শুভ তত্ত্ব · Tattwa Ilish brings sweet blessings & zero wedding-diet rules!',
      'Pondicherry-to-Kolkata vibe check: 10/10 Ilish energy.',
      'শুভ বিবাহ · Dancing Ilish confirms Feast begins 7:00 PM onwards!',
    ];
    toast(quips[(next - 1) % quips.length]);
  };

  return (
    <LangProvider>
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen bg-ivory text-ink">
        {/* Subtle Handmade Cotton Deckle Paper Grain Overlay */}
        <svg className="paper-grain" aria-hidden="true">
          <filter id="cottonPaperNoise">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#cottonPaperNoise)" />
        </svg>

        <AmbientCanvas />

        {!entered && <ShubhoDrishtiIntro onEnter={handleEnter} />}

        {entered && <Navbar />}
        {entered && <PetalButton />}

        <MusicToggle isPlaying={musicPlaying} onToggle={() => setMusicPlaying((p) => !p)} />
        <Toaster />

        <motion.main
          initial={{ opacity: 0 }}
          animate={{ opacity: entered ? 1 : 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
          {...(!entered ? { inert: '', 'aria-hidden': true } : {})}
        >
          <HeroSection />
          <SacredThreadEvents />
          <FiligreeDivider variant="lotus" />
          <StoryGallery />
          <FiligreeDivider variant="lotus" />
          <CoupleQuiz />
          <FiligreeDivider variant="kalash" />
          <GuestConcierge />
          {IS_HOST && <HostLinkMaker />}
        </motion.main>

        <footer className="relative overflow-hidden border-t border-kansa/45 bg-sindoor pb-24 pt-9 text-center text-ivory sm:pb-14 sm:pt-10">
          {tattwaKey > 0 && (
            <div key={tattwaKey} className="tattwa-glide pointer-events-none absolute bottom-6 left-0 z-10 flex w-60 items-end gap-1" aria-hidden="true">
              {/* Bride Ilish (Sayanee) wearing Shola Mukut & Sindoor Bindi */}
              <svg viewBox="0 0 220 130" className="h-auto w-28 drop-shadow-md">
                <g transform="translate(132, 10) rotate(8)">
                  <path d="M 8 34 L 6 22 L 13 26 L 17 13 L 21 20 L 24 6 L 27 20 L 31 13 L 35 26 L 42 22 L 40 34 Q 24 38 8 34 Z" fill="#FBF6EE" stroke="#E4C77B" strokeWidth="1.4" strokeLinejoin="round" />
                  <circle cx="24" cy="4" r="2.5" fill="#8E141C" />
                </g>
                <path d="M 48 76 C 78 40, 148 38, 192 74 C 148 110, 78 108, 48 76 Z" fill="#FBF6EE" stroke="#E4C77B" strokeWidth="2.2" />
                <path d="M 48 76 L 16 54 Q 28 76 16 98 Z" fill="#E4C77B" stroke="#FBF6EE" strokeWidth="1.6" />
                <circle cx="154" cy="58" r="2.8" fill="#8E141C" />
                <circle cx="164" cy="68" r="3.6" fill="#261718" />
                <path d="M 176 80 Q 182 84 187 79" fill="none" stroke="#8E141C" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {/* Groom Ilish (Pratyush) wearing Conical Topor */}
              <svg viewBox="0 0 220 130" className="h-auto w-28 drop-shadow-md">
                <g transform="translate(128, 6) rotate(12)">
                  <path d="M 14 34 L 22 4 L 30 34 Z" fill="#FBF6EE" stroke="#E4C77B" strokeWidth="1.6" />
                  <ellipse cx="22" cy="34" rx="13" ry="4" fill="#FBF6EE" stroke="#E4C77B" strokeWidth="1.4" />
                  <circle cx="22" cy="4" r="2.5" fill="#8E141C" />
                </g>
                <path d="M 48 76 C 78 40, 148 38, 192 74 C 148 110, 78 108, 48 76 Z" fill="#FBF6EE" stroke="#E4C77B" strokeWidth="2.2" />
                <path d="M 48 76 L 16 54 Q 28 76 16 98 Z" fill="#E4C77B" stroke="#FBF6EE" strokeWidth="1.6" />
                <circle cx="164" cy="68" r="3.6" fill="#261718" />
                <path d="M 176 80 Q 182 84 187 79" fill="none" stroke="#8E141C" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
          )}

          <button
            type="button"
            onClick={launchTattwa}
            aria-label="Make the Tattwa Ilish fish dance"
            className="mx-auto inline-flex flex-col items-center rounded-sm p-1 transition-transform hover:scale-105 active:scale-95"
          >
            <CoutureCrest light className="h-14 w-36" />
            <span className="mt-1 inline-flex items-center gap-1.5 rounded-sm border border-kansa-light/40 bg-sindoor-deep/70 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-kansa-light">
              <span lang="bn" className="font-bengali text-xs normal-case tracking-normal">মাছের নাচ</span>
              · Tap for Tattwa Ilish Dance
            </span>
          </button>

          <p className="px-3 py-1 font-script text-4xl leading-[1.2] text-ivory sm:text-5xl">
            {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
          </p>
          {WEDDING_DATA.couple.bengaliNames && (
            <p lang="bn" className="mt-1 font-bengali text-lg text-kansa-light">
              {WEDDING_DATA.couple.bengaliNames}
            </p>
          )}
          <p className="mt-2 px-4 font-sans text-[11px] uppercase tracking-[0.26em] text-kansa-light">
            {WEDDING_DATA.couple.dateRange} · {WEDDING_DATA.couple.city} · Made with love
          </p>
        </footer>
      </div>
    </MotionConfig>
    </LangProvider>
  );
}

import { lazy, Suspense, useEffect, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import AmbientCanvas from './components/AmbientCanvas';
import ShubhoDrishtiIntro from './components/ShubhoDrishtiIntro';
import Navbar from './components/Navbar';
import MusicToggle from './components/MusicToggle';
import HeroSection from './components/HeroSection';
import SacredThreadEvents from './components/SacredThreadEvents';
import FiligreeDivider from './components/FiligreeDivider';
import CoutureCrest from './components/CoutureCrest';
import Toaster from './components/Toaster';
import PetalButton from './components/PetalButton';
import { IS_HOST } from './utils/guest';
import { soundEngine } from './utils/soundEngine';
import { WEDDING_DATA } from './data/weddingData';
import { LangProvider } from './context/LangContext';

const StoryGallery = lazy(() => import('./components/StoryGallery'));
const CoupleQuiz = lazy(() => import('./components/CoupleQuiz'));
const GuestConcierge = lazy(() => import('./components/GuestConcierge'));
const RsvpSection = lazy(() => import('./components/RsvpSection'));
const HostLinkMaker = lazy(() => import('./components/HostLinkMaker'));

export default function App() {
  const [entered, setEntered] = useState(false);
  // null = undecided (before the doors open). The door tap itself starts the
  // music inside the user gesture via soundEngine.beginCelebration().
  const [musicPlaying, setMusicPlaying] = useState(null);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    soundEngine.onPlaybackChange = (playing) => setMusicPlaying(playing);
    soundEngine.startMusic({ allowSynthFallback: false });

    // If the browser blocks unmuted autoplay on initial load, start on the very first gesture.
    const unlockOnGesture = () => {
      if (soundEngine.desiredPlaying && !soundEngine.usingMp3) {
        soundEngine.startMusic();
      }
    };
    window.addEventListener('pointerdown', unlockOnGesture, { once: true, passive: true });
    window.addEventListener('keydown', unlockOnGesture, { once: true, passive: true });

    // Deter casual image dragging, Ctrl/Cmd+S, View Source, and DevTools shortcuts
    const blockDrag = (e) => {
      if (e.target?.tagName === 'IMG') e.preventDefault();
    };
    const blockSaveAndInspect = (e) => {
      const key = e.key?.toLowerCase();
      const mod = e.ctrlKey || e.metaKey;
      if (
        e.key === 'F12' ||
        (mod && (key === 's' || key === 'u')) ||
        (mod && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener('dragstart', blockDrag);
    window.addEventListener('keydown', blockSaveAndInspect);

    return () => {
      soundEngine.onPlaybackChange = null;
      window.removeEventListener('pointerdown', unlockOnGesture);
      window.removeEventListener('keydown', unlockOnGesture);
      window.removeEventListener('dragstart', blockDrag);
      window.removeEventListener('keydown', blockSaveAndInspect);
    };
  }, []);

  const handleEnter = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setEntered(true);
    setMusicPlaying(true);
  };

  return (
    <LangProvider>
    <MotionConfig reducedMotion="never">
      <div className="relative min-h-screen bg-ivory text-ink">
        {/* Lightweight tiled cotton paper warmth (no live SVG filter) */}
        <div className="paper-grain" aria-hidden="true" />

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
          <Suspense fallback={null}>
            <StoryGallery />
            <FiligreeDivider variant="lotus" />
            <CoupleQuiz />
            <FiligreeDivider variant="kalash" />
            <GuestConcierge />
            <FiligreeDivider variant="lotus" />
            <RsvpSection />
            {IS_HOST && <HostLinkMaker />}
          </Suspense>
        </motion.main>

        <footer className="relative overflow-hidden border-t border-kansa/45 bg-sindoor pb-24 pt-9 text-center text-ivory sm:pb-14 sm:pt-10">
          <CoutureCrest light className="mx-auto h-14 w-36" />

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

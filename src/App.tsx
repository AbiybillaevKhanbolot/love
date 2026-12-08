import { useState, useEffect, useCallback, useRef, type TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  Heart,
  RotateCcw,
  Volume2,
  VolumeX,
  QrCode,
} from 'lucide-react';
import { STORY_CHAPTERS } from './data/chapters';
import { FloatingAtmosphere } from './components/FloatingAtmosphere';
import { QrGate } from './components/QrGate';
import { ChapterVisual } from './components/InteractiveScenes';
import { soundEngine } from './utils/sound';

const COUPLE_REAL_PHOTO = `${import.meta.env.BASE_URL}assets/aistudio/5242240376750416978_a7593e0f.jpg`;

const TOP_MILESTONES = [
  { label: 'Школа', index: 0, finale: false },
  { label: 'Выпускной', index: 2, finale: false },
  { label: 'Примирение', index: 4, finale: false },
  { label: 'Расстояние', index: 6, finale: false },
  { label: 'Наше фото', index: 10, finale: true },
];

function fireRomanticConfetti(intense = false) {
  const colors = ['#E11D48', '#FB7185', '#F43F5E', '#F59E0B', '#EC4899'];
  confetti({
    particleCount: intense ? 95 : 42,
    spread: intense ? 110 : 75,
    origin: { y: intense ? 0.6 : 0.72 },
    colors,
  });

  if (intense) {
    window.setTimeout(() => {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 65,
        origin: { x: 0, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 65,
        origin: { x: 1, y: 0.65 },
        colors,
      });
    }, 220);
  }
}

export default function App() {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('unlock') === 'love' || window.location.hash === '#story';
  });

  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [musicOn, setMusicOn] = useState<boolean>(false);
  const [finaleCelebrated, setFinaleCelebrated] = useState<boolean>(false);
  const [finaleImgError, setFinaleImgError] = useState<boolean>(false);

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const currentChapter = STORY_CHAPTERS[chapterIndex];
  const isLastChapter = chapterIndex === STORY_CHAPTERS.length - 1;

  const openFinale = useCallback(() => {
    setChapterIndex(STORY_CHAPTERS.length - 1);
    setFinaleCelebrated(true);
    soundEngine.playSparkleChime();
    fireRomanticConfetti(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUnlock = useCallback(() => {
    setUnlocked(true);
    setChapterIndex(0);
    setFinaleCelebrated(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('unlock', 'love');
      window.history.replaceState({}, '', url.toString());
    }
    void soundEngine.startMusic();
    soundEngine.playSparkleChime();
    fireRomanticConfetti(true);
  }, []);

  const handleBackToQr = () => {
    setUnlocked(false);
    setFinaleCelebrated(false);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('unlock');
      url.hash = '';
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleToggleMusic = () => {
    void soundEngine.toggleMusic();
  };

  const goNext = useCallback(() => {
    if (!unlocked) return;
    if (!soundEngine.isMusicPlaying()) {
      void soundEngine.startMusic();
    }
    if (finaleCelebrated) return;
    if (isLastChapter) {
      openFinale();
      return;
    }
    const nextIdx = chapterIndex + 1;
    setChapterIndex(nextIdx);
    soundEngine.playTone(523.25 + nextIdx * 24, 0.85, 0.018);
    if (nextIdx === 4 || nextIdx === 9) {
      fireRomanticConfetti(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [chapterIndex, finaleCelebrated, isLastChapter, openFinale, unlocked]);

  const goPrev = useCallback(() => {
    if (!unlocked) return;
    if (finaleCelebrated) {
      setFinaleCelebrated(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (chapterIndex > 0) {
      setChapterIndex((i) => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [chapterIndex, finaleCelebrated, unlocked]);

  const handleTouchStart = (e: TouchEvent<HTMLElement>) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  useEffect(() => {
    const unsubscribe = soundEngine.subscribe(setMusicOn);
    return () => {
      unsubscribe();
      soundEngine.stopMusic();
    };
  }, []);

  useEffect(() => {
    if (!unlocked) return;
    let cancelled = false;
    let cleanupListeners: (() => void) | null = null;

    const tryAutoplay = async () => {
      const started = await soundEngine.startMusic();
      if (!started && !cancelled) {
        const resumeOnGesture = () => {
          void soundEngine.startMusic();
          cleanupListeners?.();
        };
        window.addEventListener('pointerdown', resumeOnGesture);
        window.addEventListener('keydown', resumeOnGesture);
        cleanupListeners = () => {
          window.removeEventListener('pointerdown', resumeOnGesture);
          window.removeEventListener('keydown', resumeOnGesture);
        };
      }
    };
    void tryAutoplay();
    return () => {
      cancelled = true;
      cleanupListeners?.();
    };
  }, [unlocked]);

  useEffect(() => {
    if (!unlocked) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, unlocked]);

  const atmosphereColors = unlocked
    ? currentChapter.palette.heartColors
    : ['#E11D48', '#FB7185', '#EC4899', '#F59E0B'];

  return (
    <div
      className={`relative min-h-screen bg-gradient-to-br transition-colors duration-700 ${
        unlocked
          ? currentChapter.palette.bgGradient
          : 'from-[#FFF0F5] via-[#FFF9FB] to-[#FFE4EC]'
      }`}
    >
      <FloatingAtmosphere
        colors={atmosphereColors}
        intensity={finaleCelebrated || !unlocked ? 'celebration' : 'calm'}
      />

      {!unlocked ? (
        <QrGate onUnlock={handleUnlock} />
      ) : (
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* 3-Zone Top Bar */}
          <header className="w-full max-w-6xl mx-auto px-4 sm:px-8 pt-3.5 pb-2 flex items-center justify-between gap-4 lg:gap-8">
            {/* Zone 1: Brand mark */}
            <button
              type="button"
              onClick={handleBackToQr}
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-rose-950 whitespace-nowrap shrink-0 cursor-pointer hover:text-rose-700 transition-colors min-h-[40px] flex items-center"
            >
              Ханболот & Перизат
            </button>

            {/* Zone 2: Concise milestone links on desktop */}
            <nav
              aria-label="Разделы истории"
              className="hidden lg:flex items-center gap-6 text-sm font-medium text-rose-900/70"
            >
              {TOP_MILESTONES.map((item) => {
                const isActive = item.finale
                  ? finaleCelebrated
                  : !finaleCelebrated && chapterIndex === item.index;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (item.finale) {
                        openFinale();
                      } else {
                        setFinaleCelebrated(false);
                        setChapterIndex(item.index);
                      }
                    }}
                    className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-rose-950 ${
                      isActive ? 'text-rose-700 font-semibold underline underline-offset-4' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: 1 primary action (Music toggle) */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={handleToggleMusic}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-white/85 backdrop-blur-md hover:bg-white text-rose-900 border border-rose-200/80 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] shadow-xs"
              >
                {musicOn ? (
                  <>
                    <Volume2 className="w-4 h-4 text-rose-600" />
                    <span>Aga — Tonight</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-rose-400" />
                    <span>Включить музыку</span>
                  </>
                )}
              </button>
            </div>
          </header>

          {/* Modern Mobile-First Segmented Story Progress Bar */}
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 pb-2">
            <div
              className="grid grid-cols-12 gap-1.5 items-center"
              role="navigation"
              aria-label="Прогресс по главам"
            >
              {STORY_CHAPTERS.map((chap, idx) => {
                const filled = finaleCelebrated || idx <= chapterIndex;
                const current = !finaleCelebrated && idx === chapterIndex;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => {
                      setFinaleCelebrated(false);
                      setChapterIndex(idx);
                    }}
                    aria-label={`Перейти к главе ${chap.indexLabel}`}
                    className="py-2 cursor-pointer group focus-visible:outline-none"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        current
                          ? 'bg-rose-600 scale-y-110 shadow-xs shadow-rose-600/40'
                          : filled
                            ? 'bg-rose-500/80 group-hover:bg-rose-600'
                            : 'bg-rose-950/12 group-hover:bg-rose-400/50'
                      }`}
                    />
                  </button>
                );
              })}
              {/* Segment 12: Finale Real Photo Reveal */}
              <button
                type="button"
                onClick={openFinale}
                aria-label="Перейти к нашему фото и финалу"
                className="py-2 cursor-pointer group focus-visible:outline-none"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    finaleCelebrated
                      ? 'bg-amber-500 scale-y-110 shadow-xs shadow-amber-500/50'
                      : 'bg-rose-950/12 group-hover:bg-amber-400/70'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Main Story Canvas with Mobile Horizontal Swipe */}
          <main
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-8 pt-1 pb-6 lg:py-6 flex items-center"
          >
            <AnimatePresence mode="wait">
              {finaleCelebrated ? (
                <motion.section
                  key="finale-celebration"
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full max-w-4xl mx-auto rounded-[28px] bg-white/92 backdrop-blur-xl p-4 sm:p-8 border border-white/85 shadow-2xl shadow-rose-950/10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center"
                >
                  {/* Real Couple Photo Showcase */}
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[4/3.3] rounded-2xl overflow-hidden bg-neutral-900 shadow-lg border border-rose-100">
                      {!finaleImgError ? (
                        <motion.img
                          src={COUPLE_REAL_PHOTO}
                          alt="Перизат и Ханболот — наше любимое фото вместе"
                          referrerPolicy="no-referrer"
                          onError={() => setFinaleImgError(true)}
                          initial={{ scale: 1.07, opacity: 0.5 }}
                          animate={{ scale: 1.03, opacity: 1 }}
                          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          className="w-full h-full object-cover object-[50%_26%]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-rose-100 to-pink-50">
                          <Heart className="w-12 h-12 text-rose-600 fill-rose-600 animate-heart-beat mb-3" />
                          <p className="font-display text-2xl font-bold text-rose-950">
                            Ханболот & Перизат
                          </p>
                        </div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white/95 text-xs font-medium pointer-events-none">
                        <span>Перизат & Ханболот</span>
                        <span className="inline-flex items-center gap-1.5">
                          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                          <span>Навсегда</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Finale Message */}
                  <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left px-1 sm:px-0">
                    <p className="text-xs font-semibold tracking-[0.2em] uppercase text-rose-600">
                      Для Перизат · От Ханболота
                    </p>

                    <h1
                      className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-rose-950 leading-[1.1]"
                      style={{ textWrap: 'balance' }}
                    >
                      Перизат, ты — моё главное счастье и моя будущая семья
                    </h1>

                    <p className="text-[15px] sm:text-base text-rose-900/85 leading-relaxed">
                      Пусть этот маленький сюрприз всегда напоминает тебе: что бы ни случилось, какие бы километры или споры ни вставали на пути, сердце твоего Ханболота принадлежит только тебе, Перизат. Скоро мы будем вместе навсегда.
                    </p>

                    <div className="flex flex-col sm:flex-row lg:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => fireRomanticConfetti(true)}
                        className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-lg shadow-rose-600/25 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap min-h-[48px]"
                      >
                        <Heart className="w-4 h-4 fill-white" />
                        <span>Ещё больше сердечек!</span>
                      </button>

                      <div className="grid grid-cols-2 sm:flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setFinaleCelebrated(false);
                            setChapterIndex(0);
                          }}
                          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-900 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Сначала</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleBackToQr}
                          className="inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-2xl bg-white hover:bg-rose-50 text-rose-800 border border-rose-200 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap min-h-[48px]"
                        >
                          <QrCode className="w-4 h-4" />
                          <span>К QR-коду</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.section>
              ) : (
                <motion.article
                  key={currentChapter.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-stretch"
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-6 flex ${
                      chapterIndex % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <ChapterVisual
                      chapter={currentChapter}
                      onCelebrate={() => fireRomanticConfetti(false)}
                    />
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-between rounded-[26px] ${
                      currentChapter.palette.cardBg
                    } backdrop-blur-xl p-5 sm:p-8 lg:p-9 border border-white/85 shadow-xl shadow-rose-950/5 ${
                      chapterIndex % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-4 sm:space-y-5">
                      {/* Unboxed metadata line */}
                      <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium text-rose-800/75">
                        <div className="flex items-center gap-2 truncate">
                          <span className="font-mono-num font-semibold shrink-0">
                            Глава {currentChapter.indexLabel} из 11
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">{currentChapter.era}</span>
                        </div>
                        <span className="lg:hidden text-[11px] text-rose-500/80 shrink-0">
                          Свайп или кнопка
                        </span>
                      </div>

                      <h1
                        className="font-display text-[1.9rem] sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-rose-950 leading-[1.1]"
                        style={{ textWrap: 'balance' }}
                      >
                        {currentChapter.title}
                      </h1>

                      <div className="space-y-3.5 text-[15px] sm:text-[17px] text-rose-950/85 leading-relaxed">
                        {currentChapter.paragraphs.map((text, idx) => (
                          <p key={idx}>{text}</p>
                        ))}
                      </div>

                      {/* Highlighted love declaration without thick left border */}
                      <div
                        className={`rounded-2xl ${currentChapter.palette.softTint} p-4 sm:p-5 border ${currentChapter.palette.borderTint}`}
                      >
                        <p
                          className={`font-display text-xl sm:text-2xl italic font-semibold leading-snug ${currentChapter.palette.accentText}`}
                        >
                          «{currentChapter.loveDeclaration}»
                        </p>
                      </div>
                    </div>

                    {/* Desktop Action Controls */}
                    <div className="hidden lg:flex pt-7 mt-6 border-t border-rose-200/60 items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={chapterIndex === 0}
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-rose-800 hover:bg-rose-100/70 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Назад</span>
                      </button>

                      <button
                        type="button"
                        onClick={goNext}
                        className={`group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl ${currentChapter.palette.accentBg} ${currentChapter.palette.accentHover} text-white font-semibold text-base shadow-lg shadow-rose-900/15 transition-all duration-200 active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 min-h-[48px]`}
                      >
                        <Heart className="w-4 h-4 fill-white/90 group-hover:scale-110 transition-transform" />
                        <span>{currentChapter.buttonLabel}</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </main>

          {/* Mobile Thumb-Zone Sticky Action Bar (only during story chapters on mobile/tablet) */}
          {!finaleCelebrated && (
            <div className="sticky bottom-0 z-30 lg:hidden w-full bg-white/88 backdrop-blur-xl border-t border-rose-200/60 px-4 py-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))]">
              <div className="max-w-xl mx-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={chapterIndex === 0}
                  aria-label="Предыдущая страница"
                  className="w-12 h-12 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-900 disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  className={`flex-1 h-12 px-5 rounded-2xl ${currentChapter.palette.accentBg} ${currentChapter.palette.accentHover} text-white font-semibold text-[15px] shadow-md shadow-rose-900/15 flex items-center justify-center gap-2.5 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap`}
                >
                  <Heart className="w-4 h-4 fill-white/90 shrink-0" />
                  <span className="truncate">{currentChapter.buttonLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

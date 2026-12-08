import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Heart,
  Flower2,
  CloudRain,
  Sun,
  MailOpen,
  Sparkles,
  Send,
  Gem,
} from 'lucide-react';
import type { StoryChapter } from '../data/chapters';
import { soundEngine } from '../utils/sound';

interface SceneProps {
  chapter: StoryChapter;
  onCelebrate?: () => void;
}

export function ChapterVisual({ chapter, onCelebrate }: SceneProps) {
  switch (chapter.visualType) {
    case 'photo':
      return <PhotoShowcase chapter={chapter} />;
    case 'envelope':
      return <EnvelopeScene onCelebrate={onCelebrate} />;
    case 'storm-to-roses':
      return <StormToRosesScene onCelebrate={onCelebrate} />;
    case 'garden-reasons':
      return <GardenReasonsScene onCelebrate={onCelebrate} />;
    case 'distance-bridge':
      return <DistanceBridgeScene onCelebrate={onCelebrate} />;
    case 'promise-ring':
      return <PromiseRingScene onCelebrate={onCelebrate} />;
  }
}

function PhotoShowcase({ chapter }: { chapter: StoryChapter }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-full aspect-[4/3.5] sm:aspect-[4/3.2] lg:aspect-auto lg:h-full lg:min-h-[470px] rounded-[26px] overflow-hidden bg-rose-100 border border-white/85 shadow-xl shadow-rose-950/10">
      {!imgError && chapter.imageSrc ? (
        <motion.img
          key={chapter.imageSrc}
          src={chapter.imageSrc}
          alt={chapter.imageAlt || chapter.title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          initial={{ scale: 1.06, opacity: 0.45 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
          className={`w-full h-full object-cover ${
            chapter.imageFocalClass || 'object-center'
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50">
          <Heart className="w-14 h-14 text-rose-500 fill-rose-400 mb-4 animate-heart-beat" />
          <p className="font-display text-2xl font-semibold text-rose-950">
            {chapter.title}
          </p>
        </div>
      )}

      {/* Soft romantic vignette scrim at bottom for caption */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent pointer-events-none" />
      <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-5 sm:right-5 flex items-center justify-between text-white/95 text-xs sm:text-sm font-medium pointer-events-none">
        <span className="truncate pr-3">{chapter.era}</span>
        <span className="inline-flex items-center gap-1.5 shrink-0">
          <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
          <span className="font-mono-num">{chapter.indexLabel} / 11</span>
        </span>
      </div>
    </div>
  );
}

function EnvelopeScene({ onCelebrate }: { onCelebrate?: () => void }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened((prev) => !prev);
    soundEngine.playSparkleChime();
    if (!opened && onCelebrate) onCelebrate();
  };

  return (
    <div className="relative w-full min-h-[280px] sm:min-h-[340px] lg:min-h-[470px] rounded-[26px] bg-gradient-to-br from-pink-100 via-rose-50 to-amber-100 p-5 sm:p-8 flex flex-col items-center justify-center overflow-hidden border border-white/80 shadow-xl shadow-rose-900/10">
      <motion.button
        type="button"
        onClick={handleOpen}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative w-full max-w-sm rounded-2xl bg-white p-6 sm:p-7 shadow-lg border border-rose-100 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-400"
      >
        <div className="mx-auto w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center mb-4">
          {opened ? (
            <MailOpen className="w-8 h-8 text-rose-600" />
          ) : (
            <Heart className="w-8 h-8 text-rose-600 fill-rose-600 animate-heart-beat" />
          )}
        </div>

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="space-y-2"
            >
              <p className="font-display text-2xl font-bold text-rose-950">
                То самое сообщение в личку
              </p>
              <p className="text-sm text-rose-700">
                Нажми на сердечко, чтобы прочитать с чего всё пошло
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3 text-left bg-rose-50/70 rounded-xl p-4 border border-rose-100"
            >
              <p className="font-display text-xl italic font-semibold text-rose-900">
                «Перизат, прости меня, пожалуйста...»
              </p>
              <p className="text-sm text-rose-900/85 leading-relaxed">
                Тогда в общей группе во время карантина я случайно, сам того не зная, обидел тебя и написал лично, чтобы попросить прощения. Я и не думал, что после этих слов мы так близко познакомимся и я полюблю тебя всем сердцем.
              </p>
              <p className="text-xs font-semibold text-rose-700 text-right">
                — Твой Ханболот
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

function StormToRosesScene({ onCelebrate }: { onCelebrate?: () => void }) {
  const [healed, setHealed] = useState(false);

  const handleHeal = () => {
    setHealed((prev) => !prev);
    soundEngine.playSparkleChime();
    if (!healed && onCelebrate) onCelebrate();
  };

  return (
    <div
      className={`relative w-full min-h-[360px] lg:min-h-[460px] rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center text-center transition-colors duration-700 border shadow-xl ${
        healed
          ? 'bg-gradient-to-br from-rose-100 via-fuchsia-50 to-amber-100 border-rose-200 shadow-rose-900/10'
          : 'bg-gradient-to-br from-slate-800 via-indigo-950 to-fuchsia-950 border-indigo-900 text-white shadow-indigo-950/25'
      }`}
    >
      <AnimatePresence mode="wait">
        {!healed ? (
          <motion.div
            key="storm"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-5 max-w-sm"
          >
            <div className="mx-auto w-20 h-20 rounded-full bg-white/10 flex items-center justify-center">
              <CloudRain className="w-10 h-10 text-sky-300" />
            </div>
            <h3 className="font-display text-3xl font-bold text-white">
              Когда между нами гремела буря...
            </h3>
            <p className="text-sm text-indigo-100/85 leading-relaxed">
              Обиды и резкие слова казались тяжёлой тучей. Но достаточно одного искреннего шага, чтобы всё снова расцвело.
            </p>
            <button
              type="button"
              onClick={handleHeal}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-semibold text-sm shadow-lg transition-all cursor-pointer min-h-[44px]"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Превратить грозу в розы</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="roses"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5 max-w-sm"
          >
            <div className="mx-auto flex items-center justify-center gap-3">
              <Flower2 className="w-10 h-10 text-rose-500 animate-bounce" />
              <Sun className="w-12 h-12 text-amber-500" />
              <Flower2 className="w-10 h-10 text-fuchsia-500 animate-bounce" />
            </div>
            <h3 className="font-display text-3xl font-bold text-rose-950">
              После каждой ссоры мы расцветаем!
            </h3>
            <p className="text-sm text-rose-900/85 leading-relaxed">
              Сколько бы раз мы ни ссорились — любовь всегда побеждала гордость. Я выбираю тебя снова и снова.
            </p>
            <button
              type="button"
              onClick={handleHeal}
              className="text-xs font-medium text-rose-700 underline underline-offset-4 cursor-pointer"
            >
              Посмотреть снова
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const LOVE_REASONS = [
  {
    title: 'Твоя скромность',
    text: 'В тебе есть редкая чистота и свет, от которых на душе становится невероятно спокойно.',
    color: 'bg-rose-500',
  },
  {
    title: 'Твоя улыбка',
    text: 'Один твой радостный смех лечит любую мою усталость лучше любых лекарств.',
    color: 'bg-pink-500',
  },
  {
    title: 'Твоё доброе сердце',
    text: 'Даже после наших ссор ты всегда умеешь услышать, понять и простить.',
    color: 'bg-amber-500',
  },
  {
    title: 'Твоя верность',
    text: 'Сквозь километры и ожидание ты остаёшься моей опорой и самой близкой душой.',
    color: 'bg-fuchsia-500',
  },
  {
    title: 'Наша общая вера и мечта',
    text: 'Я люблю тебя за то, что с тобой хочется создать самую тёплую и крепкую семью.',
    color: 'bg-emerald-500',
  },
];

function GardenReasonsScene({ onCelebrate }: { onCelebrate?: () => void }) {
  const [activeIdx, setActiveIdx] = useState(0);

  const handleSelect = (idx: number) => {
    setActiveIdx(idx);
    soundEngine.playTone(440 + idx * 70, 0.9, 0.035);
    if (idx === LOVE_REASONS.length - 1 && onCelebrate) {
      onCelebrate();
    }
  };

  return (
    <div className="relative w-full min-h-[360px] lg:min-h-[460px] rounded-3xl bg-gradient-to-br from-rose-100 via-amber-50 to-pink-100 p-6 sm:p-8 flex flex-col justify-between border border-rose-200/70 shadow-xl shadow-rose-900/10">
      <div className="text-center space-y-1">
        <p className="text-xs font-semibold tracking-wider uppercase text-rose-600">
          Выбери цветок
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-rose-950">
          5 лепестков моей любви к тебе
        </h3>
      </div>

      {/* 5 Interactive Flowers */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 py-4">
        {LOVE_REASONS.map((reason, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={reason.title}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-label={reason.title}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center transition-all duration-200 cursor-pointer ${
                isSelected
                  ? `${reason.color} text-white scale-110 shadow-lg`
                  : 'bg-white/90 text-rose-500 hover:bg-white border border-rose-200'
              }`}
            >
              <Flower2 className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="rounded-2xl bg-white/95 p-5 sm:p-6 border border-rose-100 shadow-sm text-center space-y-2"
        >
          <p className="font-display text-2xl font-bold text-rose-950">
            {LOVE_REASONS[activeIdx].title}
          </p>
          <p className="text-sm sm:text-base text-rose-900/85 leading-relaxed">
            {LOVE_REASONS[activeIdx].text}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function DistanceBridgeScene({ onCelebrate }: { onCelebrate?: () => void }) {
  const [pulses, setPulses] = useState(0);

  const sendHeartbeat = () => {
    setPulses((p) => p + 1);
    soundEngine.playSparkleChime();
    if (pulses === 2 && onCelebrate) onCelebrate();
  };

  return (
    <div className="relative w-full min-h-[360px] lg:min-h-[460px] rounded-3xl bg-gradient-to-br from-indigo-950 via-purple-950 to-rose-950 p-6 sm:p-8 flex flex-col justify-between text-white overflow-hidden border border-purple-800/60 shadow-xl shadow-indigo-950/30">
      <div className="text-center space-y-1">
        <p className="text-xs font-semibold tracking-wider uppercase text-pink-300">
          Сквозь километры
        </p>
        <h3 className="font-display text-2xl sm:text-3xl font-bold">
          Два города — одно сердцебиение
        </h3>
      </div>

      {/* Animated Bridge SVG */}
      <div className="relative py-6 flex items-center justify-between px-2 sm:px-6">
        <div className="text-center space-y-1 z-10">
          <div className="w-14 h-14 rounded-full bg-rose-500/25 border border-rose-400/50 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 text-rose-300 fill-rose-400" />
          </div>
          <p className="text-xs font-semibold text-rose-100">Ханболот</p>
        </div>

        <div className="flex-1 mx-3 relative h-12 flex items-center">
          <div className="w-full h-0.5 bg-gradient-to-r from-rose-400 via-amber-300 to-pink-400 rounded-full opacity-70" />
          <motion.div
            key={pulses}
            initial={{ left: '0%', scale: 0.8, opacity: 0 }}
            animate={{ left: '92%', scale: [0.9, 1.35, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          >
            <Heart className="w-6 h-6 text-amber-300 fill-rose-500 drop-shadow-[0_0_12px_rgba(251,113,133,0.9)]" />
          </motion.div>
        </div>

        <div className="text-center space-y-1 z-10">
          <div className="w-14 h-14 rounded-full bg-pink-500/25 border border-pink-400/50 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6 text-pink-300 fill-pink-400 animate-heart-beat" />
          </div>
          <p className="text-xs font-semibold text-pink-100">Перизат</p>
        </div>
      </div>

      <div className="text-center space-y-3">
        <button
          type="button"
          onClick={sendHeartbeat}
          className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/30 transition-all active:scale-95 cursor-pointer min-h-[44px]"
        >
          <Send className="w-4 h-4" />
          <span>Послать тепло сквозь расстояние</span>
        </button>
        <p className="text-xs text-pink-200/85 font-mono-num">
          {pulses === 0
            ? 'Нажми, чтобы соединить сердца Ханболота и Перизат'
            : `Импульсов любви: ${pulses} · Ханболот очень скучает по тебе, Перизат`}
        </p>
      </div>
    </div>
  );
}

function PromiseRingScene({ onCelebrate }: { onCelebrate?: () => void }) {
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    soundEngine.playSparkleChime();
    if (onCelebrate) onCelebrate();
  };

  return (
    <div className="relative w-full min-h-[360px] lg:min-h-[460px] rounded-3xl bg-gradient-to-br from-amber-100 via-rose-50 to-orange-100 p-6 sm:p-8 flex flex-col items-center justify-center text-center border border-amber-200/80 shadow-xl shadow-amber-900/10">
      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="box"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="space-y-5 max-w-sm"
          >
            <div className="mx-auto w-20 h-20 rounded-3xl bg-white shadow-md border border-amber-200 flex items-center justify-center">
              <Gem className="w-10 h-10 text-amber-600 animate-heart-beat" />
            </div>
            <h3 className="font-display text-3xl font-bold text-rose-950">
              Наша главная мечта ждёт внутри
            </h3>
            <button
              type="button"
              onClick={handleReveal}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm shadow-lg transition-all cursor-pointer min-h-[44px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Открыть нашу мечту</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="rings"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5 max-w-sm"
          >
            <div className="mx-auto flex items-center justify-center -space-x-3">
              <div className="w-16 h-16 rounded-full border-4 border-amber-500 bg-white/60 shadow-inner" />
              <div className="w-16 h-16 rounded-full border-4 border-rose-500 bg-white/60 shadow-inner" />
            </div>
            <h3 className="font-display text-3xl font-bold text-rose-950">
              Муж и жена — ин ша Аллах, навсегда
            </h3>
            <p className="text-sm sm:text-base text-rose-900/85 leading-relaxed">
              Перизат, я мечтаю надеть это кольцо на твой палец, обнять тебя и больше никогда не отпускать ни на один километр.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

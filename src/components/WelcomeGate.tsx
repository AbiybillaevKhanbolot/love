import { motion } from 'motion/react';
import { Heart, ArrowRight } from 'lucide-react';

interface WelcomeGateProps {
  onEnter: () => void;
}

export function WelcomeGate({ onEnter }: WelcomeGateProps) {
  return (
    <main className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-8">
      <motion.section
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-[32px] bg-white/90 backdrop-blur-xl p-7 sm:p-11 border border-white/85 shadow-2xl shadow-rose-950/10 text-center space-y-6"
      >
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-rose-100 to-pink-100 border border-rose-200/80 flex items-center justify-center shadow-inner">
          <Heart className="w-9 h-9 text-rose-600 fill-rose-600 animate-heart-beat" />
        </div>

        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-rose-600">
          Для моей Перизат · От Ханболота
        </p>

        <h1
          className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-rose-950 leading-[1.08]"
          style={{ textWrap: 'balance' }}
        >
          Перизат, открой историю нашей любви
        </h1>

        <p className="text-[15px] sm:text-lg text-rose-900/80 leading-relaxed max-w-md mx-auto">
          Я собрал здесь всё, с чего начались мы — от случайной обиды в группе во время карантина и моего сообщения с извинениями до выпускного, примирений, расстояния и нашей мечты о семье.
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={onEnter}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white font-semibold text-base shadow-xl shadow-rose-600/25 transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer min-h-[54px]"
          >
            <Heart className="w-5 h-5 fill-white/90 group-hover:scale-110 transition-transform" />
            <span>Открыть сюрприз</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <p className="text-xs text-rose-800/65">
          Нажми на кнопку — заиграет музыка и откроется 1 глава
        </p>
      </motion.section>
    </main>
  );
}

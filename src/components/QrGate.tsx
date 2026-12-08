import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Heart, QrCode, ArrowRight, Check, Copy } from 'lucide-react';

interface QrGateProps {
  onUnlock: () => void;
}

export function QrGate({ onUnlock }: QrGateProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [copied, setCopied] = useState(false);

  const unlockUrl = useMemo(() => {
    if (typeof window === 'undefined') return 'https://love-story.app/?unlock=love';
    const url = new URL(window.location.href);
    if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) {
      url.pathname = `${url.pathname}/`;
    }
    url.searchParams.set('unlock', 'love');
    url.hash = '';
    return url.toString();
  }, []);

  const handleScanAndEnter = () => {
    if (isScanning) return;
    setIsScanning(true);
    window.setTimeout(() => {
      onUnlock();
    }, 600);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(unlockUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked inside iframe
    }
  };

  return (
    <main className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-7 sm:py-12">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
        {/* Mobile-first: QR Scanner Card sits cleanly visible with modern viewfinder corners */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:order-2 flex justify-center"
        >
          <button
            type="button"
            onClick={handleScanAndEnter}
            aria-label="Отсканировать или нажать на QR-код чтобы открыть историю"
            className="group relative w-full max-w-[332px] sm:max-w-[360px] rounded-[30px] bg-white/92 backdrop-blur-xl p-6 sm:p-8 border border-white/80 shadow-2xl shadow-rose-900/10 text-center transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-400"
          >
            <div className="flex items-center justify-between text-xs text-rose-600 font-medium mb-4 sm:mb-5">
              <span className="inline-flex items-center gap-1.5">
                <QrCode className="w-4 h-4" />
                <span>QR-ключ любви</span>
              </span>
              <span className="font-mono-num text-rose-400">11 глав · финал</span>
            </div>

            {/* QR Frame with modern camera viewfinder corners */}
            <div className="relative mx-auto w-[214px] h-[214px] sm:w-[244px] sm:h-[244px] rounded-2xl bg-gradient-to-br from-rose-50/80 via-white to-pink-50/80 p-4 border border-rose-100/90 flex items-center justify-center overflow-hidden">
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-rose-400 rounded-tl-md pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-rose-400 rounded-tr-md pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-rose-400 rounded-bl-md pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-rose-400 rounded-br-md pointer-events-none"
              />

              <QRCodeSVG
                value={unlockUrl}
                size={196}
                bgColor="#FFFFFF"
                fgColor="#881337"
                level="M"
                className="w-full h-full rounded-lg"
              />

              {/* Center heart emblem */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white shadow-md border border-rose-100 flex items-center justify-center animate-heart-beat">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600 fill-rose-600" />
                </div>
              </div>

              {/* Scanning beam */}
              <div
                className={`absolute inset-x-3 h-1 rounded-full bg-gradient-to-r from-transparent via-rose-500 to-transparent shadow-[0_0_16px_rgba(225,29,72,0.8)] pointer-events-none ${
                  isScanning ? 'opacity-100 scale-y-150' : 'animate-scan-beam'
                }`}
              />
            </div>

            <div className="mt-5 space-y-1">
              <p className="font-display text-2xl font-bold text-rose-950">
                {isScanning ? 'Ключ принят!' : 'Наведи камеру или нажми'}
              </p>
              <p className="text-xs sm:text-sm text-rose-700/80">
                {isScanning
                  ? 'Открываю признание от Ханболота...'
                  : 'После сканирования откроется сюрприз от Ханболота'}
              </p>
            </div>
          </button>
        </motion.section>

        {/* Romantic invitation copy + mobile thumb-friendly CTA */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 lg:order-1 space-y-4 sm:space-y-6 text-center lg:text-left"
        >
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-rose-600">
            Для моей Перизат · С любовью, Ханболот
          </p>

          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-rose-950 leading-[1.06]"
            style={{ textWrap: 'balance' }}
          >
            Перизат, отсканируй сердце, чтобы открыть нашу историю
          </h1>

          <p className="text-[15px] sm:text-lg text-rose-900/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
            Я собрал здесь всё, что мы прошли вместе — от первых школьных перемен и выпускного до наших ссор, примирений, расстояния и самой главной мечты на двоих.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1">
            <button
              type="button"
              onClick={handleScanAndEnter}
              disabled={isScanning}
              className="group relative inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-base shadow-lg shadow-rose-600/25 transition-all duration-200 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer min-h-[52px]"
            >
              <Heart className="w-5 h-5 fill-white/90 group-hover:scale-110 transition-transform" />
              <span>
                {isScanning ? 'Открываю историю...' : 'Дальше — открыть сюрприз'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-white/90 hover:bg-white text-rose-900 border border-rose-200/80 font-medium text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Ссылка скопирована</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-rose-500" />
                  <span>Скопировать QR-ссылку</span>
                </>
              )}
            </button>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

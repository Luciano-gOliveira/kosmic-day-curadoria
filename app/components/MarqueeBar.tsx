'use client';

const MARQUEE_ITEMS = [
  'KOSMIC DAY',
  'VINTAGE STREETWEAR',
  'GARIMPO AUTÊNTICO',
  '1 DE 1',
  'MANAUS',
  'ENVIOS PARA TODO O BRASIL',
];

export default function MarqueeBar() {
  return (
    <div className="relative w-full border-y border-white/10 bg-[#111211] py-3 overflow-hidden select-none">
      <style>{`
        @keyframes kosmicMarqueeLoop {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      <div
        className="flex w-max will-change-transform"
        style={{
          animation: 'kosmicMarqueeLoop 28s linear infinite',
        }}
      >
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            className="flex items-center gap-6 px-3 font-[family-name:var(--font-mono)] text-[10px] sm:text-xs uppercase tracking-[0.22em] text-zinc-300 whitespace-nowrap"
          >
            {MARQUEE_ITEMS.map((label) => (
              <span
                key={`${loopIndex}-${label}`}
                className="inline-flex items-center gap-6"
              >
                <span>{label}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  {'//'}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
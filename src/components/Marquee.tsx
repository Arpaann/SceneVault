import { MARQUEE_SEGMENTS } from '../data/site';

export function Marquee() {
  return (
    <div
      aria-label="Capabilities Marquee"
      className="sv-marquee-wrapper overflow-hidden border-y border-white/15 bg-[#090909] py-6 text-white select-none md:py-8"
    >
      <div className="sv-marquee-track items-center">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center"
          >
            {MARQUEE_SEGMENTS.map((word, idx) => (
              <span key={`${dupIndex}-${word}`} className="inline-flex items-center">
                <span
                  className={`px-5 text-2xl font-black tracking-[-0.04em] uppercase sm:text-4xl md:px-7 md:text-5xl ${
                    idx % 2 === 1 ? 'text-[#EC168C]' : 'text-white'
                  }`}
                >
                  {word}
                </span>
                <span className="text-xl text-[#EC168C] sm:text-2xl md:text-3xl">✳</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

import { MARQUEE_SEGMENTS } from '../data/site';

function AsteriskMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-5 w-5 shrink-0 text-[#EC168C] sm:h-6 sm:w-6 md:h-7 md:w-7"
    >
      <path
        d="M12 2V22M2 12H22M4.93 4.93L19.07 19.07M19.07 4.93L4.93 19.07"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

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
                <AsteriskMark />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

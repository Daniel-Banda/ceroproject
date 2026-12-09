"use client";

import { useEffect, useState } from "react";

interface ClientLogo {
  id: string;
  src: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { id: "c1", src: "/data/logos/chanel.png" },
  { id: "c2", src: "/data/logos/apple.png" },
  { id: "c3", src: "/data/logos/nirvana.png" },
  { id: "c4", src: "/data/logos/puma.png" },
  { id: "c5", src: "/data/logos/ramsteim.png" },
  { id: "c6", src: "/data/logos/wonderwoman.png" },
];

const BATCH_SIZE = 3;

export default function ClientsFlipSection() {
  const totalBatches = Math.max(1, Math.ceil(CLIENT_LOGOS.length / BATCH_SIZE));
  const [batchIndex, setBatchIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const goToBatch = (nextIndex: number) => {
    if (nextIndex === batchIndex) return;
    setIsFlipping(true);

    setTimeout(() => {
      setBatchIndex(nextIndex);
      setIsFlipping(false);
    }, 320);
  };

  useEffect(() => {
    if (isPaused || totalBatches <= 1) return;

    const interval = setInterval(() => {
      const next = (batchIndex + 1) % totalBatches;
      goToBatch(next);
    }, 3400);

    return () => clearInterval(interval);
  }, [isPaused, totalBatches, batchIndex]);

  const currentLogos = CLIENT_LOGOS.slice(
    batchIndex * BATCH_SIZE,
    batchIndex * BATCH_SIZE + BATCH_SIZE
  );

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="w-full py-8 sm:py-9 px-6 md:px-12 bg-[#080808]"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Título más light, centrado y pequeño */}
        <h2 className="font-sans font-light uppercase text-xs sm:text-sm tracking-[0.28em] text-[#F4F3EF]/85 text-center mb-5">
          Nuestros clientes
        </h2>

        {/* Logos separados, amplios y del mismo tamaño en una franja más delgada */}
        <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-8 sm:gap-14 md:gap-20">
          {currentLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${batchIndex}`}
              style={{ perspective: "900px" }}
              className="w-44 h-16 sm:w-56 sm:h-20 md:w-64 md:h-24 flex items-center justify-center shrink-0"
            >
              <div
                style={{
                  transitionDelay: `${idx * 80}ms`,
                  transform: isFlipping
                    ? "rotateX(90deg) scale(0.95)"
                    : "rotateX(0deg) scale(1)",
                }}
                className={`w-full h-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isFlipping ? "opacity-0" : "opacity-100"
                }`}
              >
                <img
                  src={logo.src}
                  alt=""
                  aria-hidden="true"
                  style={{ filter: "brightness(0) invert(1)" }}
                  className="w-full h-full p-1.5 object-contain opacity-95 hover:opacity-100 transition-opacity duration-300 select-none"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Indicadores discretos centrados */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {Array.from({ length: totalBatches }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToBatch(idx)}
              aria-label={`Ver grupo ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === batchIndex
                  ? "w-6 bg-[#FFD400]"
                  : "w-2 bg-[#F4F3EF]/25 hover:bg-[#F4F3EF]/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
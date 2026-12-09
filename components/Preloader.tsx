"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useHomeLoad } from "./HomeLoadContext";

type Stage = "isotipo" | "brand" | "exit" | "done";

export default function Preloader() {
  const pathname = usePathname();
  const { isHomeReady } = useHomeLoad();
  const [stage, setStage] = useState<Stage>("isotipo");

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setStage("done");
      return;
    }

    const toBrandTimer = setTimeout(() => {
      setStage((prev) => (prev === "isotipo" ? "brand" : prev));
    }, 900);

    return () => clearTimeout(toBrandTimer);
  }, [isHome]);

  useEffect(() => {
    if (!isHome || stage === "done") return;

    if (isHomeReady && stage === "brand") {
      const toExitTimer = setTimeout(() => {
        setStage("exit");
      }, 550);

      return () => clearTimeout(toExitTimer);
    }
  }, [isHome, isHomeReady, stage]);

  useEffect(() => {
    if (stage !== "exit") return;

    const toDoneTimer = setTimeout(() => {
      setStage("done");
    }, 600);

    return () => clearTimeout(toDoneTimer);
  }, [stage]);

  if (!isHome || stage === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] bg-[#080808] text-[#F4F3EF] flex items-center justify-center px-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        stage === "exit"
          ? "opacity-0 scale-105 pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      <div className="relative flex items-center justify-center min-h-[160px] w-full max-w-3xl">
        {/* Primera pantalla: isotipo del 0 amarillo sin marco */}
        <div
          className={`absolute flex items-center justify-center transition-all duration-500 ${
            stage === "isotipo"
              ? "opacity-100 scale-100"
              : "opacity-0 scale-90 pointer-events-none"
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-24 h-24 sm:w-28 sm:h-28 animate-pulse"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M78 24A42 42 0 1 0 98 68"
              stroke="#FFD400"
              strokeWidth="12"
              strokeLinecap="butt"
            />
            <path
              d="M99 52A42 42 0 0 1 42 98"
              stroke="#FFD400"
              strokeWidth="12"
              strokeLinecap="butt"
            />
            <line
              x1="24"
              y1="96"
              x2="94"
              y2="26"
              stroke="#FFD400"
              strokeWidth="12"
              strokeLinecap="butt"
            />
          </svg>
        </div>

        {/* Segunda pantalla: CERO + PROJECT proporcionados + frase en cursiva */}
        <div
          className={`flex flex-col items-center text-center transition-all duration-500 ${
            stage === "brand" || stage === "exit"
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-3 scale-95 pointer-events-none"
          }`}
        >
          <div className="inline-flex items-baseline gap-2.5 sm:gap-3.5">
            <span className="font-display font-black uppercase tracking-[-0.04em] text-4xl sm:text-6xl md:text-7xl leading-none text-[#F4F3EF]">
              CERO
            </span>
            <span className="font-sans font-bold uppercase tracking-[0.22em] text-xs sm:text-sm md:text-base leading-none text-[#FFD400]">
              PROJECT
            </span>
          </div>

          <span
            style={{ fontFamily: "var(--font-script), cursive" }}
            className="mt-3 text-2xl sm:text-3xl text-[#F4F3EF]/85"
          >
            Las grandes ideas nacen de CERO
          </span>
        </div>
      </div>
    </div>
  );
}
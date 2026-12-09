"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useHomeLoad } from "@/components/HomeLoadContext";
import ClientsFlipSection from "@/components/ClientsFlipSection";

const VIMEO_VIDEO_ID = "1230798133";
const VIMEO_EMBED_URL = `https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?background=1&autoplay=1&loop=1&muted=1&autopause=0&controls=0&byline=0&portrait=0&title=0`;

const CAPITULOS_CERO = [
  {
    id: "cap-01",
    code: "01 // ESTRATEGIA",
    title: "PLANIFICACIÓN & ANÁLISIS",
    metric: "ROI & DATA DRIVEN",
    summary:
      "Diagnóstico profundo de mercado, métricas y arquitectura de marca antes de encender una sola cámara.",
    vimeoId: VIMEO_VIDEO_ID,
  },
  {
    id: "cap-02",
    code: "02 // CAMPAÑAS",
    title: "IMPACTO PUBLICITARIO",
    metric: "ALCANCE & CONVERSIÓN",
    summary:
      "Conceptos creativos y campañas omnicanal diseñadas para capturar atención real y escalar ventas.",
    vimeoId: VIMEO_VIDEO_ID,
  },
  {
    id: "cap-03",
    code: "03 // PRODUCCIÓN",
    title: "ESTÁNDAR CINEMATOGRÁFICO",
    metric: "DIRECCIÓN & POST",
    summary:
      "Producciones audiovisuales superiores al resto: dirección de arte, óptica de cine y diseño sonoro.",
    vimeoId: VIMEO_VIDEO_ID,
  },
  {
    id: "cap-04",
    code: "04 // POSICIONAMIENTO",
    title: "NARRATIVAS DE MARCA",
    metric: "IDENTIDAD & VALOR",
    summary:
      "Construimos universos visuales memorables que diferencian tu marca en industrias saturadas.",
    vimeoId: VIMEO_VIDEO_ID,
  },
];

const COLLAGE_CARDS = [
  {
    tag: "PLANIFICACIÓN",
    label: "( Estrategia & Análisis )",
    detail: "Decisiones respaldadas por datos reales.",
    tilt: "-rotate-6",
    accent: "text-[#FFD400]",
  },
  {
    tag: "CAMPAÑAS",
    label: "( Publicidad & Performance )",
    detail: "Piezas creadas para convertir y escalar.",
    tilt: "rotate-3",
    accent: "text-[#D95D39]",
  },
  {
    tag: "PRODUCCIÓN",
    label: "( Cine & Dirección )",
    detail: "Calidad visual superior al estándar.",
    tilt: "-rotate-3",
    accent: "text-[#F4F3EF]",
  },
];

export default function Home() {
  const { markHomeReady } = useHomeLoad();
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [activeReelId, setActiveReelId] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const hasLoadedRef = useRef(false);
  const hasStartedPlayingRef = useRef(false);
  const readyMarkedRef = useRef(false);

  const tryMarkHomeReady = () => {
    if (readyMarkedRef.current) return;
    if (hasLoadedRef.current && hasStartedPlayingRef.current) {
      readyMarkedRef.current = true;
      markHomeReady();
    }
  };

  const forceReadyFallback = () => {
    if (readyMarkedRef.current) return;
    readyMarkedRef.current = true;
    setVideoPlaying(true);
    markHomeReady();
  };

  const registerVimeoListeners = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;

    ["loaded", "play", "timeupdate"].forEach((eventName) => {
      win.postMessage(
        JSON.stringify({ method: "addEventListener", value: eventName }),
        "*"
      );
    });
    win.postMessage(JSON.stringify({ method: "play" }), "*");
  };

  useEffect(() => {
    const handleVimeoMessage = (event: MessageEvent) => {
      if (!event.origin.includes("vimeo.com")) return;

      try {
        const data =
          typeof event.data === "string" ? JSON.parse(event.data) : event.data;

        if (data?.event === "ready") {
          registerVimeoListeners();
        }

        if (data?.event === "loaded") {
          hasLoadedRef.current = true;
          tryMarkHomeReady();
        }

        if (
          data?.event === "play" ||
          (data?.event === "timeupdate" && Number(data?.data?.seconds) > 0)
        ) {
          hasLoadedRef.current = true;
          hasStartedPlayingRef.current = true;
          setVideoPlaying(true);
          tryMarkHomeReady();
        }
      } catch {
        // Ignorar mensajes no estructurados
      }
    };

    window.addEventListener("message", handleVimeoMessage);

    // Respaldo de seguridad si el navegador o una extensión bloquea eventos o autoplay
    const fallbackTimer = setTimeout(() => {
      forceReadyFallback();
    }, 6000);

    return () => {
      window.removeEventListener("message", handleVimeoMessage);
      clearTimeout(fallbackTimer);
    };
  }, [markHomeReady]);

  const handlePrev = () => {
    setCarouselOffset((prev) =>
      prev === 0 ? CAPITULOS_CERO.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCarouselOffset((prev) => (prev + 1) % CAPITULOS_CERO.length);
  };

  const visibleChapters = Array.from({ length: 3 }).map(
    (_, idx) => CAPITULOS_CERO[(carouselOffset + idx) % CAPITULOS_CERO.length]
  );

  return (
    <main className="relative overflow-hidden bg-[#080808] text-[#F4F3EF]">
      {/* 1. HERO CENTRADO CON VIDEO DE VIMEO DE FONDO */}
      <section className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 md:px-12 pt-24 pb-16 overflow-hidden bg-[#080808]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          <iframe
            ref={iframeRef}
            src={VIMEO_EMBED_URL}
            onLoad={() => {
              hasLoadedRef.current = true;
              registerVimeoListeners();
              tryMarkHomeReady();
            }}
            allow="autoplay; fullscreen; picture-in-picture"
            title="CERO Project Hero Video"
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[177.77777778vh] min-w-full h-[56.25vw] min-h-full scale-105 transition-opacity duration-700 ${
              videoPlaying ? "opacity-75" : "opacity-55"
            }`}
          />
        </div>

        {/* Viñeta oscura cinematográfica */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-black/35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-black/55 via-transparent to-[#080808]"
        />

        {/* Texto gigante de fondo estilo watermark editorial */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 z-[2] flex flex-col items-center justify-center text-center leading-[0.88] px-4"
        >
          <span className="font-display font-black uppercase text-[15vw] sm:text-[13vw] tracking-[-0.03em] text-[#F4F3EF]/[0.07]">
            DESDE CERO
          </span>
          <span className="font-display font-black uppercase text-[15vw] sm:text-[13vw] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(244,243,239,0.10)]">
            PROJECT
          </span>
        </div>

        {/* Bloque central superpuesto */}
        <div className="relative z-10 max-w-2xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-[10px] font-bold uppercase tracking-[0.32em] text-[#FFD400] mb-3">
            ESTUDIO AUDIOVISUAL &amp; ESTRATEGIA
          </span>

          <h1 className="font-display font-black uppercase text-2xl sm:text-4xl md:text-5xl tracking-tight leading-[1.05] text-[#F4F3EF]">
            CERO PROJECT
            <span className="block text-[#FFD400]">NARRATIVAS DE IMPACTO</span>
          </h1>

          <p className="mt-5 font-sans text-xs sm:text-sm md:text-[15px] text-[#F4F3EF]/85 leading-relaxed max-w-lg">
            Un estudio creativo enfocado en resultados reales mediante
            planificación, análisis estratégico, campañas publicitarias y
            producciones audiovisuales superiores al estándar.
          </p>

          <button
            type="button"
            onClick={() => setActiveReelId(VIMEO_VIDEO_ID)}
            aria-label="Reproducir Reel de CERO Project"
            className="mt-8 w-12 h-12 rounded-full border border-[#D95D39]/70 bg-[#080808]/70 hover:bg-[#D95D39] text-[#D95D39] hover:text-[#F4F3EF] flex items-center justify-center transition-all duration-300 hover:scale-105"
          >
            <span className="ml-0.5 text-sm">▶</span>
          </button>
        </div>
      </section>

      {/* 2. SECCIÓN CARRUSEL TIPO "CAPÍTULOS / PILARES CERO" */}
      <section className="relative py-16 md:py-24 px-6 md:px-12 bg-[#080808] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center leading-[0.9]"
        >
          <span className="font-display font-black uppercase text-[14vw] text-[#F4F3EF]/[0.03]">
            UNIVERSO
          </span>
          <span className="font-display font-black uppercase text-[14vw] text-transparent [-webkit-text-stroke:1px_rgba(244,243,239,0.04)]">
            CERO
          </span>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <h2 className="font-display font-extrabold uppercase text-sm sm:text-base tracking-[0.26em] text-center text-[#F4F3EF] mb-10">
            4 PILARES DE RESULTADOS
          </h2>

          <div className="flex items-center gap-3 sm:gap-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Anterior"
              className="w-9 h-9 shrink-0 flex items-center justify-center text-[#F4F3EF]/60 hover:text-[#FFD400] text-xl transition-colors"
            >
              ‹
            </button>

            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {visibleChapters.map((item) => (
                <div
                  key={item.id}
                  className="group flex flex-col items-center text-center"
                >
                  <button
                    type="button"
                    onClick={() => setActiveReelId(item.vimeoId)}
                    className="relative w-full aspect-video overflow-hidden border border-[#F4F3EF]/15 group-hover:border-[#FFD400]/70 bg-[#111111] transition-colors duration-300"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#181818] via-[#0D0D0D] to-[#080808]" />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors" />

                    <span className="absolute top-2.5 left-3 font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-[#FFD400]/85">
                      {item.code}
                    </span>

                    <span className="relative z-10 inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#F4F3EF]/40 bg-black/50 group-hover:border-[#FFD400] group-hover:bg-[#FFD400] text-[#F4F3EF] group-hover:text-[#080808] text-xs transition-all duration-300">
                      ▶
                    </span>
                  </button>

                  <h3 className="mt-4 font-display font-extrabold uppercase text-xs tracking-[0.16em] text-[#F4F3EF] group-hover:text-[#FFD400] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.2em] text-[#D95D39]">
                    ◉ {item.metric}
                  </p>
                  <p className="mt-2 font-sans text-[11px] text-[#F4F3EF]/60 leading-relaxed max-w-[260px]">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Siguiente"
              className="w-9 h-9 shrink-0 flex items-center justify-center text-[#F4F3EF]/60 hover:text-[#FFD400] text-xl transition-colors"
            >
              ›
            </button>
          </div>
        </div>
      </section>

      {/* 3. BLOQUE INMERSIVO TIPO "EL MÉTODO" */}
      <section className="relative py-28 md:py-36 px-6 md:px-12 border-y border-[#F4F3EF]/10 bg-[#0B0B0B] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808] via-[#121212] to-[#080808]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,rgba(255,212,0,0.12),transparent_65%)]"
        />

        <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
          <h2 className="font-display font-light uppercase text-3xl sm:text-5xl tracking-[0.28em] text-[#F4F3EF]">
            EL MÉTODO
          </h2>
          <p className="mt-2 font-sans text-[10px] sm:text-xs font-semibold uppercase tracking-[0.42em] text-[#FFD400]">
            ANÁLISIS &amp; CINE
          </p>

          <p className="mt-8 font-sans text-xs sm:text-sm md:text-[15px] text-[#F4F3EF]/80 leading-relaxed">
            Nuestro fuerte está en unir dos mundos que rara vez conviven bien:
            planificación estratégica basada en datos para generar resultados
            medibles, y campañas publicitarias con producciones audiovisuales
            que superan por completo el estándar visual del mercado.
          </p>

          <Link
            href="/servicios"
            className="mt-8 inline-flex items-center justify-center border border-[#F4F3EF]/35 hover:border-[#FFD400] bg-black/40 hover:bg-[#FFD400] text-[#F4F3EF] hover:text-[#080808] font-sans text-[10px] font-bold uppercase tracking-[0.26em] px-6 py-2.5 transition-all duration-300"
          >
            VER MÁS
          </Link>
        </div>
      </section>

      {/* 4. COLLAGE EDITORIAL INCLINADO */}
      <section className="relative py-24 md:py-32 px-6 md:px-12 bg-[#080808]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-extrabold uppercase text-sm sm:text-base tracking-[0.28em] text-center text-[#F4F3EF] mb-16">
            ENFOQUE CERO
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 items-center justify-items-center">
            {COLLAGE_CARDS.map((card) => (
              <div
                key={card.tag}
                className="flex flex-col items-center text-center group"
              >
                <span
                  style={{ fontFamily: "var(--font-script), cursive" }}
                  className={`text-xl sm:text-2xl ${card.accent} mb-1`}
                >
                  {card.tag}
                </span>
                <span className="font-sans text-[11px] text-[#F4F3EF]/55 mb-5">
                  {card.label}
                </span>

                <div className="relative w-52 h-60 flex items-center justify-center">
                  <div className="absolute inset-0 bg-[#F4F3EF]/90 p-2.5 pb-8 shadow-2xl rotate-6 transition-transform duration-500 group-hover:rotate-12">
                    <div className="w-full h-full bg-[#161616]" />
                  </div>

                  <div
                    className={`relative w-full h-full bg-[#F4F3EF] p-2.5 pb-8 shadow-2xl ${card.tilt} transition-transform duration-500 group-hover:rotate-0 flex flex-col justify-between`}
                  >
                    <div className="w-full h-full bg-[#0D0D0D] p-4 flex flex-col justify-between text-left">
                      <span className="font-sans text-[9px] font-bold uppercase tracking-[0.22em] text-[#FFD400]">
                        CERO // ARCHIVO
                      </span>
                      <p className="font-display font-black uppercase text-lg leading-tight text-[#F4F3EF]">
                        {card.tag}
                      </p>
                      <p className="font-sans text-[11px] text-[#F4F3EF]/70 leading-snug">
                        {card.detail}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-16 text-center font-sans text-[10px] uppercase tracking-[0.34em] text-[#F4F3EF]/40">
            CERO PROJECT STUDIO
          </p>
        </div>
      </section>

      {/* 5. FRANJA ESBELTA DE NUESTROS CLIENTES (SOLO EN HOME) */}
      <div id="clientes-cero">
        <ClientsFlipSection />
      </div>

      {/* MODAL DE REPRODUCCIÓN */}
      {activeReelId && (
        <div
          onClick={() => setActiveReelId(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-video bg-[#080808] border border-[#F4F3EF]/20"
          >
            <button
              type="button"
              onClick={() => setActiveReelId(null)}
              aria-label="Cerrar video"
              className="absolute -top-10 right-0 font-sans text-xs uppercase tracking-[0.22em] text-[#F4F3EF]/80 hover:text-[#FFD400]"
            >
              Cerrar ✕
            </button>
            <iframe
              src={`https://player.vimeo.com/video/${activeReelId}?autoplay=1&title=0&byline=0&portrait=0`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="CERO Project Player"
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </main>
  );
}
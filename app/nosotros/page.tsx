"use client";

import { useState } from "react";
import Link from "next/link";
import CeroMark from "@/components/CeroMark";

const EQUIPO_GRID = [
  {
    id: "dir",
    label: "DIRECCIÓN",
    rol: "Dirección Creativa & Estrategia",
    bio: "Define la visión, el análisis y la estructura estratégica antes de filmar.",
  },
  {
    id: "cam",
    label: "CÁMARA",
    rol: "Cinematografía & Realización",
    bio: "Cuida la luz, el encuadre, el movimiento y el tono cinematográfico.",
  },
  {
    id: "est",
    label: "ESTRATEGIA",
    rol: "Planificación & Análisis",
    bio: "Conecta cada concepto con datos, contexto y objetivos medibles.",
  },
  {
    id: "ed",
    label: "MONTAJE",
    rol: "Edición & Ritmo Narrativo",
    bio: "Construye el corte, la tensión y el pulso visual de cada historia.",
  },
  {
    id: "post",
    label: "COLOR & AUDIO",
    rol: "Postproducción & Sonido",
    bio: "Refina texturas, color y atmósfera sonora con estándar de estudio.",
  },
  {
    id: "camp",
    label: "CAMPAÑAS",
    rol: "Despliegue & Impacto",
    bio: "Lleva cada pieza a su audiencia para generar conexión y resultados.",
  },
];

export default function NosotrosPage() {
  const [activeSlot, setActiveSlot] = useState<string>("dir");
  const [sliderValues, setSliderValues] = useState<[number, number, number]>([
    75, 45, 85,
  ]);

  const currentMember =
    EQUIPO_GRID.find((item) => item.id === activeSlot) ?? EQUIPO_GRID[0];

  const handleSliderChange = (index: 0 | 1 | 2, val: number) => {
    setSliderValues((prev) => {
      const next: [number, number, number] = [...prev] as [
        number,
        number,
        number,
      ];
      next[index] = val;
      return next;
    });
  };

  return (
    <main className="min-h-screen bg-[#080808] text-[#F4F3EF] pt-16 overflow-x-hidden selection:bg-[#FFD400] selection:text-[#080808]">
      {/* 1. BLOQUE SUPERIOR AMPLIO: BARRA TOP + ESCENA IZQUIERDA + TÍTULO & HISTORIA DERECHA */}
      <section className="relative bg-[#1B1B1B] border-b border-[#F4F3EF]/10 overflow-hidden pb-8">
        <div className="max-w-6xl mx-auto px-6 md:px-12 pt-5 pb-3 flex items-center justify-end gap-5 sm:gap-8 font-mono-editorial text-[10px] uppercase tracking-[0.22em] text-[#F4F3EF]/75">
          <a
            href="#historia-cero"
            className="hover:text-[#FFD400] transition-colors"
          >
            HISTORIA
          </a>
          <a
            href="#equipo-cero"
            className="hover:text-[#FFD400] transition-colors"
          >
            EQUIPO
          </a>
          <Link
            href="/servicios"
            className="hover:text-[#FFD400] transition-colors"
          >
            DESDE 0
          </Link>
          <Link
            href="/proyectos"
            className="hover:text-[#FFD400] transition-colors"
          >
            PROYECTOS
          </Link>
          <Link
            href="/contacto"
            className="hover:text-[#FFD400] transition-colors"
          >
            CONTACTO
          </Link>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 min-h-[430px] sm:min-h-[480px] items-center">
          {/* Columna izquierda: marco visual atmosférico */}
          <div className="relative md:col-span-6 h-80 sm:h-[430px] md:h-full flex items-center justify-center overflow-hidden bg-[#141414]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_35%_35%,rgba(244,243,239,0.16),rgba(20,20,20,0.95)_70%)]"
            />
            <div
              aria-hidden="true"
              className="relative z-10 flex flex-col items-center justify-center select-none"
            >
              <CeroMark className="w-32 h-32 sm:w-40 sm:h-40 text-[#F4F3EF]/85" />
              <span className="mt-3 font-mono-editorial text-[9px] uppercase tracking-[0.34em] text-[#FFD400]">
                CERO // ARCHIVE 01
              </span>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#1B1B1B] to-transparent"
            />
          </div>

          {/* Columna derecha: título principal + subtítulo + historia + botones */}
          <div
            id="historia-cero"
            className="relative z-10 md:col-span-6 px-6 sm:px-12 py-12 md:py-16"
          >
            <h1 className="font-display font-black tracking-tight text-4xl sm:text-5xl md:text-6xl leading-none text-[#F4F3EF]">
              CERO
            </h1>
            <p className="mt-1.5 font-display font-light text-lg sm:text-xl tracking-[0.45em] text-[#F4F3EF]/85 uppercase">
              PROJECT
            </p>
            <p className="mt-2 font-mono-editorial text-[10px] tracking-[0.22em] text-[#FFD400]">
              by cero studio · historia y equipo
            </p>

            <p className="mt-6 font-serif text-xs sm:text-sm text-[#F4F3EF]/80 leading-relaxed max-w-md">
              CERO Project nació desde cero con una premisa clara: unir el
              análisis y la planificación estratégica con producciones
              audiovisuales cinematográficas. Cada proyecto parte de una idea
              honesta, se estructura con criterio y se ejecuta cuidando cada
              cuadro y cada detalle para generar resultados reales.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <a
                href="#equipo-cero"
                className="rounded-full bg-[#2E2E2E] hover:bg-[#FFD400] text-[#F4F3EF] hover:text-[#080808] font-sans text-xs px-5 py-1.5 transition-colors duration-300"
              >
                equipo.
              </a>
              <Link
                href="/contacto"
                className="rounded-full bg-[#2E2E2E] hover:bg-[#D95D39] text-[#F4F3EF] font-sans text-xs px-5 py-1.5 transition-colors duration-300"
              >
                info.
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FRANJA CENTRAL AMPLIA EN NEGRO: EQUIPO + SLIDERS + ABOUT US */}
      <section
        id="equipo-cero"
        className="bg-[#080808] py-16 sm:py-24 px-6 md:px-12 border-b border-[#F4F3EF]/10"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Izquierda: etiqueta vertical EQUIPO + cuadrícula 2x3 */}
          <div className="lg:col-span-5 flex items-center gap-3">
            <span
              className="font-display font-black uppercase text-xl sm:text-2xl tracking-[0.24em] text-[#F4F3EF]/45 select-none shrink-0"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              EQUIPO
            </span>

            <div className="w-full grid grid-cols-3 gap-3">
              {EQUIPO_GRID.map((tile) => {
                const isActive = tile.id === activeSlot;
                return (
                  <button
                    key={tile.id}
                    type="button"
                    onClick={() => setActiveSlot(tile.id)}
                    className={`aspect-square rounded-lg border p-3 flex flex-col items-center justify-center text-center transition-all duration-300 ${
                      isActive
                        ? "border-[#FFD400] bg-[#181818]"
                        : "border-[#F4F3EF]/15 bg-[#111111] hover:border-[#F4F3EF]/40"
                    }`}
                  >
                    <span className="font-mono-editorial text-[9px] uppercase tracking-[0.16em] text-[#FFD400]">
                      {tile.label}
                    </span>
                    <span className="mt-1 font-sans text-[9px] text-[#F4F3EF]/60 line-clamp-2">
                      {tile.rol}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Centro: tres controles deslizantes */}
          <div className="lg:col-span-2 flex lg:flex-col items-center justify-center gap-5 py-2">
            {([0, 1, 2] as const).map((idx) => (
              <div
                key={idx}
                className="relative w-12 h-4 rounded-full bg-[#242424] border border-[#F4F3EF]/20 flex items-center px-1"
              >
                <input
                  type="range"
                  min={15}
                  max={85}
                  value={sliderValues[idx]}
                  onChange={(e) =>
                    handleSliderChange(idx, Number(e.target.value))
                  }
                  aria-label={`Ajuste ${idx + 1}`}
                  className="w-full opacity-0 cursor-pointer z-10"
                />
                <span
                  style={{
                    left: `calc(${sliderValues[idx]}% - 6px)`,
                  }}
                  className="pointer-events-none absolute w-2.5 h-2.5 rounded-full bg-[#F4F3EF] transition-all duration-150"
                />
              </div>
            ))}
          </div>

          {/* Derecha: "about us" + frase cursiva + silueta/forma curvilínea */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#F4F3EF]">
                about us
              </h2>
              <p
                style={{ fontFamily: "var(--font-script), cursive" }}
                className="mt-1 text-lg sm:text-xl text-[#F4F3EF]/85"
              >
                Las grandes ideas nacen de CERO
              </p>
            </div>

            <div className="mt-6 relative rounded-2xl border border-[#F4F3EF]/12 bg-[#111111] p-6 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-10 top-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-[#F4F3EF]/90"
              />

              <div className="relative z-10 pl-20 sm:pl-24">
                <div className="flex flex-wrap gap-2 mb-3">
                  {EQUIPO_GRID.slice(0, 4).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveSlot(m.id)}
                      className={`w-7 h-7 rounded-full border text-[8px] font-mono-editorial uppercase flex items-center justify-center transition-colors ${
                        activeSlot === m.id
                          ? "border-[#FFD400] bg-[#FFD400] text-[#080808] font-bold"
                          : "border-[#F4F3EF]/30 bg-[#080808]/80 text-[#F4F3EF]/75 hover:border-[#FFD400]"
                      }`}
                    >
                      {m.id}
                    </button>
                  ))}
                </div>

                <p className="font-mono-editorial text-[10px] uppercase tracking-[0.2em] text-[#FFD400]">
                  {currentMember.rol}
                </p>
                <p className="mt-1 font-sans text-xs text-[#F4F3EF]/80 leading-relaxed">
                  {currentMember.bio}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2B. SUPERPOSICIÓN EDITORIAL "01" + COLUMNA DE NOTAS (ESTILO FANZINE) */}
        <div className="max-w-5xl mx-auto mt-20 sm:mt-24 pt-6">
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Tarjeta base izquierda + título superpuesto abajo */}
            <div className="relative md:col-span-6">
              <div className="relative z-10 border border-[#F4F3EF]/20 bg-[#121212] aspect-[3/4] max-w-sm p-6 flex flex-col justify-between shadow-2xl">
                <div className="flex items-center justify-between font-mono-editorial text-[9px] uppercase tracking-[0.24em] text-[#F4F3EF]/55">
                  <span>ARCHIVO // 01</span>
                  <span className="text-[#FFD400]">CERO.MX</span>
                </div>

                <div className="flex flex-col items-center justify-center my-auto">
                  <CeroMark className="w-24 h-24 sm:w-28 sm:h-28 text-[#F4F3EF]/90" />
                  <span
                    style={{ fontFamily: "var(--font-script), cursive" }}
                    className="mt-4 text-2xl text-[#FFD400]"
                  >
                    Desde cero
                  </span>
                </div>

                <div className="font-mono-editorial text-[9px] uppercase tracking-[0.2em] text-[#F4F3EF]/50 flex items-center justify-between">
                  <span>HISTORIA</span>
                  <span>EQUIPO</span>
                </div>
              </div>

              {/* Texto grande superpuesto sobre el borde inferior izquierdo */}
              <div className="relative z-20 -mt-10 sm:-mt-14 pl-2 sm:pl-6 font-display font-black uppercase text-3xl sm:text-4xl leading-[0.98] tracking-tight text-[#F4F3EF] drop-shadow-[0_6px_24px_rgba(0,0,0,0.95)]">
                <div>
                  CERO <span className="text-[#FFD400]">/</span>
                </div>
                <div>STUDIO.</div>
              </div>
            </div>

            {/* Columna derecha: "01" arriba y ficha superpuesta encima del bloque */}
            <div className="relative md:col-span-6 md:-ml-12 md:mt-10 z-20">
              <div className="flex justify-end pr-4 mb-4">
                <span className="font-display font-light text-4xl sm:text-5xl tracking-wider text-[#F4F3EF]/90">
                  01
                </span>
              </div>

              <div className="border border-[#F4F3EF]/20 bg-[#4A4A4A] text-[#F4F3EF] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                <span className="font-mono-editorial text-[10px] uppercase tracking-[0.26em] text-[#FFD400]">
                  ORIGEN &amp; VISIÓN
                </span>
                <h3 className="mt-1 font-display font-black uppercase text-xl sm:text-2xl tracking-wide">
                  HISTORIA DE CERO
                </h3>

                <div className="mt-5 space-y-4 font-sans text-xs sm:text-sm text-[#F4F3EF]/90 leading-relaxed">
                  <p>
                    CERO Project nació de la necesidad de crear proyectos con
                    dirección clara desde su primer día. En lugar de improvisar
                    piezas aisladas, estructuramos cada idea con análisis,
                    planeación y lenguaje cinematográfico.
                  </p>
                  <p>
                    Nuestro equipo reúne criterio estratégico, sensibilidad visual
                    y ejecución técnica para que cada campaña y producción
                    tenga presencia real y resultados medibles.
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#F4F3EF]/15 grid grid-cols-2 gap-4 items-end">
                  <div className="font-mono-editorial text-[9px] uppercase tracking-[0.18em] text-[#F4F3EF]/75 leading-relaxed">
                    <p className="text-[#FFD400]">ENFOQUE CERO</p>
                    <p>ESTRATEGIA · CINE · RESULTADOS</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-extrabold uppercase text-base sm:text-lg tracking-wider block leading-none">
                      DESDE
                    </span>
                    <span className="font-display font-extrabold uppercase text-base sm:text-lg tracking-wider text-[#FFD400] block leading-tight">
                      CERO.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FRANJA INFERIOR AMPLIA: SÍMBOLOS + BLOQUE CLARO CON CITA/AÑO + BLOQUE VISUAL DERECHO */}
      <section className="bg-[#141414] text-[#F4F3EF] py-16 sm:py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          {/* Fila superior de notas con símbolos */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-14">
            <div className="md:col-span-5">
              <div className="font-mono-editorial text-sm text-[#FFD400] mb-2">
                ◈ 01
              </div>
              <p className="font-serif text-xs sm:text-sm text-[#F4F3EF]/85 leading-relaxed">
                Nuestro equipo trabaja de forma cercana y directa: estrategia,
                cámara y postproducción alineados desde el inicio para que cada
                historia tenga fuerza y claridad.
              </p>
            </div>

            <div className="md:col-span-2 flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border border-[#F4F3EF]/25 flex items-center justify-center text-[#F4F3EF]/70">
                <CeroMark className="w-6 h-6" />
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="font-mono-editorial text-sm text-[#D95D39] mb-2">
                ◈ 02
              </div>
              <p className="font-serif text-xs sm:text-sm text-[#F4F3EF]/85 leading-relaxed">
                Cada marca o proyecto que llega a CERO se construye con rigor
                técnico y estética editorial, cuidando el detalle sin perder el
                objetivo comercial.
              </p>
            </div>
          </div>

          {/* Bloque inferior amplio: panel claro con cita y "2026" + panel visual a la derecha */}
          <div className="grid grid-cols-1 md:grid-cols-12 border border-[#F4F3EF]/15 overflow-hidden">
            <div className="md:col-span-6 bg-[#CFCBC2] text-[#141414] p-8 sm:p-12 flex flex-col justify-between min-h-[300px] sm:min-h-[360px]">
              <div className="font-mono-editorial text-[9px] uppercase tracking-[0.24em] text-[#141414]/65">
                CERO ARCHIVE // NOTA
              </div>

              <div className="my-auto py-4 text-center max-w-sm mx-auto">
                <p
                  style={{ fontFamily: "var(--font-script), cursive" }}
                  className="text-xl sm:text-2xl text-[#141414] leading-snug"
                >
                  &ldquo;Las grandes ideas nacen de CERO cuando la visión y la
                  ejecución caminan juntas.&rdquo;
                </p>
                <p className="mt-3 font-sans text-[11px] sm:text-xs text-[#141414]/75 leading-relaxed">
                  Construimos historias visuales con propósito, estrategia y
                  estética cinematográfica.
                </p>
              </div>

              <div className="text-center font-display font-black text-3xl sm:text-5xl tracking-tight text-[#F4F3EF] drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]">
                2026
              </div>
            </div>

            <div className="relative md:col-span-6 bg-[#1A1A1A] p-8 sm:p-12 flex flex-col justify-between min-h-[300px] sm:min-h-[360px] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,212,0,0.12),transparent_65%)]"
              />

              <div className="relative z-10 flex items-center justify-between font-mono-editorial text-[10px] uppercase tracking-[0.24em] text-[#F4F3EF]/60">
                <span>ESTUDIO // EQUIPO</span>
                <span className="text-[#FFD400]">CERO PROJECT</span>
              </div>

              <div className="relative z-10 my-auto">
                <CeroMark className="w-20 h-20 text-[#F4F3EF]/80" />
                <p className="mt-4 font-display font-bold uppercase text-lg sm:text-xl tracking-wide text-[#F4F3EF]">
                  LISTOS PARA EMPEZAR DESDE CERO
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F4F3EF]/12 font-mono-editorial text-[10px] uppercase tracking-[0.2em]">
                <div className="flex items-center gap-5 text-[#F4F3EF]/65">
                  <Link
                    href="/"
                    className="hover:text-[#FFD400] transition-colors"
                  >
                    Inicio
                  </Link>
                  <Link
                    href="/proyectos"
                    className="hover:text-[#FFD400] transition-colors"
                  >
                    Proyectos
                  </Link>
                </div>
                <Link
                  href="/contacto"
                  className="text-[#FFD400] hover:text-[#F4F3EF] transition-colors"
                >
                  Iniciar proyecto →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
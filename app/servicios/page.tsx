"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useHomeLoad } from "@/components/HomeLoadContext";

const SERVICES = [
  {
    code: "01",
    category: "PLANIFICACIÓN & ANÁLISIS",
    title: "RESULTADOS GUIADOS POR DATOS",
    description:
      "Auditamos tu marca, analizamos el mercado y definimos métricas claras antes de producir. Cada pieza responde a un objetivo comercial medible.",
    deliverables: [
      "Diagnóstico de marca y competencia",
      "Planificación estratégica y definición de KPIs",
      "Análisis de desempeño y optimización continua",
    ],
  },
  {
    code: "02",
    category: "CAMPAÑAS PUBLICITARIAS",
    title: "CONCEPTO CREATIVO & CONVERSIÓN",
    description:
      "Conceptualizamos y ejecutamos campañas diseñadas para captar atención real, posicionar autoridad y convertir audiencia en clientes.",
    deliverables: [
      "Dirección creativa y arquitectura de campaña",
      "Piezas hero y formatos modulados por canal",
      "Estrategia de lanzamiento y rendimiento",
    ],
  },
  {
    code: "03",
    category: "PRODUCCIÓN SUPERIOR",
    title: "ESTÁNDAR CINEMATOGRÁFICO",
    description:
      "Producciones audiovisuales por encima del promedio de la industria: óptica de cine, dirección de arte, ritmo editorial y diseño sonoro.",
    deliverables: [
      "Guion, preproducción y dirección en set",
      "Cinematografía e iluminación editorial",
      "Edición, color grading y diseño sonoro",
    ],
  },
];

export default function ServiciosPage() {
  const { markHomeReady } = useHomeLoad();

  useEffect(() => {
    markHomeReady();
  }, [markHomeReady]);

  return (
    <main className="bg-[#080808] text-[#F4F3EF] pt-36 pb-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Cabecera minimalista */}
        <header className="pb-14 border-b border-[#F4F3EF]/10">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFD400] mb-3">
            CAPACIDADES // SERVICIOS
          </p>
          <h1 className="font-display font-black uppercase text-3xl sm:text-5xl tracking-tight leading-[1.04]">
            SERVICIOS
          </h1>
          <p className="mt-5 font-sans text-sm text-[#F4F3EF]/65 max-w-xl leading-relaxed">
            Resultados mediante planificación y análisis, campañas
            publicitarias y producciones de contenido superiores al resto.
          </p>
        </header>

        {/* Lista editorial numerada con líneas finas */}
        <section className="divide-y divide-[#F4F3EF]/10">
          {SERVICES.map((service) => (
            <div
              key={service.code}
              className="py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              <div className="md:col-span-3">
                <span className="font-sans text-xs font-bold tracking-[0.25em] text-[#FFD400]">
                  ({service.code})
                </span>
                <p className="mt-2 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50">
                  {service.category}
                </p>
              </div>

              <div className="md:col-span-9">
                <h2 className="font-display font-extrabold uppercase text-xl sm:text-2xl tracking-tight text-[#F4F3EF]">
                  {service.title}
                </h2>
                <p className="mt-3 font-sans text-sm text-[#F4F3EF]/70 leading-relaxed max-w-2xl">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2 text-xs text-[#F4F3EF]/80">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-1 h-1 rounded-full bg-[#D95D39]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* Cierre minimalista */}
        <div className="mt-10 pt-10 border-t border-[#F4F3EF]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span
            style={{ fontFamily: "var(--font-script), cursive" }}
            className="text-2xl text-[#FFD400]"
          >
            Las grandes ideas nacen de cero
          </span>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center rounded-full bg-[#F4F3EF] hover:bg-[#FFD400] text-[#080808] font-sans text-xs font-semibold uppercase tracking-[0.2em] px-6 py-3 transition-colors duration-300"
          >
            Solicitar propuesta
          </Link>
        </div>
      </div>
    </main>
  );
}
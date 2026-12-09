"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useHomeLoad } from "@/components/HomeLoadContext";

type ProjectCategory = "TODOS" | "CAMPAÑAS" | "PRODUCCIÓN" | "ESTRATEGIA";

interface ProjectItem {
  id: string;
  code: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, "TODOS">;
  outcome: string;
  summary: string;
  vimeoId: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "p-01",
    code: "01",
    title: "LANZAMIENTO & POSICIONAMIENTO DE MARCA",
    client: "CHANEL ARCHIVE",
    category: "CAMPAÑAS",
    outcome: "+64% INTERACCIÓN EN LANZAMIENTO",
    summary:
      "Planificación de medios, dirección creativa y pieza hero cinematográfica enfocada en conversión y recordación.",
    vimeoId: "1230798133",
  },
  {
    id: "p-02",
    code: "02",
    title: "PELÍCULA COMERCIAL DE ALTA ESTÉTICA",
    client: "LOUIS V. EDIT",
    category: "PRODUCCIÓN",
    outcome: "ESTÁNDAR CINEMATOGRÁFICO 4K",
    summary:
      "Rodaje de alta precisión, iluminación controlada, etalonaje editorial y diseño sonoro envolvente.",
    vimeoId: "1230798133",
  },
  {
    id: "p-03",
    code: "03",
    title: "ARQUITECTURA DE CONTENIDO & ANÁLISIS",
    client: "NIKE LAB",
    category: "ESTRATEGIA",
    outcome: "2.4X RETORNO SOBRE INVERSIÓN",
    summary:
      "Auditoría de audiencia, matriz de piezas por etapa del embudo y optimización constante por desempeño.",
    vimeoId: "1230798133",
  },
  {
    id: "p-04",
    code: "04",
    title: "SERIE DOCUMENTAL DE AUTOR",
    client: "PRADA VISUALS",
    category: "PRODUCCIÓN",
    outcome: "+82% TIEMPO PROMEDIO DE VISTA",
    summary:
      "Narrativa íntima con estética retro-cinematográfica para construir autoridad cultural y deseo de marca.",
    vimeoId: "1230798133",
  },
  {
    id: "p-05",
    code: "05",
    title: "CAMPAÑA OMNICANAL DE TEMPORADA",
    client: "PUMA PERFORMANCE",
    category: "CAMPAÑAS",
    outcome: "-38% COSTO POR RESULTADO CLAVE",
    summary:
      "Sistema modular de videos cortos y piezas principales calibradas para rendimiento en plataformas digitales.",
    vimeoId: "1230798133",
  },
  {
    id: "p-06",
    code: "06",
    title: "REDISEÑO ESTRATÉGICO DE MENSAJE",
    client: "UNDER ARMOR SERIES",
    category: "ESTRATEGIA",
    outcome: "+51% CALIDAD DE LEADS COMERCIALES",
    summary:
      "Investigación competitiva, redefinición de propuesta de valor y calendario de ejecución trimestral.",
    vimeoId: "1230798133",
  },
];

const CATEGORIES: ProjectCategory[] = [
  "TODOS",
  "CAMPAÑAS",
  "PRODUCCIÓN",
  "ESTRATEGIA",
];

export default function ProyectosPage() {
  const { markHomeReady } = useHomeLoad();
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("TODOS");
  const [activeVimeoId, setActiveVimeoId] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState<string>("");

  useEffect(() => {
    markHomeReady();
  }, [markHomeReady]);

  const filteredProjects =
    selectedCategory === "TODOS"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  const openReel = (vimeoId: string, title: string) => {
    setActiveVimeoId(vimeoId);
    setActiveTitle(title);
  };

  return (
    <main className="bg-[#080808] text-[#F4F3EF] pt-36 pb-28 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Cabecera minimalista */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#F4F3EF]/10">
          <div>
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFD400] mb-3">
              ARCHIVO // PROYECTOS
            </p>
            <h1 className="font-display font-black uppercase text-3xl sm:text-5xl tracking-tight leading-[1.04]">
              PROYECTOS
            </h1>
          </div>

          {/* Filtros minimalistas en texto */}
          <div className="flex flex-wrap items-center gap-6">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`font-sans text-[11px] font-semibold uppercase tracking-[0.22em] pb-1 transition-colors ${
                    active
                      ? "text-[#FFD400] border-b border-[#FFD400]"
                      : "text-[#F4F3EF]/50 hover:text-[#F4F3EF]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </header>

        {/* Grilla limpia de piezas */}
        <section className="pt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
          {filteredProjects.map((project) => (
            <article key={project.id} className="group flex flex-col">
              <button
                type="button"
                onClick={() => openReel(project.vimeoId, project.title)}
                className="relative w-full aspect-video overflow-hidden border border-[#F4F3EF]/12 group-hover:border-[#FFD400]/60 bg-[#0D0D0D] flex items-center justify-center transition-colors duration-300"
              >
                <span className="absolute top-3 left-3 font-sans text-[10px] tracking-[0.2em] text-[#F4F3EF]/45">
                  {project.code}
                </span>
                <span className="relative z-10 w-10 h-10 rounded-full border border-[#F4F3EF]/35 group-hover:border-[#FFD400] group-hover:bg-[#FFD400] text-[#F4F3EF] group-hover:text-[#080808] flex items-center justify-center text-xs transition-all duration-300">
                  ▶
                </span>
              </button>

              <div className="mt-4 flex items-center justify-between text-[10px] font-sans uppercase tracking-[0.2em] text-[#F4F3EF]/45">
                <span>{project.client}</span>
                <span className="text-[#D95D39]">{project.outcome}</span>
              </div>

              <h2 className="mt-2 font-display font-extrabold uppercase text-sm tracking-[0.12em] text-[#F4F3EF] group-hover:text-[#FFD400] transition-colors">
                {project.title}
              </h2>

              <p className="mt-2 font-sans text-xs text-[#F4F3EF]/60 leading-relaxed">
                {project.summary}
              </p>
            </article>
          ))}
        </section>

        {/* Cierre sutil */}
        <div className="mt-24 pt-10 border-t border-[#F4F3EF]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-sans text-xs text-[#F4F3EF]/55">
            ¿Buscas planificación, campaña o producción para tu marca?
          </p>
          <Link
            href="/contacto"
            className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-[#FFD400] hover:text-[#F4F3EF] transition-colors"
          >
            Iniciar proyecto →
          </Link>
        </div>
      </div>

      {activeVimeoId && (
        <div
          onClick={() => setActiveVimeoId(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl aspect-video bg-[#080808] border border-[#F4F3EF]/20"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#FFD400]">
                {activeTitle}
              </span>
              <button
                type="button"
                onClick={() => setActiveVimeoId(null)}
                className="font-sans text-xs uppercase tracking-[0.22em] text-[#F4F3EF]/80 hover:text-[#FFD400]"
              >
                Cerrar ✕
              </button>
            </div>
            <iframe
              src={`https://player.vimeo.com/video/${activeVimeoId}?autoplay=1&title=0&byline=0&portrait=0`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={activeTitle || "CERO Project Reel"}
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </main>
  );
}
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import CeroMark from "./CeroMark";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Desde 0", href: "/servicios" },
  { label: "Contacto", href: "/contacto" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-transparent pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        {/* Marca / Isotipo sin marco de texto */}
        <Link
          href="/"
          className="pointer-events-auto group flex items-center gap-3 text-[#F4F3EF] drop-shadow-sm"
        >
          <CeroMark className="w-6 h-6 text-[#FFD400] group-hover:rotate-90 transition-transform duration-500" />
          <span className="font-mono-editorial text-xs sm:text-sm uppercase tracking-[0.22em]">
            CERO PROJECT
          </span>
        </Link>

        {/* Navegación Desktop limpia sin marcos */}
        <nav className="pointer-events-auto hidden md:flex items-center gap-9">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-mono-editorial text-xs uppercase tracking-[0.22em] transition-colors duration-300 drop-shadow-sm ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-[#F4F3EF]/85 hover:text-[#FFD400]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Enlace de acción a la derecha sin marco ni fondo */}
        <div className="pointer-events-auto hidden md:flex items-center">
          <Link
            href="/contacto"
            className="font-mono-editorial text-xs uppercase tracking-[0.22em] text-[#F4F3EF]/85 hover:text-[#FFD400] transition-colors duration-300 drop-shadow-sm"
          >
            Iniciar proyecto
          </Link>
        </div>

        {/* Botón Menú Móvil sin marco */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="pointer-events-auto md:hidden font-mono-editorial text-xs uppercase tracking-[0.22em] text-[#F4F3EF] hover:text-[#FFD400] transition-colors"
          aria-label="Abrir menú"
        >
          {menuOpen ? "Cerrar" : "Menú"}
        </button>
      </div>

      {/* Desplegable Móvil */}
      {menuOpen && (
        <div className="pointer-events-auto md:hidden bg-[#080808]/95 backdrop-blur-md px-6 py-8 flex flex-col gap-6 border-b border-[#F4F3EF]/10">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`font-display text-2xl uppercase font-bold tracking-tight transition-colors ${
                  isActive
                    ? "text-[#FFD400]"
                    : "text-[#F4F3EF] hover:text-[#FFD400]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
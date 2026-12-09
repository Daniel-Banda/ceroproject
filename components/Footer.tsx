import Link from "next/link";

const contactLinks = [
  { label: "Iniciar proyecto", href: "/contacto" },
  { label: "Sumarte al equipo", href: "/contacto" },
  { label: "Prensa & medios", href: "/contacto" },
  { label: "Escríbenos", href: "/contacto" },
];

const exploreLinks = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Servicios", href: "/servicios" },
  { label: "Contacto", href: "/contacto" },
];

const socialLinks = [
  { label: "Instagram", href: "https://instagram.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "Vimeo", href: "https://vimeo.com", external: true },
];

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#080808]/12 bg-[#F4F3EF] text-[#080808] pt-16 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Parte superior: bloque izquierdo con mensaje + botón pill oscuro, y 3 columnas a la derecha */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16">
          {/* Columna izquierda */}
          <div className="lg:col-span-5 flex flex-col items-start justify-between gap-7 max-w-md">
            <div>
              <p className="font-sans font-medium text-2xl sm:text-[26px] leading-[1.22] tracking-tight text-[#080808]">
                Mantente al día con nuestras piezas, rodajes y novedades desde{" "}
                <span
                  style={{ fontFamily: "var(--font-script), cursive" }}
                  className="text-3xl sm:text-[32px] text-[#D95D39] font-bold"
                >
                  CERO.
                </span>
              </p>
            </div>

            <Link
              href="/contacto"
              className="inline-flex items-center justify-center rounded-full bg-[#080808] hover:bg-[#FFD400] text-[#F4F3EF] hover:text-[#080808] font-sans text-xs sm:text-sm font-semibold px-6 py-3 transition-colors duration-300"
            >
              Iniciar proyecto
            </Link>
          </div>

          {/* Columnas derechas */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10">
            {/* Columna 1: Contacto */}
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808] mb-5">
                CONTACTO
              </h3>
              <ul className="space-y-2.5 text-sm text-[#080808]/65">
                {contactLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-[#080808] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 2: Navegación */}
            <div>
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808] mb-5">
                EXPLORAR
              </h3>
              <ul className="space-y-2.5 text-sm text-[#080808]/65">
                {exploreLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="hover:text-[#080808] transition-colors duration-200"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Columna 3: Redes */}
            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#080808] mb-5">
                SÍGUENOS
              </h3>
              <ul className="space-y-2.5 text-sm text-[#080808]/65">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#D95D39] transition-colors duration-200"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Línea divisoria inferior y barra legal */}
        <div className="border-t border-[#080808]/12 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#080808]/60">
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/" className="hover:text-[#080808] transition-colors">
              Mapa del sitio
            </Link>
            <Link
              href="/contacto"
              className="hover:text-[#080808] transition-colors"
            >
              Aviso de privacidad
            </Link>
            <Link
              href="/servicios"
              className="hover:text-[#080808] transition-colors"
            >
              Términos
            </Link>
          </div>

          <p className="text-[#080808]/50">
            © 2026, CERO Project. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
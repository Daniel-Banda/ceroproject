"use client";

import { useEffect, useState, FormEvent } from "react";
import { useHomeLoad } from "@/components/HomeLoadContext";

const FOCUS_OPTIONS = [
  "Planificación y Análisis",
  "Campaña Publicitaria",
  "Producción Superior",
  "Proyecto Integral",
];

export default function ContactoPage() {
  const { markHomeReady } = useHomeLoad();
  const [selectedFocus, setSelectedFocus] = useState<string>(FOCUS_OPTIONS[3]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    markHomeReady();
  }, [markHomeReady]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="bg-[#080808] text-[#F4F3EF] pt-36 pb-28 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Cabecera minimalista */}
        <header className="pb-14 border-b border-[#F4F3EF]/10">
          <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#FFD400] mb-3">
            INICIAR PROYECTO
          </p>
          <h1 className="font-display font-black uppercase text-3xl sm:text-5xl tracking-tight leading-[1.04]">
            CONTACTO
          </h1>
          <p className="mt-5 font-sans text-sm text-[#F4F3EF]/65 max-w-xl leading-relaxed">
            Cuéntanos sobre tu marca y los resultados que buscas construir.
          </p>
        </header>

        {/* Formulario limpio en dos columnas */}
        <section className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-8 text-xs font-sans">
            <div>
              <p className="uppercase tracking-[0.22em] text-[#F4F3EF]/45 text-[10px]">
                ESTUDIO
              </p>
              <p className="mt-1.5 text-[#F4F3EF]/85">CERO Project — México</p>
            </div>

            <div>
              <p className="uppercase tracking-[0.22em] text-[#F4F3EF]/45 text-[10px]">
                CORREO DIRECTO
              </p>
              <a
                href="mailto:hola@ceroproject.studio"
                className="mt-1.5 inline-block text-[#FFD400] hover:underline"
              >
                hola@ceroproject.studio
              </a>
            </div>

            <div>
              <span
                style={{ fontFamily: "var(--font-script), cursive" }}
                className="text-2xl text-[#F4F3EF]/75"
              >
                Todo empieza desde cero.
              </span>
            </div>
          </div>

          <div className="lg:col-span-8">
            {submitted ? (
              <div className="border border-[#F4F3EF]/15 p-8 sm:p-10">
                <p className="font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-[#FFD400]">
                  MENSAJE ENVIADO
                </p>
                <h2 className="mt-3 font-display font-extrabold uppercase text-2xl text-[#F4F3EF]">
                  GRACIAS, {name.toUpperCase()}
                </h2>
                <p className="mt-3 font-sans text-sm text-[#F4F3EF]/70 leading-relaxed">
                  Recibimos tu solicitud sobre{" "}
                  <span className="text-[#FFD400]">{selectedFocus}</span>. Te
                  escribiremos pronto a{" "}
                  <span className="text-[#F4F3EF]">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="mt-7 font-sans text-xs uppercase tracking-[0.2em] text-[#F4F3EF]/70 hover:text-[#FFD400] border-b border-[#F4F3EF]/30 pb-1 transition-colors"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div>
                  <label className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50 mb-3">
                    ENFOQUE
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {FOCUS_OPTIONS.map((option) => {
                      const active = selectedFocus === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedFocus(option)}
                          className={`px-3.5 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] border transition-colors ${
                            active
                              ? "bg-[#FFD400] text-[#080808] border-[#FFD400]"
                              : "bg-transparent text-[#F4F3EF]/65 border-[#F4F3EF]/15 hover:border-[#F4F3EF]/40"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50 mb-2"
                    >
                      NOMBRE *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full bg-transparent border-b border-[#F4F3EF]/20 focus:border-[#FFD400] outline-none py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#F4F3EF]/25 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50 mb-2"
                    >
                      CORREO *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nombre@empresa.com"
                      className="w-full bg-transparent border-b border-[#F4F3EF]/20 focus:border-[#FFD400] outline-none py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#F4F3EF]/25 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50 mb-2"
                  >
                    MARCA O PROYECTO
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Nombre de tu marca"
                    className="w-full bg-transparent border-b border-[#F4F3EF]/20 focus:border-[#FFD400] outline-none py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#F4F3EF]/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4F3EF]/50 mb-2"
                  >
                    DETALLES DEL PROYECTO
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Objetivos, tiempos o requerimientos clave..."
                    className="w-full bg-transparent border-b border-[#F4F3EF]/20 focus:border-[#FFD400] outline-none py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#F4F3EF]/25 resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-[#F4F3EF] hover:bg-[#FFD400] text-[#080808] font-sans text-xs font-semibold uppercase tracking-[0.2em] px-8 py-3.5 transition-colors duration-300"
                >
                  Enviar mensaje
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
import Reveal from './Reveal';

export default function Hero({
  yearsOfExperience,
  regionsCovered,
  phoneHref,
}: {
  yearsOfExperience: string;
  regionsCovered: number;
  phoneHref: string;
}) {
  const base = import.meta.env.BASE_URL;

  return (
    <section
      id="inicio"
      data-foco
      className="foco-cursor overflow-hidden pt-40 pb-28 md:pt-48 md:pb-36"
    >
      {/* El fondo se acerca lento al cargar; el contenedor recorta el 108%.
          Crece desde la esquina del encuadre para no mover el swoosh. */}
      <Reveal
        variante="foto-fondo"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <img
          src={`${base}images/hero-background.png`}
          alt=""
          className="h-full w-full origin-bottom-left object-cover object-left-bottom"
        />
      </Reveal>

      <div className="container-max relative z-10 mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal variante="enfoque" className="space-y-8">
            {/* Tarjeta blanca: el texto va en negro y se lee igual sobre la
                franja navy que sobre el blanco del swoosh. */}
            <div className="relative max-w-xl rounded-3xl bg-white/95 p-7 md:p-9 shadow-2xl shadow-black/30 border-l-8 border-accent">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 font-label text-xs font-bold uppercase tracking-widest text-accent">
                <span
                  className="material-symbols-outlined text-base"
                  aria-hidden="true"
                >
                  verified
                </span>
                Autorizado por el MTT
              </span>
              <h1 className="mt-5 text-5xl lg:text-7xl font-extrabold leading-[1.02] tracking-tight text-black">
                Taxímetros certificados.
              </h1>
              <p className="mt-5 text-lg lg:text-xl leading-relaxed text-black">
                Equipos <strong className="font-bold">no adulterables</strong>,
                aprobados por el{' '}
                <strong className="font-bold">
                  Ministerio de Transportes de Chile
                </strong>
                , con más de{' '}
                <strong className="font-bold">{yearsOfExperience} años</strong>{' '}
                de trayectoria y cobertura a nivel nacional.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={`tel:${phoneHref}`}
                className="boton lg:hidden bg-accent hover:bg-accent-container text-on-accent px-8 py-4 rounded-lg font-bold text-base flex items-center gap-2"
              >
                <span
                  className="material-symbols-outlined text-lg"
                  aria-hidden="true"
                >
                  call
                </span>
                Llamar ahora
              </a>
              <a
                href="#productos"
                className="boton hidden lg:inline-flex items-center gap-2 bg-accent hover:bg-accent-container text-on-accent px-8 py-4 rounded-lg font-bold text-base"
              >
                Ver Productos
                <span
                  className="material-symbols-outlined boton-flecha text-lg"
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </a>
              <a
                href="#contacto"
                className="boton bg-white border-2 border-outline text-primary px-8 py-4 rounded-lg font-bold hover:bg-surface-alt text-base"
              >
                Contáctanos
              </a>
            </div>
          </Reveal>

          <Reveal retraso={120} className="hidden lg:flex justify-end">
            <div data-hover-grupo className="relative w-full max-w-xl">
              <Reveal
                variante="foto"
                className="overflow-hidden rounded-3xl border border-white/10 bg-secondary shadow-2xl shadow-black/50"
              >
                <img
                  src={`${base}images/taximetro.jpg`}
                  srcSet={`${base}images/taximetro-800.jpg 800w, ${base}images/taximetro.jpg 1600w`}
                  sizes="(min-width: 1280px) 576px, 45vw"
                  width={1600}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                  alt="Taxímetro CLINITAXI Metrix-F185 con su pantalla azul encendida"
                  className="foto-zoom w-full object-cover"
                />
              </Reveal>
              <div className="absolute -bottom-6 -left-8 w-60 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
                <div className="h-0.5 bg-accent" />
                <div className="bg-secondary/95 backdrop-blur-sm px-4 py-4 space-y-3">
                  <div className="flex gap-2.5 items-start">
                    <div className="w-8 h-8 rounded-lg bg-accent/20 border border-accent/30 flex items-center justify-center shrink-0">
                      <span
                        className="material-symbols-outlined text-accent text-base"
                        aria-hidden="true"
                      >
                        workspace_premium
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-sm leading-snug">
                      Autorizado por el Ministerio de Transportes
                    </h3>
                  </div>
                  <ul className="space-y-2 border-t border-white/10 pt-3">
                    <li className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-accent text-sm shrink-0"
                        aria-hidden="true"
                      >
                        lock
                      </span>
                      <span className="text-white/80 text-xs">
                        Equipos no adulterables
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-accent text-sm shrink-0"
                        aria-hidden="true"
                      >
                        verified_user
                      </span>
                      <span className="text-white/80 text-xs">
                        Certificación vigente
                      </span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span
                        className="material-symbols-outlined text-accent text-sm shrink-0"
                        aria-hidden="true"
                      >
                        public
                      </span>
                      <span className="text-white/80 text-xs">
                        Cobertura en {regionsCovered} regiones
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full rounded-3xl border border-accent/20 -z-10" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Indicador de scroll: solo la flecha, en azul de acento para que se lea
          tanto sobre la franja navy como sobre el blanco del swoosh. */}
      <a
        href="#servicios"
        aria-label="Ir a la siguiente sección"
        className="elemento-aparece absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2"
        style={{ animationDelay: '1200ms' }}
      >
        <span
          className="scroll-flecha material-symbols-outlined text-accent text-4xl"
          aria-hidden="true"
        >
          keyboard_arrow_down
        </span>
      </a>
    </section>
  );
}

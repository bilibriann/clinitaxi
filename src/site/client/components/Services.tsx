import type { SiteViewModel } from '../../site.service';
import Reveal from './Reveal';

export default function Services({ stats }: { stats: SiteViewModel['stats'] }) {
  const base = import.meta.env.BASE_URL;

  return (
    <section
      id="servicios"
      className="py-24 bg-white border-b border-outline-variant/40"
    >
      <div className="container-max mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <Reveal variante="izquierda" className="space-y-8">
            <span className="text-success font-label text-xs tracking-widest uppercase font-bold">
              Nuestro Compromiso
            </span>
            <h2 className="linea-decorativa text-3xl md:text-4xl font-bold text-primary tracking-tight">
              Confianza construida en precisión
            </h2>
            <p className="text-on-surface-variant text-lg leading-relaxed">
              No solo instalamos taxímetros: garantizamos equipos no
              adulterables, que cumplen con la normativa vigente y respaldan la
              relación entre conductores y pasajeros.
            </p>
            <div className="space-y-6 pt-2">
              <div className="item-interactivo group flex gap-5 items-start rounded-xl p-2 -m-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0 transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent">
                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    verified_user
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">
                    Certificación oficial
                  </h3>
                  <p className="text-on-surface-variant">
                    Equipos autorizados y aprobados por el Ministerio de
                    Transportes de Chile.
                  </p>
                </div>
              </div>
              <div className="item-interactivo group flex gap-5 items-start rounded-xl p-2 -m-2">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0 transition-colors duration-200 group-hover:bg-accent group-hover:text-on-accent">
                  <span
                    className="material-symbols-outlined"
                    aria-hidden="true"
                  >
                    lock
                  </span>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-on-surface mb-1">
                    No adulterables
                  </h3>
                  <p className="text-on-surface-variant">
                    Tecnología que protege la integridad de la medición durante
                    todo su ciclo de vida.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal
            variante="derecha"
            retraso={80}
            className="grid grid-cols-2 gap-4"
          >
            <figure
              data-hover-grupo
              className="col-span-2 w-full max-w-xs sm:max-w-sm mx-auto space-y-3"
            >
              {/* Mismo tratamiento que la figura de Productos: el wrapper recorta
                  el zoom del hover para que no desborde la esquina redondeada. */}
              <Reveal
                variante="foto"
                className="overflow-hidden rounded-2xl shadow-[0_4px_24px_rgba(12,63,126,0.12)] bg-white"
              >
                <img
                  src={`${base}images/taximetro-02.svg`}
                  width={566}
                  height={601}
                  loading="lazy"
                  decoding="async"
                  alt="Placa electrónica del taxímetro CLINITAXI con la leyenda Hecho en Chile por Clinitaxi"
                  className="foto-zoom w-full aspect-[4/3] object-cover object-top"
                />
              </Reveal>
              <figcaption className="text-sm text-on-surface-variant">
                Electrónica diseñada y fabricada en Chile por CLINITAXI.
              </figcaption>
            </figure>
            <div className="tarjeta-interactiva border border-transparent bg-surface-alt rounded-2xl p-8 flex flex-col justify-center items-center text-center gap-2">
              <span className="text-4xl font-extrabold text-primary">
                {stats.yearsOfExperience}
              </span>
              <span className="text-sm text-on-surface-variant font-medium">
                Años de experiencia
              </span>
            </div>
            <div className="tarjeta-interactiva border border-transparent bg-surface-alt rounded-2xl p-8 flex flex-col justify-center items-center text-center gap-2">
              <span className="text-4xl font-extrabold text-primary">
                {stats.regionsCovered}
              </span>
              <span className="text-sm text-on-surface-variant font-medium">
                Regiones con cobertura
              </span>
            </div>
            <div className="tarjeta-interactiva border border-transparent bg-primary rounded-2xl p-8 flex flex-col justify-center items-center text-center gap-2 col-span-2">
              <span
                className="material-symbols-outlined text-accent text-3xl"
                aria-hidden="true"
              >
                workspace_premium
              </span>
              <span className="text-white font-semibold">
                Aprobados por el Ministerio de Transportes
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

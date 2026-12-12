import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';

// El sitio se publica estático (GitHub Pages), así que el envío lo recibe Web3Forms
// y lo reenvía por correo al buzón asociado a la access key. Mientras la key no esté
// configurada (VITE_WEB3FORMS_ACCESS_KEY al compilar), el formulario abre el cliente
// de correo del visitante con el mensaje armado hacia `email`, como antes.

const ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as
  string | undefined;

const MOTIVOS = [
  'Cotización de taxímetro',
  'Servicio técnico / reparación',
  'Certificación o recertificación',
  'Distribuidores y regiones',
  'Otro',
] as const;

const LIMITES = { nombre: 80, email: 120, telefono: 20, mensaje: 1500 };
const MENSAJE_MIN = 20;
const TIEMPO_MINIMO_MS = 4000;
const ESPERA_ENTRE_ENVIOS_MS = 60_000;
const MAX_ENLACES = 2;
const CLAVE_ULTIMO_ENVIO = 'clinitaxi:ultimo-envio-contacto';

const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
const PATRON_TELEFONO = /^(\+?56)?\s?9\s?\d{4}\s?\d{4}$/;
const PATRON_NOMBRE = /^[\p{L}][\p{L}\s'.-]+$/u;
const PATRON_ENLACE = /(https?:\/\/|www\.)\S+/gi;
const PATRON_SPAM =
  /\b(viagra|casino|crypto|bitcoin|forex|loan|seo services|backlinks?)\b|<[^>]+>|\[url=/i;

type Campos = {
  nombre: string;
  email: string;
  telefono: string;
  motivo: string;
  mensaje: string;
};
type Errores = Partial<Record<keyof Campos, string>>;
type Estado =
  'editando' | 'enviando' | 'enviado' | 'abierto' | 'bloqueado' | 'error';

const VACIO: Campos = {
  nombre: '',
  email: '',
  telefono: '',
  motivo: '',
  mensaje: '',
};

function validar(c: Campos): Errores {
  const e: Errores = {};
  const nombre = c.nombre.trim();
  if (nombre.length < 3) e.nombre = 'Ingresa tu nombre (mínimo 3 caracteres).';
  else if (!PATRON_NOMBRE.test(nombre))
    e.nombre = 'El nombre solo puede contener letras.';

  if (!PATRON_EMAIL.test(c.email.trim())) e.email = 'Ingresa un correo válido.';

  const telefono = c.telefono.trim();
  if (telefono && !PATRON_TELEFONO.test(telefono))
    e.telefono = 'Usa el formato +56 9 1234 5678.';

  if (!c.motivo) e.motivo = 'Selecciona un motivo.';

  const mensaje = c.mensaje.trim();
  if (mensaje.length < MENSAJE_MIN)
    e.mensaje = `Cuéntanos un poco más (mínimo ${MENSAJE_MIN} caracteres).`;
  else if ((mensaje.match(PATRON_ENLACE) ?? []).length > MAX_ENLACES)
    e.mensaje = `El mensaje no puede tener más de ${MAX_ENLACES} enlaces.`;
  else if (PATRON_SPAM.test(mensaje))
    e.mensaje = 'El mensaje contiene contenido no permitido.';
  return e;
}

function ultimoEnvio(): number {
  try {
    return Number(localStorage.getItem(CLAVE_ULTIMO_ENVIO)) || 0;
  } catch {
    return 0;
  }
}

const claseInput = (error?: string) =>
  `w-full bg-white border rounded-lg px-4 text-black focus:ring-2 focus:ring-primary focus:border-primary transition-all ${
    error ? 'border-error' : 'border-outline-variant'
  }`;
const claseLabel =
  'block text-xs font-bold text-on-surface-variant uppercase tracking-wider';

export default function ContactForm({ email }: { email: string }) {
  const [campos, setCampos] = useState<Campos>(VACIO);
  const [errores, setErrores] = useState<Errores>({});
  const [estado, setEstado] = useState<Estado>('editando');
  const [trampa, setTrampa] = useState(false);
  const [mensajeError, setMensajeError] = useState('');
  const montadoEn = useRef(Date.now());

  const cambiar =
    (campo: keyof Campos) =>
    (
      ev: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setCampos((c) => ({ ...c, [campo]: ev.target.value }));
      if (errores[campo]) setErrores((e) => ({ ...e, [campo]: undefined }));
      if (estado === 'error') setEstado('editando');
    };

  const enviar = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (estado === 'enviando') return;

    const encontrados = validar(campos);
    setErrores(encontrados);
    if (Object.keys(encontrados).length > 0) {
      const primero = Object.keys(encontrados)[0];
      ev.currentTarget
        .querySelector<HTMLElement>(`[name="${primero}"]`)
        ?.focus();
      return;
    }

    // Filtros antibot. Nunca se finge el éxito: si un filtro se equivoca con una
    // persona, debe saber que su mensaje no salió. Lo escrito se conserva.
    if (trampa || Date.now() - montadoEn.current < TIEMPO_MINIMO_MS) {
      setMensajeError(
        'Tu mensaje no se envió. Espera unos segundos e intenta nuevamente.',
      );
      setEstado('error');
      return;
    }
    if (Date.now() - ultimoEnvio() < ESPERA_ENTRE_ENVIOS_MS) {
      setEstado('bloqueado');
      return;
    }

    const nombre = campos.nombre.trim();
    const correo = campos.email.trim();
    const telefono = campos.telefono.trim();
    const mensaje = campos.mensaje.trim();
    const asunto = `[Web] ${campos.motivo} - ${nombre}`;

    const registrarEnvio = () => {
      try {
        localStorage.setItem(CLAVE_ULTIMO_ENVIO, String(Date.now()));
      } catch {
        /* sin almacenamiento: se omite el límite de reenvío */
      }
    };

    if (!ACCESS_KEY) {
      const cuerpo = [
        `Nombre: ${nombre}`,
        `Correo: ${correo}`,
        telefono && `Teléfono: ${telefono}`,
        '',
        mensaje,
      ]
        .filter((linea) => linea !== '')
        .join('\n');
      registrarEnvio();
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
      setEstado('abierto');
      return;
    }

    const datos = new FormData();
    datos.append('access_key', ACCESS_KEY);
    datos.append('subject', asunto);
    datos.append('from_name', 'Sitio web CLINITAXI');
    datos.append('nombre', nombre);
    datos.append('email', correo);
    datos.append('replyto', correo);
    if (telefono) datos.append('telefono', telefono);
    datos.append('motivo', campos.motivo);
    datos.append('mensaje', mensaje);

    setEstado('enviando');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        body: datos,
        headers: { Accept: 'application/json' },
      });
      const json = (await res.json().catch(() => null)) as {
        success?: boolean;
      } | null;
      if (!res.ok || json?.success === false)
        throw new Error('envío rechazado');
      registrarEnvio();
      setEstado('enviado');
    } catch {
      setMensajeError(
        `No se pudo enviar el mensaje. Intenta nuevamente o escríbenos directamente a ${email}.`,
      );
      setEstado('error');
    }
  };

  const reiniciar = () => {
    setCampos(VACIO);
    setEstado('editando');
    montadoEn.current = Date.now();
  };

  if (estado === 'enviado' || estado === 'abierto' || estado === 'bloqueado') {
    const textos = {
      enviado: {
        icono: 'mark_email_read',
        titulo: '¡Gracias por escribirnos!',
        texto: 'Recibimos tu mensaje y te responderemos a la brevedad.',
      },
      abierto: {
        icono: 'mark_email_read',
        titulo: '¡Gracias por escribirnos!',
        texto: `Se abrió tu aplicación de correo con el mensaje listo. Si no se abrió, escríbenos directamente a ${email}.`,
      },
      bloqueado: {
        icono: 'hourglass_top',
        titulo: 'Espera un momento',
        texto:
          'Ya enviaste un mensaje hace poco. Intenta nuevamente en un minuto.',
      },
    }[estado];
    return (
      <div className="space-y-4 text-center py-10" role="status">
        <span
          className="material-symbols-outlined text-5xl text-accent"
          aria-hidden="true"
        >
          {textos.icono}
        </span>
        <h3 className="text-2xl font-bold text-black">{textos.titulo}</h3>
        <p className="text-on-surface-variant">{textos.texto}</p>
        <button
          type="button"
          onClick={
            estado === 'bloqueado' ? () => setEstado('editando') : reiniciar
          }
          className="font-bold text-accent hover:underline"
        >
          {estado === 'bloqueado'
            ? 'Volver al formulario'
            : 'Enviar otro mensaje'}
        </button>
      </div>
    );
  }

  const error = (campo: keyof Campos) =>
    errores[campo] && (
      <p id={`error-${campo}`} className="text-sm text-error">
        {errores[campo]}
      </p>
    );
  const aria = (campo: keyof Campos) => ({
    'aria-invalid': Boolean(errores[campo]),
    'aria-describedby': errores[campo] ? `error-${campo}` : undefined,
  });

  return (
    <form className="space-y-6" onSubmit={(ev) => void enviar(ev)} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="contacto-nombre" className={claseLabel}>
            Nombre *
          </label>
          <input
            id="contacto-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            maxLength={LIMITES.nombre}
            placeholder="Nombre completo"
            value={campos.nombre}
            onChange={cambiar('nombre')}
            className={`${claseInput(errores.nombre)} h-12`}
            {...aria('nombre')}
          />
          {error('nombre')}
        </div>
        <div className="space-y-2">
          <label htmlFor="contacto-email" className={claseLabel}>
            Email *
          </label>
          <input
            id="contacto-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITES.email}
            placeholder="correo@ejemplo.com"
            value={campos.email}
            onChange={cambiar('email')}
            className={`${claseInput(errores.email)} h-12`}
            {...aria('email')}
          />
          {error('email')}
        </div>
        <div className="space-y-2 md:col-span-2">
          <label htmlFor="contacto-telefono" className={claseLabel}>
            Teléfono
          </label>
          <input
            id="contacto-telefono"
            name="telefono"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={LIMITES.telefono}
            placeholder="+56 9 1234 5678"
            value={campos.telefono}
            onChange={cambiar('telefono')}
            className={`${claseInput(errores.telefono)} h-12`}
            {...aria('telefono')}
          />
          {error('telefono')}
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="contacto-motivo" className={claseLabel}>
          Motivo *
        </label>
        <select
          id="contacto-motivo"
          name="motivo"
          value={campos.motivo}
          onChange={cambiar('motivo')}
          className={`${claseInput(errores.motivo)} h-12`}
          {...aria('motivo')}
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {MOTIVOS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        {error('motivo')}
      </div>

      <div className="space-y-2">
        <label htmlFor="contacto-mensaje" className={claseLabel}>
          Mensaje *
        </label>
        <textarea
          id="contacto-mensaje"
          name="mensaje"
          rows={5}
          maxLength={LIMITES.mensaje}
          placeholder="¿En qué podemos ayudarte?"
          value={campos.mensaje}
          onChange={cambiar('mensaje')}
          className={`${claseInput(errores.mensaje)} py-3`}
          {...aria('mensaje')}
        ></textarea>
        <div className="flex justify-between gap-4">
          {error('mensaje') ?? <span />}
          <span className="text-xs text-on-surface-variant shrink-0">
            {campos.mensaje.length}/{LIMITES.mensaje}
          </span>
        </div>
      </div>

      {/* Campo trampa: una persona no lo ve ni llega a él con el teclado; un bot que
          rellena todo, sí. Web3Forms reconoce botcheck como trampa. Su nombre no es
          uno que el autocompletado del navegador rellene. */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        aria-hidden="true"
        autoComplete="off"
        checked={trampa}
        onChange={(ev) => setTrampa(ev.target.checked)}
        className="sr-only"
      />

      {estado === 'error' && (
        <p role="alert" className="text-sm text-error text-center">
          {mensajeError}
        </p>
      )}

      <button
        type="submit"
        disabled={estado === 'enviando'}
        className="w-full disabled:opacity-60 disabled:cursor-wait bg-primary text-on-primary py-4 rounded-lg font-bold hover:bg-primary-container hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] active:translate-y-0 transition-all duration-200"
      >
        {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
      </button>
      <p className="text-xs text-on-surface-variant text-center">
        * Campos obligatorios
      </p>
    </form>
  );
}

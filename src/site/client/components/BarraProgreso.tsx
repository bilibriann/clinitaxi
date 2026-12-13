import { useEffect, useRef } from 'react';

/**
 * Barra fina al pie del header que muestra cuánto de la página se ha recorrido.
 * Lee el scroll de la ventana, que Lenis también mueve, y escribe un scaleX en
 * un solo cuadro por evento. Con movimiento reducido no se muestra.
 */
export default function BarraProgreso() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const barra = ref.current;
    if (!barra) return;

    let cuadro = 0;
    const actualizar = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const recorrido =
          document.documentElement.scrollHeight - window.innerHeight;
        const avance =
          recorrido > 0 ? Math.min(1, window.scrollY / recorrido) : 0;
        barra.style.transform = `scaleX(${avance})`;
      });
    };

    actualizar();
    window.addEventListener('scroll', actualizar, { passive: true });
    window.addEventListener('resize', actualizar);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener('scroll', actualizar);
      window.removeEventListener('resize', actualizar);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      // En style y no con scale-x-0: en Tailwind 4 esa clase usa la propiedad
      // `scale`, que se multiplicaría con este transform.
      style={{ transform: 'scaleX(0)' }}
      className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-accent motion-reduce:hidden"
    />
  );
}

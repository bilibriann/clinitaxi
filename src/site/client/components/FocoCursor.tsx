import { useEffect } from 'react';

/**
 * Guarda la posición del mouse en --mx / --my dentro del elemento [data-foco]
 * más cercano; la clase `foco-cursor` (index.css) dibuja con eso el brillo que
 * sigue al cursor. No renderiza nada: se monta una vez en App.
 */
export default function FocoCursor() {
  useEffect(() => {
    let cuadro = 0;
    const alMover = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const objetivo = (e.target as Element | null)?.closest<HTMLElement>(
        '[data-foco]',
      );
      if (!objetivo) return;
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(() => {
        const caja = objetivo.getBoundingClientRect();
        objetivo.style.setProperty('--mx', `${e.clientX - caja.left}px`);
        objetivo.style.setProperty('--my', `${e.clientY - caja.top}px`);
      });
    };
    document.addEventListener('pointermove', alMover, { passive: true });
    return () => {
      cancelAnimationFrame(cuadro);
      document.removeEventListener('pointermove', alMover);
    };
  }, []);

  return null;
}

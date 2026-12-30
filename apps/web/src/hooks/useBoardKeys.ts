import { useEffect } from 'react';

/** Arrow-key navigation through plies. */
export function useBoardKeys(ply: number, max: number, setPly: (ply: number) => void): void {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(target.tagName)) return;
      if (e.key === 'ArrowLeft') setPly(Math.max(0, ply - 1));
      else if (e.key === 'ArrowRight') setPly(Math.min(max, ply + 1));
      else if (e.key === 'Home') setPly(0);
      else if (e.key === 'End') setPly(max);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ply, max, setPly]);
}

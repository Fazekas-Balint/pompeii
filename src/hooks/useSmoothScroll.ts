import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __lenis?: Lenis;
    __pompeiiProgress?: number;
  }
}

export function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.4
    });
    window.__lenis = lenis;
    window.__pompeiiProgress = 0;

    const onScroll = () => {
      ScrollTrigger.update();
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      window.__pompeiiProgress = max > 0 ? window.scrollY / max : 0;
    };
    lenis.on('scroll', onScroll);

    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      delete window.__lenis;
      delete window.__pompeiiProgress;
    };
  }, []);
}

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

declare global {
  interface Window {
    __magsLenis?: Lenis | null;
  }
}

export default function MotionController() {
  useEffect(() => {
    let cleanupCurrent: (() => void) | null = null;

    const initMotion = () => {
      cleanupCurrent?.();

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const header = document.querySelector<HTMLElement>('.site-header');
      const onScroll = () => {
        if (!header) return;
        header.classList.toggle('is-scrolled', window.scrollY > 28);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });

      if (prefersReduced) {
        cleanupCurrent = () => window.removeEventListener('scroll', onScroll);
        return;
      }

      const lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.35,
      });
      window.__magsLenis = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // GSAP ScrollTrigger choreography with immediateRender: false so sections are NEVER hidden
      const ctx = gsap.context(() => {
        const revealEls = gsap.utils.toArray<HTMLElement>('[data-reveal]');
        revealEls.forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            immediateRender: false,
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          });
        });

        const parallaxEls = gsap.utils.toArray<HTMLElement>('[data-parallax]');
        parallaxEls.forEach((el) => {
          const speed = Number(el.dataset.parallax || 16);
          gsap.fromTo(
            el,
            { yPercent: -speed * 0.4 },
            {
              yPercent: speed * 0.4,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      });

      const onModalState = (e: Event) => {
        const detail = (e as CustomEvent<{ open: boolean }>).detail;
        if (detail?.open) {
          lenis.stop();
        } else {
          lenis.start();
        }
      };
      window.addEventListener('mags:modal-state', onModalState);

      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      cleanupCurrent = () => {
        window.clearTimeout(refreshTimer);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('mags:modal-state', onModalState);
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
        window.__magsLenis = null;
      };
    };

    initMotion();
    document.addEventListener('astro:page-load', initMotion);

    return () => {
      document.removeEventListener('astro:page-load', initMotion);
      cleanupCurrent?.();
    };
  }, []);

  return null;
}

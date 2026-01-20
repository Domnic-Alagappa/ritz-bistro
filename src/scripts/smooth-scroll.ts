import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export function initSmoothScroll(): Lenis | null {
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  // Don't initialize on touch devices for better performance
  if ('ontouchstart' in window && window.innerWidth < 1024) {
    return null;
  }

  // Initialize Lenis
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  });

  // Integrate with GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenis?.raf(time * 1000);
  });

  gsap.ticker.lagSmoothing(0);

  // Handle anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (target) {
        lenis?.scrollTo(target as HTMLElement, {
          offset: -100, // Account for fixed header
          duration: 1.2,
        });
      }
    });
  });

  // Stop/start scroll based on modal state
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
        const target = mutation.target as HTMLElement;
        if (target.classList.contains('is-open')) {
          lenis?.stop();
        } else {
          lenis?.start();
        }
      }
    });
  });

  // Observe modals for open/close state
  document.querySelectorAll('.modal').forEach((modal) => {
    observer.observe(modal, { attributes: true });
  });

  return lenis;
}

export function scrollTo(target: string | HTMLElement | number, options?: {
  offset?: number;
  duration?: number;
  immediate?: boolean;
}): void {
  if (lenis) {
    lenis.scrollTo(target, options);
  } else {
    // Fallback for when Lenis isn't available
    if (typeof target === 'string') {
      const element = document.querySelector(target);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: 'smooth' });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    }
  }
}

export function stopScroll(): void {
  lenis?.stop();
}

export function startScroll(): void {
  lenis?.start();
}

export function getLenis(): Lenis | null {
  return lenis;
}

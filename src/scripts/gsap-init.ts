import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export function initGSAPAnimations(): void {
  // Check for reduced motion preference
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Remove all animation classes and show content immediately
    document.querySelectorAll('.fade-in-section, .stagger-text, .parallax-image').forEach((el) => {
      (el as HTMLElement).style.opacity = '1';
      (el as HTMLElement).style.transform = 'none';
    });
    return;
  }

  // Fade in sections on scroll
  initFadeInSections();

  // Stagger text animations
  initStaggerText();

  // Parallax images
  initParallaxImages();

  // Gold line reveals
  initGoldLineReveal();

  // Hero animations (immediate)
  initHeroAnimations();

  // Menu card tilt effect
  initMenuCardTilt();
}

function initFadeInSections(): void {
  gsap.utils.toArray<HTMLElement>('.fade-in-section').forEach((section) => {
    gsap.fromTo(
      section,
      {
        opacity: 0,
        y: 50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

function initStaggerText(): void {
  gsap.utils.toArray<HTMLElement>('.stagger-text').forEach((element) => {
    // Split text into words if not already done
    const text = element.textContent || '';
    const words = text.split(' ').filter(Boolean);

    if (words.length > 0 && !element.querySelector('.word')) {
      element.innerHTML = words
        .map((word) => `<span class="word inline-block">${word}</span>`)
        .join(' ');
    }

    const wordElements = element.querySelectorAll('.word');

    gsap.fromTo(
      wordElements,
      {
        opacity: 0,
        y: 20,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

function initParallaxImages(): void {
  gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((image) => {
    const speed = parseFloat(image.dataset.speed || '0.5');

    gsap.fromTo(
      image,
      {
        y: -100 * speed,
      },
      {
        y: 100 * speed,
        ease: 'none',
        scrollTrigger: {
          trigger: image.parentElement || image,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}

function initGoldLineReveal(): void {
  gsap.utils.toArray<HTMLElement>('.gold-line-animate').forEach((line) => {
    gsap.fromTo(
      line,
      {
        scaleX: 0,
      },
      {
        scaleX: 1,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: line,
          start: 'top 90%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

function initHeroAnimations(): void {
  const heroContent = document.querySelector('.hero-content');
  if (!heroContent) return;

  const timeline = gsap.timeline({ delay: 2.2 }); // After loading screen

  // Hero title
  timeline.fromTo(
    '.hero-title',
    { opacity: 0, y: 50 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
  );

  // Hero subtitle
  timeline.fromTo(
    '.hero-subtitle',
    { opacity: 0, y: 30 },
    { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
    '-=0.4'
  );

  // Hero CTA
  timeline.fromTo(
    '.hero-cta',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
    '-=0.3'
  );

  // Scroll indicator
  timeline.fromTo(
    '.scroll-indicator',
    { opacity: 0 },
    { opacity: 1, duration: 0.5 },
    '-=0.2'
  );
}

function initMenuCardTilt(): void {
  const cards = document.querySelectorAll<HTMLElement>('.menu-card-3d');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = (y - centerY) / centerY * -10;
      const rotateY = (x - centerX) / centerX * 10;

      gsap.to(card, {
        rotateX,
        rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.5,
        ease: 'power2.out',
      });
    });
  });
}

// Section reveal for scroll-triggered animations
export function createSectionReveal(selector: string, options: gsap.TweenVars = {}): void {
  const elements = gsap.utils.toArray<HTMLElement>(selector);

  elements.forEach((element) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 60,
        ...options,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: element,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

// Stagger reveal for multiple children
export function createStaggerReveal(
  containerSelector: string,
  childSelector: string,
  staggerAmount: number = 0.1
): void {
  const containers = gsap.utils.toArray<HTMLElement>(containerSelector);

  containers.forEach((container) => {
    const children = container.querySelectorAll(childSelector);

    gsap.fromTo(
      children,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: staggerAmount,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  });
}

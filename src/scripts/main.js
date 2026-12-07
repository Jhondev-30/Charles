import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initBookDiorama } from './book-diorama.js';
import { initMorphIcons } from './morph-ui.js';

gsap.registerPlugin(ScrollTrigger);
initMorphIcons();
initBookDiorama();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function runCharlesIntro() {
  const intro = document.getElementById('charles-intro');
  if (!intro) return;

  const backdrop = document.getElementById('intro-backdrop');
  const portrait = document.getElementById('intro-portrait');
  const portraitImg = document.getElementById('intro-portrait-img');
  const wordFirst = document.getElementById('intro-word-first');
  const wordLast = document.getElementById('intro-word-last');
  const heroMedia = document.querySelector('#hero .hero__cinema-media');
  const heroCopy = document.querySelector('#hero .hero__cinema-copy');
  const navBrand = document.querySelector('#site-header .brand-lockup__name');
  const siteHeader = document.getElementById('site-header');

  let cleaned = false;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    intro.style.display = 'none';
    intro.style.pointerEvents = 'none';
    intro.classList.add('is-done');
    if (heroMedia) heroMedia.style.opacity = '';
    if (heroCopy) {
      heroCopy.style.opacity = '';
      heroCopy.style.transform = '';
    }
    if (navBrand) navBrand.style.opacity = '';
    if (siteHeader) siteHeader.style.opacity = '';
    document.documentElement.classList.add('intro-done');
  };

  // Skip immediately for reduced motion or if user loaded scrolled down the page
  if (prefersReducedMotion || window.scrollY > 40) {
    cleanup();
    return;
  }

  // Hard failsafe: never allow intro to stay stuck under any circumstance
  const safetyTimer = window.setTimeout(cleanup, 3100);

  try {
    if (!portrait || !portraitImg || !wordFirst || !wordLast || !heroMedia || !navBrand) {
      cleanup();
      window.clearTimeout(safetyTimer);
      return;
    }

    // Prepare underlying real targets so there is zero double-image flicker
    heroMedia.style.opacity = '0';
    navBrand.style.opacity = '0';
    if (heroCopy) {
      heroCopy.style.opacity = '0';
      heroCopy.style.transform = 'translateY(18px)';
    }

    const isMobile = window.innerWidth < 810;
    const startClip = isMobile ? 'inset(22% 16% round 10px)' : 'inset(20% 33% round 10px)';

    gsap.set(portrait, { clipPath: startClip });
    gsap.set(portraitImg, { scale: 1.2 });

    // Trigger letter reveal upward via CSS class
    requestAnimationFrame(() => {
      intro.classList.add('is-revealing');
    });

    const tl = gsap.timeline({
      onComplete: () => {
        window.clearTimeout(safetyTimer);
        cleanup();
      }
    });

    // Phase 1: subtle portrait breathe while letters rise
    tl.to(portraitImg, { scale: 1.13, duration: 0.9, ease: 'power2.out' }, 0.05);

    // Phase 2: FLIP glide portrait -> Hero slot, "Charles" & "Gragg" -> Navbar brand lockup
    tl.add(() => {
      const targetMediaRect = heroMedia.getBoundingClientRect();
      const targetBrandRect = navBrand.getBoundingClientRect();
      const firstRect = wordFirst.getBoundingClientRect();
      const lastRect = wordLast.getBoundingClientRect();

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Compute exact clip-path inset for portrait to match heroMedia rectangle
      const topPct = Math.max(0, (targetMediaRect.top / vh) * 100);
      const rightPct = Math.max(0, ((vw - targetMediaRect.right) / vw) * 100);
      const bottomPct = Math.max(0, ((vh - targetMediaRect.bottom) / vh) * 100);
      const leftPct = Math.max(0, (targetMediaRect.left / vw) * 100);

      // Compute exact scale & translation for "Charles" and "Gragg" into navbar brandLockup
      const brandHeight = Math.max(targetBrandRect.height, 16);
      const firstScale = Math.min(0.45, Math.max(0.14, brandHeight / Math.max(firstRect.height, 24)));
      const lastScale = Math.min(0.45, Math.max(0.14, brandHeight / Math.max(lastRect.height, 24)));

      const targetFirstCenterX = targetBrandRect.left + targetBrandRect.width * 0.34;
      const targetLastCenterX = targetBrandRect.left + targetBrandRect.width * 0.78;
      const targetCenterY = targetBrandRect.top + targetBrandRect.height * 0.5;

      const firstDx = targetFirstCenterX - (firstRect.left + firstRect.width * 0.5);
      const firstDy = targetCenterY - (firstRect.top + firstRect.height * 0.5);
      const lastDx = targetLastCenterX - (lastRect.left + lastRect.width * 0.5);
      const lastDy = targetCenterY - (lastRect.top + lastRect.height * 0.5);

      const moveTl = gsap.timeline();

      moveTl
        .to(
          portrait,
          {
            clipPath: `inset(${topPct.toFixed(2)}% ${rightPct.toFixed(2)}% ${bottomPct.toFixed(2)}% ${leftPct.toFixed(2)}% round 0px)`,
            duration: 0.92,
            ease: 'power4.inOut'
          },
          0
        )
        .to(
          portraitImg,
          {
            scale: 1,
            x: (targetMediaRect.left + targetMediaRect.width / 2) - vw / 2,
            y: (targetMediaRect.top + targetMediaRect.height / 2) - vh / 2,
            width: targetMediaRect.width,
            height: targetMediaRect.height,
            duration: 0.92,
            ease: 'power4.inOut'
          },
          0
        )
        .to(
          wordFirst,
          {
            x: firstDx,
            y: firstDy,
            scale: firstScale,
            duration: 0.88,
            ease: 'power4.inOut'
          },
          0.02
        )
        .to(
          wordLast,
          {
            x: lastDx,
            y: lastDy,
            scale: lastScale,
            duration: 0.88,
            ease: 'power4.inOut'
          },
          0.02
        )
        .to(
          backdrop,
          {
            opacity: 0,
            duration: 0.65,
            ease: 'power2.inOut'
          },
          0.32
        )
        .to(
          heroCopy,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out'
          },
          0.48
        )
        .to(
          [wordFirst, wordLast],
          {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out'
          },
          0.74
        )
        .to(
          navBrand,
          {
            opacity: 1,
            duration: 0.22,
            ease: 'power1.out'
          },
          0.72
        )
        .to(
          heroMedia,
          {
            opacity: 1,
            duration: 0.2,
            ease: 'power1.out'
          },
          0.76
        )
        .to(
          portrait,
          {
            opacity: 0,
            duration: 0.22,
            ease: 'power1.out'
          },
          0.78
        );
    }, 0.96);

    // Reserve timeline length for Phase 2 completion
    tl.to({}, { duration: 1.05 });
  } catch (err) {
    console.warn('Intro transition fallback:', err);
    window.clearTimeout(safetyTimer);
    cleanup();
  }
}

runCharlesIntro();

if (prefersReducedMotion) {
  const bruxFill = document.getElementById('brux-scroll-fill');
  const bruxOutline = document.getElementById('brux-scroll-outline');
  if (bruxFill) bruxFill.style.opacity = '1';
  if (bruxOutline) bruxOutline.style.opacity = '0';
} else {
  // 2. Sticky / Scrubbed Background Parallax & 3D Section HUD Entrance
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 2a. Hero background radial + flanking split headline depth parallax
    const heroSection = document.getElementById('hero');
    const heroRadial = document.querySelector('#hero .hero__radial');
    const heroSplit = document.querySelector('#hero .hero__split-type');

    if (heroSection && heroRadial) {
      gsap.to(heroRadial, {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    if (heroSection && heroSplit) {
      gsap.to(heroSplit, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: heroSection,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // 2b. 3D Book Diorama: sticky background parallax + Taste Skill text/card entrance
    const dioramaSection = document.getElementById('book-diorama');
    const dioramaGlow = document.querySelector('#book-diorama .book-diorama__glow');
    const dioramaLeft = document.querySelector('#book-diorama .book-diorama__left');
    const dioramaRight = document.querySelector('#book-diorama .book-diorama__right');

    if (dioramaSection && dioramaGlow) {
      gsap.fromTo(
        dioramaGlow,
        { yPercent: -14, scale: 1.04 },
        {
          yPercent: 14,
          scale: 1.2,
          ease: 'none',
          scrollTrigger: {
            trigger: dioramaSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    if (dioramaSection && dioramaLeft && dioramaRight) {
      gsap.fromTo(
        [dioramaLeft, dioramaRight],
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: dioramaSection,
            start: 'top 68%',
            once: true
          }
        }
      );

      // Smoothly shrink & fade the HUD only right as the 3D portal contracts at the very bottom
      const dioramaHud = document.querySelector('#book-diorama .book-diorama__hud');
      if (dioramaHud) {
        gsap.to(dioramaHud, {
          scale: 0.92,
          opacity: 0,
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: dioramaSection,
            start: 'bottom 80%',
            end: 'bottom 20%',
            scrub: 0.45
          }
        });
      }
    }

    // 2b-bis. Scroll-Driven BRUX Logo Interlude (Expanding Dusk Portal + Sticky Draw -> Fill -> Caption)
    const bruxSection = document.getElementById('brux-interlude');
    const bruxPortal = document.getElementById('brux-portal');
    const bruxAmbient = document.querySelector('#brux-interlude .brux-interlude__ambient');
    const bruxOutline = document.getElementById('brux-scroll-outline');
    const bruxFill = document.getElementById('brux-scroll-fill');
    const bruxCaption = document.getElementById('brux-scroll-caption');
    const bruxPaths = gsap.utils.toArray('#brux-scroll-outline .brux-scroll-path');

    if (bruxSection && bruxPortal) {
      gsap.fromTo(
        bruxPortal,
        { clipPath: 'inset(7% 6% 0% 6% round 32px)', y: 36 },
        {
          clipPath: 'inset(0% 0% 0% 0% round 0px)',
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: bruxSection,
            start: 'top 95%',
            end: 'top 15%',
            scrub: 0.45
          }
        }
      );
    }

    if (bruxSection && bruxAmbient) {
      gsap.fromTo(
        bruxAmbient,
        { yPercent: -12, scale: 1.04 },
        {
          yPercent: 12,
          scale: 1.18,
          ease: 'none',
          scrollTrigger: {
            trigger: bruxSection,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }

    if (bruxSection && bruxPaths.length) {
      bruxPaths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });
      if (bruxFill) gsap.set(bruxFill, { opacity: 0 });
      if (bruxCaption) gsap.set(bruxCaption, { opacity: 0, y: 18 });

      const bruxTl = gsap.timeline({
        scrollTrigger: {
          trigger: bruxSection,
          start: 'top 65%',
          end: 'bottom bottom',
          scrub: 0.45
        }
      });

      // Fast, snappy scroll-driven Draw (0 -> 0.46)
      bruxPaths.forEach((p) => {
        const delay = Number(p.getAttribute('data-delay') || 0);
        bruxTl.to(p, { strokeDashoffset: 0, duration: 0.34, ease: 'power1.inOut' }, delay * 0.55);
      });

      // Crossfade Outline -> Solid Fill (0.48 -> 0.68)
      if (bruxOutline) {
        bruxTl.to(bruxOutline, { opacity: 0, duration: 0.2, ease: 'power1.inOut' }, 0.48);
      }
      if (bruxFill) {
        bruxTl.to(bruxFill, { opacity: 1, duration: 0.2, ease: 'power1.inOut' }, 0.48);
      }

      // Reveal "More Keynotes with Brux" caption (0.66 -> 0.88)
      if (bruxCaption) {
        bruxTl.to(bruxCaption, { opacity: 1, y: 0, duration: 0.22, ease: 'power3.out' }, 0.66);
      }
    }

    // 2c. Scrubbed Animated Website Growth Tree (animates live as you scroll through!)
    const domTree = document.getElementById('dom-tree');
    if (domTree) {
      const lines = domTree.querySelectorAll('.tree-line');
      lines.forEach((line) => {
        const len = line.getTotalLength();
        gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      });

      const rootNode = domTree.querySelector('[data-tree-node="0"]');
      const branchNodes = domTree.querySelectorAll('[data-tree-node="1"], [data-tree-node="2"], [data-tree-node="3"]');
      const outcomeNodes = domTree.querySelectorAll('[data-tree-node="4"], [data-tree-node="5"], [data-tree-node="6"]');
      const topLines = domTree.querySelectorAll('.tree-line:not(.tree-line--leaf)');
      const leafLines = domTree.querySelectorAll('.tree-line--leaf');

      const allNodes = [rootNode, ...branchNodes, ...outcomeNodes].filter(Boolean);
      if (window.innerWidth < 860) {
        allNodes.forEach((node) => {
          gsap.fromTo(
            node,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: node, start: 'top 90%', once: true }
            }
          );
        });
      } else {
        gsap.set(allNodes, { opacity: 0, y: 26, scale: 0.97 });

        const treeTl = gsap.timeline({
          scrollTrigger: {
            trigger: domTree,
            start: 'top 86%',
            end: 'bottom 72%',
            scrub: 0.55
          }
        });

        treeTl
          .to(rootNode, { opacity: 1, y: 0, scale: 1, duration: 0.16, ease: 'power2.out' }, 0)
          .to(topLines, { strokeDashoffset: 0, duration: 0.22, stagger: 0.03, ease: 'none' }, 0.14)
          .to(branchNodes, { opacity: 1, y: 0, scale: 1, duration: 0.2, stagger: 0.04, ease: 'power2.out' }, 0.32)
          .to(leafLines, { strokeDashoffset: 0, duration: 0.18, stagger: 0.03, ease: 'none' }, 0.54)
          .to(outcomeNodes, { opacity: 1, y: 0, scale: 1, duration: 0.22, stagger: 0.05, ease: 'power2.out' }, 0.7);
      }
    }

    // 2d. Radial Taste-Skill Closing Moment (Centered Short Phrase 1 -> Radial Color Flood -> Phrase 2 + CTA)
    const closingSection = document.getElementById('closing');
    const iris = document.getElementById('closing-iris');
    const ring = document.getElementById('closing-ring');
    const beat1 = document.getElementById('closing-beat-1');
    const beat2 = document.getElementById('closing-beat-2');

    if (closingSection && iris && beat1 && beat2) {
      gsap.set(beat1, { opacity: 1, y: 0, scale: 1 });
      gsap.set(beat2, { opacity: 0, y: 28, scale: 0.96, pointerEvents: 'none' });
      gsap.set(iris, { clipPath: 'circle(0% at 50% 50%)' });
      if (ring) gsap.set(ring, { scale: 0, opacity: 0 });

      const closingTl = gsap.timeline({
        scrollTrigger: {
          trigger: closingSection,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.65
        }
      });

      closingTl.to(
        beat1,
        {
          opacity: 0,
          y: -36,
          scale: 0.96,
          duration: 0.28,
          ease: 'power2.in'
        },
        0.16
      );

      closingTl.to(
        iris,
        {
          clipPath: 'circle(145% at 50% 50%)',
          duration: 0.48,
          ease: 'power2.inOut'
        },
        0.26
      );

      if (ring) {
        closingTl
          .to(ring, { opacity: 0.85, duration: 0.08, ease: 'none' }, 0.26)
          .to(ring, { scale: 1.05, opacity: 0, duration: 0.48, ease: 'power2.inOut' }, 0.26);
      }

      closingTl.to(
        beat2,
        {
          opacity: 1,
          y: 0,
          scale: 1,
          pointerEvents: 'auto',
          duration: 0.3,
          ease: 'power3.out'
        },
        0.56
      );
    }
  });
}

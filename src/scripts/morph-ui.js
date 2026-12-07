import { createMorph } from 'morphicons/dom';

// Standard Lucide 24x24 IconNode definitions (avoids bundling all 2,200 lucide icons client-side)
const ICONS = {
  'arrow-right': [
    ['path', { d: 'M5 12h14' }],
    ['path', { d: 'm12 5 7 7-7 7' }]
  ],
  'arrow-up-right': [
    ['path', { d: 'M7 7h10v10' }],
    ['path', { d: 'M7 17 17 7' }]
  ],
  calendar: [
    ['path', { d: 'M8 2v4' }],
    ['path', { d: 'M16 2v4' }],
    ['rect', { width: '18', height: '18', x: '3', y: '4', rx: '2' }],
    ['path', { d: 'M3 10h18' }]
  ],
  menu: [
    ['path', { d: 'M4 5h16' }],
    ['path', { d: 'M4 12h16' }],
    ['path', { d: 'M4 19h16' }]
  ],
  x: [
    ['path', { d: 'M18 6 6 18' }],
    ['path', { d: 'm6 6 12 12' }]
  ]
};

export function initMorphIcons() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reducedMode = prefersReducedMotion ? 'always' : 'user';

  // 1. Mobile Hamburger Menu (completely independent of morphicons so it ALWAYS works)
  const menuBtn = document.getElementById('menu-toggle');
  const menuIconSlot = document.getElementById('menu-morph-slot');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    let menuMorph = null;
    if (menuIconSlot) {
      try {
        const temp = document.createElement('span');
        const m = createMorph(temp, {
          icon: ICONS.menu,
          size: 20,
          strokeWidth: 2,
          color: 'currentColor',
          spring: 'snappy',
          reducedMotion: reducedMode
        });
        if (temp.querySelector('svg')) {
          menuIconSlot.innerHTML = '';
          while (temp.firstChild) menuIconSlot.appendChild(temp.firstChild);
          menuMorph = m;
        }
      } catch (err) {
        console.warn('Menu morph skipped, keeping static SVG:', err);
      }
    }

    const syncMenu = (isOpen) => {
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.hidden = !isOpen;
      mobileMenu.classList.toggle('is-open', isOpen);
      if (menuMorph) {
        try {
          menuMorph.morphTo(isOpen ? ICONS.x : ICONS.menu);
        } catch {}
      }
    };

    menuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const currentlyOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      syncMenu(!currentlyOpen);
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => syncMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        syncMenu(false);
      }
    });
  }

  // 2. Button Icon Morphs (isolated per slot)
  document.querySelectorAll('[data-morph-from][data-morph-to]').forEach((slot) => {
    try {
      const fromKey = slot.getAttribute('data-morph-from');
      const toKey = slot.getAttribute('data-morph-to');
      const fromIcon = fromKey ? ICONS[fromKey] : null;
      const toIcon = toKey ? ICONS[toKey] : null;
      if (!fromIcon || !toIcon) return;

      const temp = document.createElement('span');
      const morph = createMorph(temp, {
        icon: fromIcon,
        size: 16,
        strokeWidth: 2,
        color: 'currentColor',
        spring: 'snappy',
        reducedMotion: reducedMode
      });

      if (temp.querySelector('svg')) {
        slot.innerHTML = '';
        while (temp.firstChild) slot.appendChild(temp.firstChild);
        const trigger = slot.closest('a, button') || slot;
        trigger.addEventListener('pointerenter', () => morph.morphTo(toIcon));
        trigger.addEventListener('pointerleave', () => morph.morphTo(fromIcon));
        trigger.addEventListener('focus', () => morph.morphTo(toIcon));
        trigger.addEventListener('blur', () => morph.morphTo(fromIcon));
      }
    } catch (err) {
      console.warn('Morph slot skipped:', err);
    }
  });
}

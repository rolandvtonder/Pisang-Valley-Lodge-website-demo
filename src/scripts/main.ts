import {onFrame, reducedMotion, scrollToHash, startScroll, stopScroll} from './scroll';

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/* ------------------------------------------------------------------ */
/* Hero pull-back: as you scroll past a hero, its stage blurs, dims and */
/* shrinks back, which reads as the camera pulling away.               */
/* ------------------------------------------------------------------ */
function initPullbacks() {
  document.querySelectorAll<HTMLElement>('[data-pullback]').forEach((root) => {
    const stage = root.querySelector<HTMLElement>('[data-stage]');
    if (!stage || reducedMotion()) return;
    onFrame(() => {
      const r = root.getBoundingClientRect();
      const h = window.innerHeight;
      if (r.bottom < -h) return;
      const p = clamp(-r.top / h);
      stage.style.transform = `translate3d(0, ${(p * h * 0.5).toFixed(1)}px, 0) scale(${(1 - p * 0.08).toFixed(4)})`;
      stage.style.filter = p > 0.01 ? `blur(${(p * 18).toFixed(1)}px) brightness(${(1 - p * 0.5).toFixed(3)})` : 'none';
    });
  });
}

/* ------------------------------------------------------------------ */
/* Hero slideshow: slow crossfade. Stays on the first photo under      */
/* reduced motion and while the tab is hidden.                         */
/* ------------------------------------------------------------------ */
function initSlideshow() {
  document.querySelectorAll<HTMLElement>('[data-slideshow]').forEach((root) => {
    const slides = [...root.querySelectorAll<HTMLElement>('.hero-slide')];
    if (slides.length < 2 || reducedMotion()) return;
    let i = 0;
    window.setInterval(() => {
      if (document.hidden) return;
      slides[i].classList.remove('is-on');
      i = (i + 1) % slides.length;
      slides[i].classList.add('is-on');
    }, 6500);
  });
}

/* ------------------------------------------------------------------ */
/* Three panels, one picture: panels slide in from the right one after */
/* another the first time the section is a quarter on screen.          */
/* ------------------------------------------------------------------ */
function initPanels() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-shown');
        io.unobserve(e.target);
      }),
    {threshold: 0.25},
  );
  document.querySelectorAll('[data-panels]').forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* Scroll reveals                                                       */
/* ------------------------------------------------------------------ */
function initReveals() {
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }),
    {rootMargin: '0px 0px -10% 0px'},
  );
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* Menu: three slabs wipe in (ink, sage, paper). Hovered items ripple  */
/* like heat haze over the valley via an SVG displacement filter.      */
/* ------------------------------------------------------------------ */
function initMenu() {
  const menu = document.getElementById('site-menu');
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-menu-toggle]');
  if (!menu) return;
  const turb = menu.querySelector('feTurbulence');
  const disp = menu.querySelector('feDisplacementMap');
  const links = [...menu.querySelectorAll<HTMLAnchorElement>('[data-menu-link]')];
  let open = false;
  let lastFocus: HTMLElement | null = null;

  const set = (next: boolean) => {
    open = next;
    document.documentElement.classList.toggle('menu-open', open);
    menu.toggleAttribute('inert', !open);
    menu.setAttribute('aria-hidden', String(!open));
    buttons.forEach((b) => {
      b.setAttribute('aria-expanded', String(open));
      const label = b.querySelector('[data-menu-label]');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    });
    stopScroll(open);
    if (open) {
      lastFocus = document.activeElement as HTMLElement;
      window.setTimeout(() => links[0]?.focus({preventScroll: true}), 350);
    } else {
      lastFocus?.focus({preventScroll: true});
    }
  };

  buttons.forEach((b) => b.addEventListener('click', () => set(!open)));
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => set(false)));
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) set(false);
  });

  // Ripple only runs while an item is hovered or focused.
  let raf = 0;
  const startRipple = (a: HTMLAnchorElement) => {
    links.forEach((l) => {
      l.style.filter = l === a ? 'url(#ripple)' : 'none';
      l.classList.toggle('opacity-35', l !== a);
    });
    if (reducedMotion()) return;
    cancelAnimationFrame(raf);
    let t = 0;
    let amp = 0;
    const loop = () => {
      t += 0.016;
      amp = Math.min(1, amp + 0.08);
      turb?.setAttribute('baseFrequency', `${(0.012 + Math.sin(t * 2.1) * 0.004).toFixed(4)} ${(0.06 + Math.cos(t * 1.7) * 0.02).toFixed(4)}`);
      turb?.setAttribute('seed', String(Math.floor(t * 12) % 50));
      disp?.setAttribute('scale', (amp * 9).toFixed(2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
  };
  const stopRipple = () => {
    cancelAnimationFrame(raf);
    disp?.setAttribute('scale', '0');
    links.forEach((l) => {
      l.style.filter = 'none';
      l.classList.remove('opacity-35');
    });
  };
  links.forEach((a) => {
    a.addEventListener('mouseenter', () => startRipple(a));
    a.addEventListener('focus', () => startRipple(a));
    a.addEventListener('blur', stopRipple);
  });
  menu.querySelector('ul')?.addEventListener('mouseleave', stopRipple);
}

/* ------------------------------------------------------------------ */
/* Booking forms: build the NightsBridge link from the chosen dates.   */
/* ------------------------------------------------------------------ */
const iso = (d: Date) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};

function initBooking() {
  document.querySelectorAll<HTMLFormElement>('form[data-booking]').forEach((form) => {
    const engine = form.dataset.engine!;
    const inEl = form.querySelector<HTMLInputElement>('input[name="checkin"]')!;
    const outEl = form.querySelector<HTMLInputElement>('input[name="checkout"]')!;
    const err = form.querySelector<HTMLElement>('[data-booking-error]');
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    const plus2 = new Date(today.getTime() + 3 * 86400000);
    inEl.min = iso(today);
    outEl.min = iso(tomorrow);
    if (!inEl.value) inEl.value = iso(tomorrow);
    if (!outEl.value) outEl.value = iso(plus2);

    inEl.addEventListener('change', () => {
      if (!inEl.value) return;
      const next = new Date(inEl.value + 'T12:00:00');
      next.setDate(next.getDate() + 1);
      outEl.min = iso(next);
      if (!outEl.value || outEl.value <= inEl.value) {
        const two = new Date(inEl.value + 'T12:00:00');
        two.setDate(two.getDate() + 2);
        outEl.value = iso(two);
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (err) err.textContent = '';
      if (!inEl.value || !outEl.value || outEl.value <= inEl.value) {
        if (err) err.textContent = 'Please choose a check-out date after your check-in date.';
        outEl.setAttribute('aria-invalid', 'true');
        outEl.focus();
        return;
      }
      outEl.removeAttribute('aria-invalid');
      const url = `${engine}?startdate=${inEl.value}&enddate=${outEl.value}`;
      window.open(url, '_blank', 'noopener');
    });
  });
}

/* Booking dialog opened from the fixed "Check availability" button */
function initBookingDialog() {
  const dialog = document.getElementById('booking-dialog') as HTMLDialogElement | null;
  if (!dialog) return;
  document.querySelectorAll('[data-open-booking]').forEach((b) =>
    b.addEventListener('click', (e) => {
      e.preventDefault();
      dialog.showModal();
      stopScroll(true);
    }),
  );
  dialog.addEventListener('close', () => stopScroll(false));
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.querySelector('[data-close-dialog]')?.addEventListener('click', () => dialog.close());
}

/* ------------------------------------------------------------------ */
/* Lightbox for the gallery                                             */
/* ------------------------------------------------------------------ */
function initLightbox() {
  const box = document.getElementById('lightbox') as HTMLDialogElement | null;
  const items = [...document.querySelectorAll<HTMLAnchorElement>('[data-lightbox]')];
  if (!box || !items.length) return;
  const img = box.querySelector('img')!;
  const cap = box.querySelector('figcaption')!;
  const count = box.querySelector('[data-lightbox-count]')!;
  let i = 0;
  const show = (n: number) => {
    i = (n + items.length) % items.length;
    const a = items[i];
    img.src = a.href;
    img.alt = a.dataset.alt ?? '';
    cap.textContent = a.dataset.alt ?? '';
    count.textContent = `${i + 1} / ${items.length}`;
  };
  items.forEach((a, n) =>
    a.addEventListener('click', (e) => {
      e.preventDefault();
      show(n);
      box.showModal();
      stopScroll(true);
    }),
  );
  box.addEventListener('close', () => {
    stopScroll(false);
    items[i]?.focus({preventScroll: true});
  });
  box.querySelector('[data-prev]')?.addEventListener('click', () => show(i - 1));
  box.querySelector('[data-next]')?.addEventListener('click', () => show(i + 1));
  box.querySelector('[data-close-dialog]')?.addEventListener('click', () => box.close());
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}

/* ------------------------------------------------------------------ */
/* Wordmark sized by measurement so it spans its parent exactly.       */
/* ------------------------------------------------------------------ */
function initFitText() {
  document.querySelectorAll<HTMLElement>('[data-fit]').forEach((el) => {
    const parent = el.parentElement!;
    const fit = () => {
      el.style.fontSize = '100px';
      const s = getComputedStyle(parent);
      const available = parent.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight);
      if (el.offsetWidth > 0) el.style.fontSize = `${(100 * available) / el.offsetWidth}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    new ResizeObserver(fit).observe(parent);
  });
}

/* Which tone sits under the fixed controls (top and bottom)? */
function initToneWatch() {
  const light = [...document.querySelectorAll<HTMLElement>('[data-tone="light"]')];
  const root = document.documentElement;
  const over = (y: number) =>
    light.some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= y && r.bottom >= y;
    });
  onFrame(() => {
    root.classList.toggle('on-light', over(44));
    root.classList.toggle('on-light-bottom', over(window.innerHeight - 44));
  });
}

/* In-page anchor links glide with Lenis */
function initAnchors() {
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]:not([href="#"])').forEach((a) =>
    a.addEventListener('click', (e) => {
      const hash = a.getAttribute('href')!;
      if (!document.querySelector(hash)) return;
      e.preventDefault();
      scrollToHash(hash);
    }),
  );
}

startScroll();
initPullbacks();
initSlideshow();
initPanels();
initReveals();
initMenu();
initBooking();
initBookingDialog();
initLightbox();
initFitText();
initAnchors();
initToneWatch();

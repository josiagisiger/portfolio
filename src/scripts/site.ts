// Small interactions and motion, shared by every page.
// Everything here is an enhancement: the pages work and read fine without it.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(selector));
const sprite = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}assets/icons.svg`;

/** Age from the date of birth, so the number stays right without a rebuild. */
function updateAge() {
  for (const el of $$('[data-born]')) {
    const born = new Date(el.dataset.born!);
    const now = new Date();
    let age = now.getFullYear() - born.getFullYear();
    if (now.getMonth() < born.getMonth() || (now.getMonth() === born.getMonth() && now.getDate() < born.getDate())) age--;
    el.textContent = String(age);
  }
}

/** Keep the current section when switching language. */
function keepSectionOnLanguageSwitch() {
  for (const link of $$<HTMLAnchorElement>('.lang a')) {
    link.addEventListener('click', () => (link.hash = location.hash));
  }
}

/** Header shadow, back-to-top button and the menu highlight follow the scroll position. */
function scrollEffects() {
  const head = document.querySelector('.site-head');
  const toTop = document.createElement('button');
  toTop.type = 'button';
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', document.documentElement.lang === 'de' ? 'Nach oben' : 'Back to top');
  toTop.innerHTML = `<svg class="icon" aria-hidden="true"><use href="${sprite}#arrow-up"></use></svg>`;
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  document.body.append(toTop);

  const navLinks = $$<HTMLAnchorElement>('.site-head nav a[href^="#"]');
  const setActive = (active: HTMLAnchorElement | null) => {
    for (const link of navLinks) {
      link.classList.toggle('active', link === active);
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  const onScroll = () => {
    const y = window.scrollY;
    head?.classList.toggle('scrolled', y > 8);
    toTop.classList.toggle('show', y > 900);
    if (y < 200) setActive(null);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (!navLinks.length) return;
  const linkFor = new Map<Element, HTMLAnchorElement>();
  for (const link of navLinks) {
    const section = document.getElementById(link.hash.slice(1));
    if (section) linkFor.set(section, link);
  }
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && setActive(linkFor.get(e.target) ?? null)),
    { rootMargin: '-40% 0px -55% 0px' },
  );
  linkFor.forEach((_, section) => spy.observe(section));
}

/**
 * Content slides in as it scrolls into view. Only elements that start below the
 * fold are hidden, so nothing flashes and nothing stays hidden if this fails.
 */
function revealOnScroll() {
  if (reduceMotion) return;
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('in');
        observer.unobserve(el);
        el.addEventListener('transitionend', function done(ev: TransitionEvent) {
          if (ev.target !== el || ev.propertyName !== 'opacity') return;
          el.classList.remove('reveal', 'in');
          el.style.removeProperty('--d');
          el.removeEventListener('transitionend', done);
        });
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );

  const targets = $$(
    '.block > h2, .split > header, .group-head, .rows > li, .project-list > li, .certs details, ' +
      '.skills > div, .outside > div, .prose, .filters, .page-body .split, .hobbies > li, .next',
  );
  for (const el of targets) {
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    const index = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
    el.style.setProperty('--d', `${Math.min(index, 5) * 70}ms`);
    el.classList.add('reveal');
    observer.observe(el);
  }
}

/** Smooth open and close for the folding sections. */
const running = new WeakMap<HTMLDetailsElement, Animation>();

function setOpen(details: HTMLDetailsElement, open: boolean) {
  const body = details.querySelector('summary')?.nextElementSibling as HTMLElement | null;
  if (reduceMotion || !body?.animate) {
    details.open = open;
    return;
  }
  const from = details.open ? body.getBoundingClientRect().height : 0;
  running.get(details)?.cancel();
  if (open) {
    details.classList.remove('closing');
    details.open = true;
  } else {
    details.classList.add('closing');
  }
  const to = open ? body.scrollHeight : 0;
  body.style.overflow = 'hidden';
  const animation = body.animate(
    [
      { height: `${from}px`, opacity: open ? 0 : 1 },
      { height: `${to}px`, opacity: open ? 1 : 0 },
    ],
    { duration: open ? 320 : 240, easing: 'cubic-bezier(.2, .7, .2, 1)' },
  );
  running.set(details, animation);
  animation.onfinish = () => {
    running.delete(details);
    body.style.overflow = '';
    if (!open) {
      details.open = false;
      details.classList.remove('closing');
    }
  };
}

const isOpen = (d: HTMLDetailsElement) => d.open && !d.classList.contains('closing');

function animatedFolds() {
  for (const details of $$<HTMLDetailsElement>('.certs details, details.peek')) {
    details.querySelector('summary')?.addEventListener('click', (e) => {
      e.preventDefault();
      setOpen(details, !isOpen(details));
    });
  }

  const toggleAll = document.querySelector<HTMLButtonElement>('[data-toggle-all]');
  if (!toggleAll) return;
  const certs = $$<HTMLDetailsElement>('.certs details');
  const label = (allOpen: boolean) => (toggleAll.textContent = (allOpen ? toggleAll.dataset.close : toggleAll.dataset.open) ?? '');
  toggleAll.hidden = false;
  toggleAll.addEventListener('click', () => {
    const open = !certs.every(isOpen);
    certs.forEach((d) => setOpen(d, open));
    label(open);
  });
  certs.forEach((d) => d.addEventListener('toggle', () => label(certs.every(isOpen))));
}

/** Filter the timeline by kind: work, school, free time or military. */
function timelineFilter() {
  const bar = document.querySelector<HTMLElement>('.filters');
  if (!bar) return;
  const rows = $$<HTMLLIElement>('.timeline > li');
  for (const row of rows) row.dataset.kind = row.querySelector('.tag')?.className.match(/tag-(\w+)/)?.[1] ?? '';

  const tidyLists = () => {
    for (const list of $$('.timeline')) {
      const shown = $$<HTMLLIElement>(':scope > li', list).filter((li) => !li.hidden);
      for (const li of $$(':scope > li', list)) li.classList.toggle('first', li === shown[0]);
      list.hidden = shown.length === 0;
      const heading = list.previousElementSibling as HTMLElement | null;
      if (heading?.classList.contains('tl-label')) heading.hidden = shown.length === 0;
    }
  };

  bar.hidden = false;
  bar.addEventListener('click', (e) => {
    const button = (e.target as Element).closest<HTMLButtonElement>('button[data-filter]');
    if (!button) return;
    const filter = button.dataset.filter;
    for (const b of $$('button', bar)) b.setAttribute('aria-pressed', String(b === button));
    for (const row of rows) {
      const show = filter === 'all' || row.dataset.kind === filter;
      if (show && row.hidden) {
        row.hidden = false;
        if (!reduceMotion) {
          row.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], {
            duration: 300,
            easing: 'ease-out',
          });
        }
      } else if (!show) {
        row.hidden = true;
      }
    }
    tidyLists();
  });
  tidyLists();
}

updateAge();
keepSectionOnLanguageSwitch();
scrollEffects();
revealOnScroll();
animatedFolds();
timelineFilter();

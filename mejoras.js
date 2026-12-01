/*
 * Festivalfy · mejoras de experiencia
 * Todo se aplica sobre el DOM que genera festivalfy.js; no cambia datos ni lógica.
 *
 *  - Latido del corazón al añadir un artista.
 *  - Radio del festival compacta y debajo de los días.
 *  - Fallback con inicial cuando falla la foto de un artista (filas y ficha).
 *  - Horarios y solapes en "Mi cartel". Se activan solos cuando el catálogo
 *    incluya horarios. Formato (en festival-catalog.js, dentro de la entrada
 *    del festival):
 *      schedule: { 'Nombre del artista': {start:'20:30', end:'21:45', stage:'Escenario X'} }
 *    Las horas de madrugada (00:00–05:59) cuentan como del día siguiente.
 */
'use strict';
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);

  /* ---------- Latido del corazón ---------- */
  const HEARTS = '.artist-favorite, .artist-detail-favorite';
  let lastHeart = null, lastClick = 0;
  document.addEventListener('click', event => {
    lastHeart = event.target.closest?.(HEARTS) || null;
    lastClick = performance.now();
  }, true);
  new MutationObserver(records => {
    for (const record of records) {
      const el = record.target;
      if (el !== lastHeart || performance.now() - lastClick > 800) continue;
      const wasActive = (record.oldValue || '').split(/\s+/).includes('active');
      if (!el.classList.contains('active') || wasActive) continue;
      el.classList.remove('ff-pulse');
      void el.offsetWidth;
      el.classList.add('ff-pulse');
      el.addEventListener('animationend', () => el.classList.remove('ff-pulse'), { once: true });
    }
  }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });

  /* ---------- Radio del festival: debajo de los días ---------- */
  function placeRadio() {
    const card = document.getElementById('festivalRadioCard');
    const content = document.getElementById('festivalTabContent');
    if (card && content && content.nextElementSibling !== card) content.after(card);
  }
  const festivalScreen = document.getElementById('festivalScreen');
  if (festivalScreen) new MutationObserver(placeRadio).observe(festivalScreen, { childList: true, subtree: true });
  placeRadio();

  /* ---------- Fallback de imágenes ---------- */
  const initialsOf = name => String(name).trim().split(/\s+/).slice(0, 2).map(part => part[0] || '').join('').toLocaleUpperCase('es');
  document.addEventListener('error', event => {
    const img = event.target;
    if (img?.tagName !== 'IMG') return;
    const avatar = img.closest('.artist-avatar');
    if (!avatar) return;
    const holder = avatar.closest('[data-artist], [data-saved-open], [data-compare-open]');
    const name = holder?.dataset.artist || holder?.dataset.savedOpen || holder?.dataset.compareOpen || '';
    avatar.textContent = initialsOf(name) || '♪';
  }, true);

  const hero = document.getElementById('artistDetailHero');
  const heroName = document.getElementById('artistDetailName');
  let heroProbeGeneration = 0;
  function updateHero() {
    if (!hero) return;
    let initial = $('.ff-hero-initial', hero);
    if (!initial) {
      initial = document.createElement('span');
      initial.className = 'ff-hero-initial';
      initial.setAttribute('aria-hidden', 'true');
      hero.appendChild(initial);
    }
    const name = (heroName?.textContent || '').trim();
    initial.textContent = name ? Array.from(name)[0].toLocaleUpperCase('es') : '';
    const generation = ++heroProbeGeneration;
    const url = /url\(["']?(.*?)["']?\)/.exec(hero.style.backgroundImage || '')?.[1];
    hero.classList.toggle('ff-no-photo', !url);
    if (url) {
      const probe = new Image();
      probe.onload = () => { if (generation === heroProbeGeneration) hero.classList.remove('ff-no-photo'); };
      probe.onerror = () => { if (generation === heroProbeGeneration) hero.classList.add('ff-no-photo'); };
      probe.src = url.replace(/%22/g, '"');
    }
  }
  if (hero) {
    let pending = 0;
    const schedule = () => { clearTimeout(pending); pending = setTimeout(updateHero, 0); };
    new MutationObserver(schedule).observe(hero, { attributes: true, attributeFilter: ['style'] });
    if (heroName) new MutationObserver(schedule).observe(heroName, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Horarios y solapes en Mi cartel ---------- */
  const minutes = text => {
    const match = /^(\d{1,2}):(\d{2})$/.exec(String(text || '').trim());
    if (!match) return null;
    let value = Number(match[1]) * 60 + Number(match[2]);
    if (value < 6 * 60) value += 24 * 60;
    return value;
  };
  const esc = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function decorateSaved() {
    const plan = typeof FESTIVAL !== 'undefined' ? FESTIVAL.schedule : null;
    const root = document.getElementById('savedArtistGroups');
    if (!plan || !root) return;
    root.querySelectorAll('.saved-day-group:not([data-ff-sched])').forEach(group => {
      group.dataset.ffSched = '1';
      const list = $('.saved-artist-list', group);
      if (!list) return;
      const rows = [...list.querySelectorAll('.saved-artist-card')].map((row, index) => {
        const name = $('[data-saved-open]', row)?.dataset.savedOpen;
        const slot = plan[name] || {};
        return { row, name, index, slot, start: minutes(slot.start), end: minutes(slot.end) };
      });
      rows.sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity) || a.index - b.index);
      rows.forEach(item => list.appendChild(item.row));

      let clashes = 0, previous = null;
      rows.forEach(item => {
        const copy = $('.artist-copy', item.row);
        const label = [item.slot.start && (item.slot.end ? `${item.slot.start}–${item.slot.end}` : item.slot.start), item.slot.stage].filter(Boolean).join(' · ');
        if (copy && label) copy.insertAdjacentHTML('beforeend', `<small class="ff-slot">${esc(label)}</small>`);
        if (item.start == null) return;
        const end = item.end ?? item.start + 60;
        if (previous && item.start < previous.end) {
          clashes += 1;
          [previous, item].forEach(entry => entry.row.classList.add('ff-clash'));
          copy?.insertAdjacentHTML('beforeend', `<small class="ff-clash-note">Se solapa con ${esc(previous.name)}</small>`);
        }
        if (!previous || end > previous.end) previous = { name: item.name, row: item.row, end };
      });
      if (clashes) {
        $('.saved-day-heading', group)?.insertAdjacentHTML('afterend',
          `<p class="ff-clash-banner" role="status">${clashes === 1 ? 'Hay 1 solape' : `Hay ${clashes} solapes`} este día. Decide a cuál ir.</p>`);
      }
    });
  }
  /* La pantalla Mi cartel la crea festivalfy.js al arrancar: se vigila el documento y la función es idempotente. */
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; decorateSaved(); });
  }).observe(document.body, { childList: true, subtree: true });
  decorateSaved();
})();

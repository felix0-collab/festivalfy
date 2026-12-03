/* Selector "Elegir diseño" de la home. Solo cambia data-ff-theme en <html>. */
'use strict';
(() => {
  const DESIGNS = [
    { id: 'original', name: 'Original', note: 'El diseño actual de Festivalfy.', colors: ['#24122f', '#bd55ff', '#e23bbc'] },
    { id: 'lima', name: 'Lima', note: 'Negro cálido con acento lima y coral.', colors: ['#0D0C0A', '#D4F15A', '#FF7A59'] },
    { id: 'azafran', name: 'Azafrán', note: 'Verde petróleo profundo con azafrán.', colors: ['#08181A', '#F2B233', '#FF6B4A'] },
    { id: 'ciruela', name: 'Ciruela', note: 'Ciruela oscura con naranja suave y rosa.', colors: ['#160D13', '#FFB26B', '#FF5F7A'] },
    { id: 'constructivista', name: 'Constructivista', note: 'Rojo, negro y papel. Esquinas rectas y tipografía condensada.', colors: ['#141210', '#D9583F', '#EFE8D8'] }
  ];
  const read = () => window.FestivalfyAppearance.read().design;
  const write = id => window.FestivalfyAppearance.update({design:id});
  const find = id => DESIGNS.find(d => d.id === id) || DESIGNS[0];
  const meta = document.querySelector('meta[name="theme-color"]');
  const baseColor = meta?.getAttribute('content');

  function apply(id) {
    const root = document.documentElement;
    if (id === 'original') root.removeAttribute('data-ff-theme');
    else root.setAttribute('data-ff-theme', id);
    if (meta) meta.setAttribute('content', id === 'original' ? baseColor : find(id).colors[0]);
    const button = document.getElementById('designPickerButton');
    if (button) {
      button.querySelector('#designPickerCurrent').textContent = find(id).name;
      button.querySelectorAll('.design-picker-swatches i').forEach((dot, i) => { dot.style.background = find(id).colors[i]; });
    }
  }

  function buildDialog() {
    const dialog = document.createElement('dialog');
    dialog.className = 'design-dialog';
    dialog.setAttribute('aria-label', 'Elegir diseño');
    dialog.innerHTML = `<form method="dialog" class="dialog-card">
      <div class="dialog-header">
        <div><small>Aspecto de la app</small><h2>Elegir diseño</h2></div>
        <button class="dialog-close" value="cancel" aria-label="Cerrar">×</button>
      </div>
      <p>El diseño se prueba en este dispositivo. Prepara una solicitud para publicarlo para todos.</p>
      <div class="design-options" role="radiogroup" aria-label="Diseños disponibles">
        ${DESIGNS.map(d => `<button type="button" class="design-option" role="radio" data-design="${d.id}" aria-checked="false">
          <span class="design-option-swatch design-swatch-${d.id}"><i></i><i></i></span>
          <span class="design-option-copy"><strong>${d.name}</strong><small>${d.note}</small></span>
          <span class="design-option-check" aria-hidden="true">✓</span>
        </button>`).join('')}
      </div>
    </form>`;
    document.body.appendChild(dialog);
    dialog.addEventListener('click', event => {
      const option = event.target.closest('.design-option');
      if (option) {
        const id = find(option.dataset.design).id;
        if (write(id)) { apply(id); mark(dialog, id); }
      } else if (event.target === dialog) dialog.close();
    });
    return dialog;
  }
  function mark(dialog, id) {
    dialog.querySelectorAll('.design-option').forEach(o => o.setAttribute('aria-checked', String(o.dataset.design === id)));
  }

  function init() {
    apply(find(read()).id);
    const button = document.getElementById('designPickerButton');
    if (!button) return;
    window.addEventListener('festivalfy:appearance-changed',()=>apply(read()));
    let dialog;
    button.addEventListener('click', () => {
      dialog = dialog || buildDialog();
      mark(dialog, read());
      dialog.showModal();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

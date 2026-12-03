/* Public defaults and administrator preview settings for this device. */
'use strict';
(() => {
  const key='festivalfy_admin_appearance_v1';
  const designs=['original','lima','azafran','ciruela','constructivista'];
  const defaults=Object.freeze({design:'constructivista',lineupEnabled:false});
  function read() {
    try {
      const saved=JSON.parse(localStorage.getItem(key) || '{}');
      return {design:designs.includes(saved.design)?saved.design:defaults.design,
        lineupEnabled:typeof saved.lineupEnabled==='boolean'?saved.lineupEnabled:defaults.lineupEnabled};
    } catch { return {...defaults}; }
  }
  function apply(settings) {
    const root=document.documentElement;
    if (settings.design==='original') root.removeAttribute('data-ff-theme');
    else root.setAttribute('data-ff-theme',settings.design);
    root.setAttribute('data-lineup-enabled',String(settings.lineupEnabled));
  }
  function update(patch) {
    if (!window.FestivalfyAccess?.isAdmin) return false;
    const current=read();
    const next={design:designs.includes(patch.design)?patch.design:current.design,
      lineupEnabled:typeof patch.lineupEnabled==='boolean'?patch.lineupEnabled:current.lineupEnabled};
    try {localStorage.setItem(key,JSON.stringify(next));} catch {return false;}
    apply(next);window.dispatchEvent(new CustomEvent('festivalfy:appearance-changed',{detail:next}));return true;
  }
  window.FestivalfyAppearance=Object.freeze({read,update,defaults});
  apply(read());
})();

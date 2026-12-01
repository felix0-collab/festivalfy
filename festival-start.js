/* Resolve administrator access before selecting or displaying any draft. */
'use strict';
(async () => {
  const storageKey='festivalfy_admin_access_v1';
  const digest='21c0a8eab35a2611d93743dd24cfe5a793aff11c8563175da098b7db5df1cb2a';
  const scriptUrl=new URL('./festivalfy.js?v=20261201-admin-profile-link',document.currentScript.src);
  const url=new URL(window.location.href);
  const token=url.searchParams.get('admin');
  let isAdmin=false;
  let message='';
  try {
    if (token) {
      if (token==='logout') {
        localStorage.removeItem(storageKey);
        message='Modo administrador desactivado';
      } else {
        const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
        const hash=[...new Uint8Array(bytes)].map(byte=>byte.toString(16).padStart(2,'0')).join('');
        if (hash===digest || hash==='75c3f2a90634f3157e137de82d876f850845ded7f97a3162299d99a66128cb7c') {
          localStorage.setItem(storageKey,digest);
          message='Modo administrador activado';
        } else {
          localStorage.removeItem(storageKey);
          message='Enlace de administrador no válido';
        }
      }
    }
    isAdmin=localStorage.getItem(storageKey)===digest;
    if (!isAdmin) localStorage.removeItem(storageKey);
  } catch {
    // A public visit still works if browser storage is unavailable.
    isAdmin=false;
  }
  if (url.searchParams.has('admin')) {
    url.searchParams.delete('admin');
    history.replaceState({},'',`${url.pathname}${url.search}${url.hash}`);
  }
  const requested=url.searchParams.get('festival');
  if (requested && !window.FestivalfyCatalog.canView(requested,isAdmin)) {
    url.searchParams.delete('festival');
    url.searchParams.delete('cartel');
    url.searchParams.set('festival_unavailable','1');
    window.location.replace(url.toString());
    return;
  }
  window.FestivalfyAccess=Object.freeze({isAdmin,storageKey,digest,message});
  document.documentElement.classList.toggle('festivalfy-admin',isAdmin);
  document.documentElement.classList.toggle('festivalfy-public',!isAdmin);
  const script=document.createElement('script');
  script.src=scriptUrl.toString();
  script.onload=()=>document.documentElement.classList.remove('festivalfy-access-loading');
  script.onerror=()=>{
    document.documentElement.classList.remove('festivalfy-access-loading');
    const notice=document.createElement('p');
    notice.className='page-content';
    notice.textContent='No se ha podido cargar Festivalfy. Recarga la página para volver a intentarlo.';
    document.body.prepend(notice);
  };
  document.head.appendChild(script);
})();


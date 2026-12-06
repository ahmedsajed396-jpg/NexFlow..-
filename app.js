(() => {
  'use strict';
  let deferredPrompt = null;
  const buttons = [...document.querySelectorAll('[data-install]')];
  const dialog = document.querySelector('#install-dialog');
  const help = document.querySelector('#install-help');
  const toast = document.querySelector('#toast');
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  function updateInstalled() {
    if (!standalone()) return;
    buttons.forEach(b => { b.textContent = 'App installed ✓'; b.disabled = true; });
  }
  function notify(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => { toast.hidden = true; }, 3500);
  }
  function showInstructions() {
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const android = /Android/i.test(navigator.userAgent);
    help.textContent = ios ? 'In Safari, tap Share (or open the browser menu), choose Add to Home Screen, then tap Add. If offered, enable Open as Web App.' : android ? 'Open NexFlow in Chrome. Tap the three-dot menu, then Install app or Add to Home screen. If the option is missing, reload the page after it has finished loading.' : 'Open NexFlow in Chrome or Edge over HTTPS. Use the install icon in the address bar or find Install app in the browser menu. If your browser does not support installation, continue using NexFlow as a website.';
    if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
    else { window.alert(help.textContent); }
  }
  window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); deferredPrompt = event; });
  buttons.forEach(button => button.addEventListener('click', async () => {
    if (standalone()) return;
    if (!deferredPrompt) { showInstructions(); return; }
    const prompt = deferredPrompt;
    deferredPrompt = null;
    try { await prompt.prompt(); const choice = await prompt.userChoice; if (choice.outcome === 'accepted') notify('Installation accepted.'); }
    catch (error) { showInstructions(); }
  }));
  window.addEventListener('appinstalled', () => { deferredPrompt = null; buttons.forEach(b => { b.textContent = 'App installed ✓'; b.disabled = true; }); notify('NexFlow installed.'); });
  const close = () => { if (dialog.open) dialog.close(); };
  document.querySelector('#close-dialog').addEventListener('click', close);
  document.querySelector('#dismiss-dialog').addEventListener('click', close);
  dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close(); } });
  document.querySelector('#year').textContent = new Date().getFullYear();
  updateInstalled();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(error => console.warn('Offline setup unavailable:', error)));
  }
})();

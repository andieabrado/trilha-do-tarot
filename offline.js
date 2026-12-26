// Só na versão offline: guarda o app no aparelho
window.OFFLINE = true;
{
  const avisa = t => { const e = document.getElementById('pronto'); e.textContent = t; e.hidden = false; setTimeout(() => { e.hidden = true; }, 6000); };
  if ('serviceWorker' in navigator) {
    const nova = !navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { if (nova) avisa('Tudo guardado: já funciona sem internet.'); }).catch(() => avisa('Não consegui guardar o app. Verifique a internet e abra de novo.'));
  }
  navigator.storage?.persist?.().catch(() => {});
}

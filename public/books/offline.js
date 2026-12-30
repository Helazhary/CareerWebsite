if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('message', e => { if (e.data === 'offline-ready') { document.documentElement.dataset.offline = '1'; const t = document.querySelector('#title .tag'); if (t) t.textContent = 'Saved on this device: works offline · ' + t.textContent; } });
  navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(r => r.active.postMessage('voice')).catch(() => { });
}

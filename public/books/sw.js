/* Keeps the whole game on the phone. VERSION and FILES are filled in by tools/web.py. */
const VERSION = 'f0d55c7827e2', CACHE = 'books-' + VERSION, CORE = ["./", "content1.js", "content2.js", "engine.js", "fonts/ibm-plex-mono-latin-500-normal.woff2", "fonts/ibm-plex-sans-latin-400-normal.woff2", "fonts/ibm-plex-sans-latin-500-normal.woff2", "fonts/ibm-plex-sans-latin-600-normal.woff2", "fonts/ibm-plex-sans-latin-700-normal.woff2", "fonts/source-serif-4-latin-600-normal.woff2", "fonts/source-serif-4-latin-700-normal.woff2", "gate.js", "glossary.js", "gsap.min.js", "icon-180.png", "icon-512.png", "icon.svg", "ledger.js", "manifest.webmanifest", "mini.js", "offline.js", "real.js", "scene.js", "style.css", "voice/index.js"], VOICE = ["voice/L1-0.mp3", "voice/L1-1.mp3", "voice/L1-10.mp3", "voice/L1-11.mp3", "voice/L1-12.mp3", "voice/L1-13.mp3", "voice/L1-14.mp3", "voice/L1-15.mp3", "voice/L1-16.mp3", "voice/L1-17.mp3", "voice/L1-2.mp3", "voice/L1-3.mp3", "voice/L1-4.mp3", "voice/L1-5.mp3", "voice/L1-6.mp3", "voice/L1-7.mp3", "voice/L1-8.mp3", "voice/L1-9.mp3", "voice/L2-0.mp3", "voice/L2-1.mp3", "voice/L2-10.mp3", "voice/L2-11.mp3", "voice/L2-12.mp3", "voice/L2-13.mp3", "voice/L2-14.mp3", "voice/L2-15.mp3", "voice/L2-2.mp3", "voice/L2-3.mp3", "voice/L2-4.mp3", "voice/L2-5.mp3", "voice/L2-6.mp3", "voice/L2-7.mp3", "voice/L2-8.mp3", "voice/L2-9.mp3", "voice/L3-0.mp3", "voice/L3-1.mp3", "voice/L3-10.mp3", "voice/L3-11.mp3", "voice/L3-2.mp3", "voice/L3-3.mp3", "voice/L3-4.mp3", "voice/L3-5.mp3", "voice/L3-6.mp3", "voice/L3-7.mp3", "voice/L3-8.mp3", "voice/L3-9.mp3", "voice/L4-0.mp3", "voice/L4-1.mp3", "voice/L4-10.mp3", "voice/L4-11.mp3", "voice/L4-12.mp3", "voice/L4-13.mp3", "voice/L4-14.mp3", "voice/L4-2.mp3", "voice/L4-3.mp3", "voice/L4-4.mp3", "voice/L4-5.mp3", "voice/L4-6.mp3", "voice/L4-7.mp3", "voice/L4-8.mp3", "voice/L4-9.mp3", "voice/L5-0.mp3", "voice/L5-1.mp3", "voice/L5-10.mp3", "voice/L5-11.mp3", "voice/L5-12.mp3", "voice/L5-13.mp3", "voice/L5-2.mp3", "voice/L5-3.mp3", "voice/L5-4.mp3", "voice/L5-5.mp3", "voice/L5-6.mp3", "voice/L5-7.mp3", "voice/L5-8.mp3", "voice/L5-9.mp3", "voice/L6-0.mp3", "voice/L6-1.mp3", "voice/L6-10.mp3", "voice/L6-11.mp3", "voice/L6-12.mp3", "voice/L6-13.mp3", "voice/L6-14.mp3", "voice/L6-2.mp3", "voice/L6-3.mp3", "voice/L6-4.mp3", "voice/L6-5.mp3", "voice/L6-6.mp3", "voice/L6-7.mp3", "voice/L6-8.mp3", "voice/L6-9.mp3", "voice/L7-0.mp3", "voice/L7-1.mp3", "voice/L7-10.mp3", "voice/L7-11.mp3", "voice/L7-12.mp3", "voice/L7-2.mp3", "voice/L7-3.mp3", "voice/L7-4.mp3", "voice/L7-5.mp3", "voice/L7-6.mp3", "voice/L7-7.mp3", "voice/L7-8.mp3", "voice/L7-9.mp3", "voice/L8-0.mp3", "voice/L8-1.mp3", "voice/L8-10.mp3", "voice/L8-2.mp3", "voice/L8-3.mp3", "voice/L8-4.mp3", "voice/L8-5.mp3", "voice/L8-6.mp3", "voice/L8-7.mp3", "voice/L8-8.mp3", "voice/L8-9.mp3"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('books-') && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
/* the page asks for the voice clips once it is up, so the first visit isn't held back by them */
self.addEventListener('message', e => { if (e.data === 'voice') e.waitUntil(fill(e.source)); });
async function fill(client) {
  const c = await caches.open(CACHE); let left = [];
  for (const u of VOICE) if (!(await c.match(u))) left.push(u);
  while (left.length) { const some = left.splice(0, 6); await Promise.all(some.map(u => c.add(u))); }
  if (client) client.postMessage('offline-ready');
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = e.request.mode === 'navigate' ? './' : u.pathname;
    /* saved copy first, so the page and its scripts always match; a new version installs in the background and shows next time */
    const hit = await c.match(key);
    if (!hit) return fetch(e.request);
    /* Safari asks for audio in byte ranges and refuses a plain 200 */
    const range = /^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range') || '');
    if (!range) return hit;
    const b = await hit.arrayBuffer(), a = +range[1], z = range[2] ? Math.min(+range[2], b.byteLength - 1) : b.byteLength - 1;
    if (a > z) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.byteLength}` } });
    return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${b.byteLength}`, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
  })());
});

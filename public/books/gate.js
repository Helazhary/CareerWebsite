/* A light lock, not real security: this is a static site, so the check runs in the browser. Remembered after the first time. */
(() => {
  const K = 'sunny-books-gate', H = 'e33aaf52d546e1633eb40bf31a738dfd24e67d25ae44ada3d793464324b5bc97';
  let ok = false; try { ok = localStorage.getItem(K) === H; } catch (e) { }
  if (ok) return;
  document.documentElement.classList.add('locked');
  addEventListener('DOMContentLoaded', () => {
    const g = document.createElement('div'); g.id = 'gate';
    g.innerHTML = '<form><h1>Keep the Books</h1><label for="gp">Password</label><input id="gp" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false"><button class="btn gold">Open</button><p id="gm" role="status"></p></form>';
    document.body.append(g);
    g.querySelector('form').addEventListener('submit', async e => {
      e.preventDefault();
      const v = g.querySelector('#gp').value.trim().toLowerCase();
      const h = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)))].map(x => x.toString(16).padStart(2, '0')).join('');
      if (h !== H) { g.querySelector('#gm').textContent = 'That’s not it. Try again.'; return; }
      try { localStorage.setItem(K, H); } catch (e) { }
      document.documentElement.classList.remove('locked'); g.remove();
    });
  });
})();

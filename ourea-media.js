window.OM = (() => {
  const SITE = 'https://seoghajeong74-cloud.github.io/ourea/';
  const C = {INK:'#201e1d', BG:'#f3f2f2', RED:'#ec3013', PINK:'#f6b6c2', WINE:'#5a2a4a', MUTE:'#8a8584'};
  const KR = '"Pretendard", system-ui, sans-serif', EN = '"Anton", Impact, sans-serif';
  const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = s; });
  async function loadAll(map) {
    const keys = Object.keys(map);
    const imgs = await Promise.all(keys.map(k => load(map[k])));
    await Promise.all(['900 100px Pretendard', '700 40px Pretendard', '600 40px Pretendard', '100px Anton'].map(f => document.fonts.load(f).catch(() => null)));
    const o = {}; keys.forEach((k, i) => o[k] = imgs[i]); return o;
  }
  const ease = u => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);
  function make(x) {
    const W = x.canvas.width, H = x.canvas.height;
    const cover = (img, X = 0, Y = 0, w = W, h = H, px = .5, py = .5, z = 1) => {
      x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip();
      if (!img) { x.fillStyle = '#444'; x.fillRect(X, Y, w, h); }
      else { const s = Math.max(w / img.width, h / img.height) * z, iw = img.width * s, ih = img.height * s; x.drawImage(img, X + (w - iw) * px, Y + (h - ih) * py, iw, ih); }
      x.restore();
    };
    const txt = (s, X, Y, font, color, align = 'left', ls = 0) => {
      x.font = font; x.fillStyle = color; x.textAlign = align; x.textBaseline = 'alphabetic';
      if ('letterSpacing' in x) x.letterSpacing = ls + 'px';
      x.fillText(s, X, Y);
      if ('letterSpacing' in x) x.letterSpacing = '0px';
    };
    const width = (s, font, ls = 0) => { x.font = font; if ('letterSpacing' in x) x.letterSpacing = ls + 'px'; const w = x.measureText(s).width; if ('letterSpacing' in x) x.letterSpacing = '0px'; return w; };
    const rect = (X, Y, w, h, c) => { x.fillStyle = c; x.fillRect(X, Y, w, h); };
    const grad = (y0, y1, a0, a1, rgb = '20,18,19') => { const g = x.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(${rgb},${a0})`); g.addColorStop(1, `rgba(${rgb},${a1})`); x.fillStyle = g; x.fillRect(0, Math.min(y0, y1), W, Math.abs(y1 - y0)); };
    const qr = (X, Y, S, url = SITE) => {
      x.fillStyle = '#fff'; x.fillRect(X, Y, S, S);
      if (!window.qrcode) return;
      const q = qrcode(0, 'M'); q.addData(url); q.make();
      const n = q.getModuleCount(), cs = Math.floor(S / (n + 8)), ox = X + Math.floor((S - n * cs) / 2), oy = Y + Math.floor((S - n * cs) / 2);
      x.fillStyle = '#000';
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q.isDark(r, k)) x.fillRect(ox + k * cs, oy + r * cs, cs, cs);
    };
    const snow = (t, a = .8, n = 60) => {
      x.save(); x.fillStyle = '#fff';
      for (let i = 0; i < n; i++) {
        const sx = (i * 397) % W, sp = 60 + (i * 53) % 90, r = 3 + (i * 7) % 6;
        const sy = ((i * 211) % H + t * sp) % H, dx = Math.sin(t * 1.3 + i) * 14;
        x.globalAlpha = a * (.4 + (i % 5) / 8); x.beginPath(); x.arc(sx + dx, sy, r, 0, Math.PI * 2); x.fill();
      }
      x.restore();
    };
    return {W, H, cover, txt, width, rect, grad, qr, snow};
  }
  return {SITE, C, KR, EN, loadAll, ease, make};
})();

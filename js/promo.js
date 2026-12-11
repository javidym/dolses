/* Anuncio del Renogorro · mercadillo de Navidad del CEIP Los Dolses.
 * Sale al abrir la app hasta el viernes 18/12/2026 a las 14:00 (hora de España).
 * Se puede cerrar a partir de los 3 s y se cierra solo a los 5 s.
 * Pasada la fecha no hace nada: se puede borrar este archivo y su <script> en index.html. */
(() => {
  'use strict';
  const FIN = new Date('2026-12-18T14:00:00+01:00').getTime();
  const CERRABLE = 3000;
  const DURA = 5000;
  if (Date.now() >= FIN) return;

  const css = `
  .rg-back { position: fixed; inset: 0; z-index: 9999; display: grid; place-items: center; padding: 16px;
    background: radial-gradient(ellipse at 50% 30%, rgba(20,70,110,.92), rgba(6,24,42,.96)); animation: rg-in .35s ease-out; }
  .rg-back.out { animation: rg-out .45s ease-in forwards; }
  .rg-snow { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
  .rg-card { position: relative; width: min(560px, 100%); max-height: calc(100vh - 32px); overflow: hidden auto; border-radius: 26px; text-align: center;
    background: linear-gradient(165deg, #fffaf0 0%, #fff 45%, #fdeee8 100%); box-shadow: 0 30px 80px rgba(0,0,0,.45), 0 0 0 6px #c8102e, 0 0 0 10px #fff;
    padding: 40px 26px 22px; animation: rg-pop .7s cubic-bezier(.2,1.6,.4,1) both; font-family: "Nunito Sans", system-ui, sans-serif; color: #0c3456; }
  .rg-lights { position: absolute; top: 0; left: 0; right: 0; height: 28px; display: flex; justify-content: space-around; align-items: flex-start;
    background: linear-gradient(#0c3456, #0c3456) 0 6px / 100% 2px no-repeat; }
  .rg-lights i { width: 11px; height: 16px; border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%; margin-top: 7px; animation: rg-blink 1s infinite alternate; }
  .rg-lights i:nth-child(4n+1) { background: #e63946; box-shadow: 0 0 10px #e63946; }
  .rg-lights i:nth-child(4n+2) { background: #f2b84b; box-shadow: 0 0 10px #f2b84b; animation-delay: .25s; }
  .rg-lights i:nth-child(4n+3) { background: #2ec27e; box-shadow: 0 0 10px #2ec27e; animation-delay: .5s; }
  .rg-lights i:nth-child(4n) { background: #4cc9f0; box-shadow: 0 0 10px #4cc9f0; animation-delay: .75s; }
  .rg-kicker { display: inline-block; font-size: .78rem; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #fff; background: #c8102e;
    padding: 4px 12px; border-radius: 99px; animation: rg-pulse 1.2s ease-in-out infinite; }
  .rg-title { margin: 10px 0 4px; font-size: clamp(2.3rem, 9vw, 3.6rem); font-weight: 900; line-height: 1; letter-spacing: .01em; white-space: nowrap; }
  .rg-title span { display: inline-block; color: #c8102e; text-shadow: 0 3px 0 #7a0a1c, 0 6px 14px rgba(200,16,46,.35); animation: rg-jump 1.4s ease-in-out infinite; }
  .rg-title span:nth-child(even) { color: #1d8a7a; text-shadow: 0 3px 0 #0f5b50, 0 6px 14px rgba(29,138,122,.35); }
  .rg-sub { font-weight: 800; color: #8a5a2b; font-size: 1rem; margin-bottom: 12px; }
  .rg-pic { position: relative; display: inline-block; margin: 4px 0 10px; }
  .rg-pic img { width: min(250px, 62vw); border-radius: 18px; display: block; border: 5px solid #fff; box-shadow: 0 12px 28px rgba(12,52,86,.28);
    animation: rg-wobble 2.2s ease-in-out infinite; transform-origin: 50% 90%; }
  .rg-badge { position: absolute; right: -18px; top: -14px; width: 82px; height: 82px; border-radius: 50%; background: #f2b84b; color: #0c3456;
    display: grid; place-items: center; font-weight: 900; font-size: .78rem; line-height: 1.05; text-transform: uppercase; box-shadow: 0 6px 16px rgba(0,0,0,.25);
    animation: rg-spin 6s linear infinite; }
  .rg-badge b { font-size: 1.05rem; display: block; }
  .rg-star { position: absolute; color: #f2b84b; font-size: 22px; animation: rg-twinkle 1.6s ease-in-out infinite; pointer-events: none; }
  .rg-msg { font-size: 1.08rem; line-height: 1.45; margin: 6px auto 8px; max-width: 440px; }
  .rg-msg b { color: #c8102e; }
  .rg-msg em { font-style: normal; font-weight: 800; background: linear-gradient(transparent 60%, #ffe08a 60%); }
  .rg-foot { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 12px; min-height: 42px; }
  .rg-bar { position: absolute; left: 0; bottom: 0; height: 6px; background: linear-gradient(90deg, #c8102e, #f2b84b, #1d8a7a); width: 100%; transform-origin: left;
    animation: rg-bar ${DURA}ms linear forwards; }
  .rg-close { border: 0; border-radius: 99px; padding: 10px 22px; font: inherit; font-weight: 800; cursor: pointer; background: #0c3456; color: #fff;
    opacity: .35; transition: opacity .3s, transform .2s; }
  .rg-close:disabled { cursor: default; }
  .rg-close.ready { opacity: 1; animation: rg-pulse 1s ease-in-out infinite; }
  .rg-close.ready:hover { transform: scale(1.06); }
  .rg-x { position: absolute; top: 34px; right: 12px; width: 36px; height: 36px; border-radius: 50%; border: 0; background: rgba(12,52,86,.08); color: #0c3456;
    font-size: 1.3rem; cursor: pointer; opacity: 0; pointer-events: none; transition: opacity .3s; }
  .rg-x.ready { opacity: 1; pointer-events: auto; }
  @keyframes rg-in { from { opacity: 0; } }
  @keyframes rg-out { to { opacity: 0; transform: scale(1.04); } }
  @keyframes rg-pop { from { opacity: 0; transform: scale(.6) rotate(-4deg); } }
  @keyframes rg-jump { 0%, 60%, 100% { transform: translateY(0) rotate(0); } 30% { transform: translateY(-12px) rotate(-6deg); } }
  @keyframes rg-wobble { 0%, 100% { transform: rotate(-3deg) scale(1); } 50% { transform: rotate(3deg) scale(1.04); } }
  @keyframes rg-spin { 0% { transform: rotate(-12deg) scale(1); } 50% { transform: rotate(12deg) scale(1.1); } 100% { transform: rotate(-12deg) scale(1); } }
  @keyframes rg-twinkle { 0%, 100% { opacity: .2; transform: scale(.6) rotate(0); } 50% { opacity: 1; transform: scale(1.2) rotate(30deg); } }
  @keyframes rg-blink { from { opacity: .35; } to { opacity: 1; } }
  @keyframes rg-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.07); } }
  @keyframes rg-bar { to { transform: scaleX(0); } }
  @media (prefers-reduced-motion: reduce) { .rg-back *, .rg-back { animation-duration: .01s !important; animation-iteration-count: 1 !important; } }
  @media print { .rg-back { display: none !important; } }`;

  function show() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);

    const title = 'RENOGORRO'.split('').map((c, i) => `<span style="animation-delay:${i * 0.09}s">${c}</span>`).join('');
    const stars = [[8, 30], [86, 22], [4, 68], [90, 60], [14, 88], [80, 90]]
      .map(([x, y], i) => `<span class="rg-star" style="left:${x}%;top:${y}%;animation-delay:${i * 0.27}s">✦</span>`).join('');
    const back = document.createElement('div');
    back.className = 'rg-back';
    back.innerHTML = `<canvas class="rg-snow"></canvas>
      <div class="rg-card" role="dialog" aria-modal="true" aria-label="Anuncio: Renogorro en el mercadillo de Navidad">
        <div class="rg-lights">${'<i></i>'.repeat(14)}</div>
        <button class="rg-x" aria-label="Cerrar anuncio">✕</button>
        ${stars}
        <span class="rg-kicker">🎄 Mercadillo de Navidad 🎄</span>
        <div class="rg-title" aria-label="Renogorro">${title}</div>
        <div class="rg-sub">¡El gorro más reno de la Navidad!</div>
        <div class="rg-pic"><img src="img/renogorro.jpg" alt="Renogorro: gorro de cartulina marrón con cuernos en forma de mano, ojos saltones y nariz roja de pompón"><div class="rg-badge"><span>¡Edición<b>limitada!</b></span></div></div>
        <p class="rg-msg">Estos días de fiesta no olvides adquirir tu <b>fantástico Renogorro</b>, que estará disponible en el <b>mercadillo de Navidad del CEIP Los Dolses</b>.<br><em>No dejes que tu paralel@ se haga con uno antes que tú.</em> 🦌</p>
        <div class="rg-foot"><button class="rg-close" disabled>Cerrar en 3…</button></div>
        <div class="rg-bar"></div>
      </div>`;
    document.body.append(back);

    // Nieve
    const cv = back.querySelector('.rg-snow');
    const ctx = cv.getContext('2d');
    let flakes = [];
    let raf = 0;
    const resize = () => {
      cv.width = innerWidth; cv.height = innerHeight;
      const n = Math.min(160, Math.round(innerWidth * innerHeight / 9000));
      flakes = Array.from({ length: n }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: 1 + Math.random() * 3.2, s: .5 + Math.random() * 1.6, d: Math.random() * Math.PI * 2 }));
    };
    const tick = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(255,255,255,.9)';
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.s; f.d += .02; f.x += Math.sin(f.d) * .7;
        if (f.y > cv.height + 5) { f.y = -5; f.x = Math.random() * cv.width; }
        ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      }
      ctx.fill();
      raf = requestAnimationFrame(tick);
    };
    resize(); tick();
    addEventListener('resize', resize);

    // Cerrar: posible desde los 3 s, automático a los 5 s
    const btn = back.querySelector('.rg-close');
    const x = back.querySelector('.rg-x');
    const t0 = Date.now();
    let done = false;
    const close = () => {
      if (done) return;
      done = true;
      clearInterval(iv);
      back.classList.add('out');
      setTimeout(() => { cancelAnimationFrame(raf); removeEventListener('resize', resize); back.remove(); style.remove(); }, 450);
    };
    const iv = setInterval(() => {
      const el = Date.now() - t0;
      if (el >= DURA) return close();
      if (el >= CERRABLE) {
        if (btn.disabled) { btn.disabled = false; btn.classList.add('ready'); x.classList.add('ready'); btn.focus(); }
        btn.textContent = `Cerrar ✕ (se cierra en ${Math.ceil((DURA - el) / 1000)})`;
      } else btn.textContent = `Cerrar en ${Math.ceil((CERRABLE - el) / 1000)}…`;
    }, 100);
    const tryClose = () => { if (Date.now() - t0 >= CERRABLE) close(); };
    btn.onclick = tryClose;
    x.onclick = tryClose;
    back.addEventListener('click', (e) => { if (e.target === back || e.target === cv) tryClose(); });
    document.addEventListener('keydown', function k(e) { if (e.key === 'Escape') { tryClose(); if (done) document.removeEventListener('keydown', k); } });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show);
  else show();
})();

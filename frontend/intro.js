// ── Abertura cinematográfica do Versah ─────────────────────────────
// Incluir logo depois de <body>, antes do conteúdo, para não piscar a página.
// Aparece toda vez que a página é carregada ou atualizada; toque, clique ou tecla pula.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const css = `
  #vintro {
    position: fixed; inset: 0; z-index: 2147483000; overflow: hidden; cursor: pointer;
    background: radial-gradient(120% 90% at 50% 45%, #2c2a26 0%, #1a1815 55%, #0d0c0a 100%);
    display: grid; place-items: center;
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
    -webkit-tap-highlight-color: transparent;
  }
  #vintro.sai { animation: vi-sai 0.9s cubic-bezier(0.7, 0, 0.3, 1) forwards; pointer-events: none; }
  @keyframes vi-sai { to { opacity: 0; visibility: hidden; } }

  /* faixas de cinema */
  #vintro .barra { position: absolute; left: 0; right: 0; height: 9vh; background: #000; z-index: 5; }
  #vintro .barra.t { top: 0; transform: translateY(-100%); animation: vi-barra-t 3.6s cubic-bezier(0.65, 0, 0.35, 1) forwards; }
  #vintro .barra.b { bottom: 0; transform: translateY(100%); animation: vi-barra-b 3.6s cubic-bezier(0.65, 0, 0.35, 1) forwards; }
  @keyframes vi-barra-t { 12%, 80% { transform: translateY(0); } 100% { transform: translateY(-100%); } }
  @keyframes vi-barra-b { 12%, 80% { transform: translateY(0); } 100% { transform: translateY(100%); } }

  /* brilho dourado nascendo no centro */
  #vintro .luz {
    position: absolute; width: 140vmax; height: 140vmax; border-radius: 50%;
    background: radial-gradient(circle, rgba(195,163,101,0.28) 0%, rgba(195,163,101,0.08) 25%, transparent 55%);
    transform: scale(0.2); opacity: 0;
    animation: vi-luz 3.4s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
  }
  @keyframes vi-luz { 40% { opacity: 1; } to { opacity: 0.85; transform: scale(1); } }

  /* partículas subindo */
  #vintro .p {
    position: absolute; bottom: -10px; width: var(--s); height: var(--s); border-radius: 50%;
    background: radial-gradient(circle, #f3dfb0, rgba(195,163,101,0) 70%);
    left: var(--x); opacity: 0; filter: blur(var(--b));
    animation: vi-p var(--d) linear var(--dl) forwards;
  }
  @keyframes vi-p { 10% { opacity: 0.9; } 80% { opacity: 0.6; } to { transform: translate(var(--dx), -105vh); opacity: 0; } }

  /* palco da logo (a câmera avança nele na saída) */
  #vintro .palco { position: relative; z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 22px; }
  #vintro.sai .palco { animation: vi-avanca 0.9s cubic-bezier(0.7, 0, 0.3, 1) forwards; }
  @keyframes vi-avanca { to { transform: scale(3.2); filter: blur(6px); } }

  #vintro .logo {
    position: relative; width: min(80vw, 580px, calc((70vh - 90px) * 2.38)); aspect-ratio: 720 / 302;
    opacity: 0; filter: blur(14px); transform: scale(1.14);
    -webkit-mask-image: linear-gradient(to top, #000 45%, transparent 75%);
            mask-image: linear-gradient(to top, #000 45%, transparent 75%);
    -webkit-mask-size: 100% 260%; mask-size: 100% 260%;
    -webkit-mask-position: 0 0; mask-position: 0 0;
    animation: vi-logo 1.7s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards;
  }
  @keyframes vi-logo {
    to { opacity: 1; filter: blur(0); transform: scale(1);
         -webkit-mask-position: 0 100%; mask-position: 0 100%; }
  }
  #vintro .logo img { width: 100%; height: 100%; display: block; filter: drop-shadow(0 0 24px rgba(195,163,101,0.25)); }
  /* reflexo: faixa de luz recortada no formato exato da logo */
  #vintro .reflexo {
    position: absolute; inset: 0; pointer-events: none;
    -webkit-mask: url(img/logo-versah.png) center / 100% 100% no-repeat;
            mask: url(img/logo-versah.png) center / 100% 100% no-repeat;
    background: linear-gradient(105deg, transparent 35%, rgba(255,248,225,0.95) 48%, rgba(255,255,255,1) 50%, rgba(255,248,225,0.95) 52%, transparent 65%);
    background-size: 300% 100%; background-position: 120% 0;
    animation: vi-reflexo 1.1s cubic-bezier(0.45, 0, 0.2, 1) 1.75s forwards;
    mix-blend-mode: screen;
  }
  @keyframes vi-reflexo { to { background-position: -20% 0; } }

  #vintro .sub {
    color: #d9c393; font-size: clamp(11px, 3vw, 15px); font-weight: 600; text-transform: uppercase;
    letter-spacing: 0.2em; opacity: 0; transform: translateY(8px);
    animation: vi-sub 1.2s cubic-bezier(0.16, 1, 0.3, 1) 2s forwards;
  }
  @keyframes vi-sub { to { opacity: 0.9; letter-spacing: 0.42em; transform: none; } }
  #vintro .linha {
    width: 0; height: 1px; background: linear-gradient(90deg, transparent, #e2c58f, transparent); box-shadow: 0 0 8px rgba(226,197,143,0.6);
    animation: vi-linha 1.2s cubic-bezier(0.16, 1, 0.3, 1) 1.9s forwards;
  }
  @keyframes vi-linha { to { width: min(60vw, 380px); } }

  #vintro .pular {
    position: absolute; right: 20px; bottom: calc(9vh + 14px); z-index: 6;
    background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.14); color: rgba(255,255,255,0.7);
    font: 600 12px/1 'IBM Plex Sans', system-ui, sans-serif; letter-spacing: 0.08em; text-transform: uppercase;
    padding: 9px 14px; border-radius: 99px; cursor: pointer; opacity: 0;
    animation: vi-sub 0.6s ease 0.8s forwards;
  }
  #vintro .pular:hover { background: rgba(255,255,255,0.12); color: #fff; }
  `;

  const estilo = document.createElement('style');
  estilo.textContent = css;
  document.head.appendChild(estilo);

  let particulas = '';
  for (let i = 0; i < 26; i++) {
    const r = n => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
    particulas += `<i class="p" style="--x:${(r(1) * 100).toFixed(1)}%;--s:${2 + Math.round(r(2) * 5)}px;--b:${r(3) > 0.7 ? 1.5 : 0}px;` +
      `--d:${3 + r(4) * 3}s;--dl:${(r(5) * 1.6).toFixed(2)}s;--dx:${Math.round(r(6) * 120 - 60)}px"></i>`;
  }

  const el = document.createElement('div');
  el.id = 'vintro';
  el.setAttribute('role', 'presentation');
  el.innerHTML = `
    <div class="luz"></div>${particulas}
    <div class="barra t"></div><div class="barra b"></div>
    <div class="palco">
      <div class="logo"><img src="img/logo-versah.png" alt="Clínica Versah"><div class="reflexo"></div></div>
      <div class="linha"></div>
      <div class="sub">Controle de Estoque</div>
    </div>
    <button class="pular" type="button">Pular</button>`;
  document.body.appendChild(el);
  document.documentElement.style.overflow = 'hidden';

  let saiu = false;
  function sair() {
    if (saiu) return;
    saiu = true;
    clearTimeout(timer);
    el.classList.add('sai');
    // a cena 3D do login (se houver) começa agora, junto com a revelação
    document.querySelectorAll('.scene, .camera, .auth-container').forEach(n =>
      n.getAnimations().forEach(a => { a.cancel(); a.play(); }));
    setTimeout(() => {
      el.remove(); estilo.remove();
      document.documentElement.style.overflow = '';
    }, 950);
  }
  const timer = setTimeout(sair, 3400);
  el.addEventListener('click', sair);
  addEventListener('keydown', sair, { once: true });
})();

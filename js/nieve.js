// nieve.js — Copos de nieve de temporada (Navidad / Año Nuevo)
//
// Capa transparente encima del sitio: no bloquea clics ni botones.
// Solo se activa entre FECHA_INICIO y FECHA_FIN, así que en enero
// se apaga sola aunque no borres el archivo.
// Respeta la opción "reducir movimiento" del teléfono/computadora.
(function () {
  var FECHA_INICIO = new Date(2026, 11, 1);       // 1 dic 2026
  var FECHA_FIN    = new Date(2027, 0, 6, 23, 59); // 6 ene 2027
  var hoy = new Date();
  if (hoy < FECHA_INICIO || hoy > FECHA_FIN) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var c = document.createElement('canvas');
  var ctx = c.getContext('2d');
  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:997';
  document.body.appendChild(c);

  var W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function resize() {
    W = innerWidth; H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  addEventListener('resize', resize);

  var N = W < 600 ? 45 : 100;   // menos copos en celular = menos batería
  var flakes = [];
  for (var i = 0; i < N; i++) {
    flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 1 + Math.random() * 2.8,
      v: 0.4 + Math.random() * 1.1,
      d: Math.random() * 6.28
    });
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.d += 0.012; f.x += Math.sin(f.d) * 0.45;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      // Blanco con borde azul tenue: se ve sobre el header oscuro
      // y también sobre el fondo crema del catálogo.
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, 6.2832);
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.shadowColor = 'rgba(30,95,140,0.55)';
      ctx.shadowBlur = 3;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  // requestAnimationFrame se pausa solo cuando la pestaña no está visible
  draw();
})();

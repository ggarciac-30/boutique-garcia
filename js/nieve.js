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

  var N = W < 600 ? 40 : 85;   // menos copos en celular = menos batería
  var flakes = [];
  for (var i = 0; i < N; i++) {
    flakes.push({
      x: Math.random() * W, y: Math.random() * H,
      r: 1 + Math.random() * 2.8,
      v: 0.4 + Math.random() * 1.1,
      d: Math.random() * 6.28
    });
  }

  // Copo hexagonal: 6 brazos con 2 pares de ramitas cada uno.
  // Se dibuja una sola vez por tamaño en un canvas aparte (sprite)
  // y luego solo se copia, así la animación sigue ligera en celular.
  function crearSprite(r) {
    var s = document.createElement('canvas');
    var t = Math.ceil(r * 2 + 6);
    s.width = s.height = t * dpr;
    var g = s.getContext('2d');
    g.scale(dpr, dpr);
    g.translate(t / 2, t / 2);
    g.strokeStyle = 'rgba(255,255,255,0.95)';
    g.lineWidth = Math.max(0.9, r / 7);
    g.lineCap = 'round';
    g.shadowColor = 'rgba(30,95,140,0.6)';
    g.shadowBlur = 2;
    for (var k = 0; k < 6; k++) {
      g.save();
      g.rotate(k * Math.PI / 3);
      g.beginPath();
      g.moveTo(0, 0); g.lineTo(0, -r);
      g.moveTo(0, -r * 0.45); g.lineTo(-r * 0.25, -r * 0.65);
      g.moveTo(0, -r * 0.45); g.lineTo(r * 0.25, -r * 0.65);
      g.moveTo(0, -r * 0.7);  g.lineTo(-r * 0.17, -r * 0.85);
      g.moveTo(0, -r * 0.7);  g.lineTo(r * 0.17, -r * 0.85);
      g.stroke();
      g.restore();
    }
    return { img: s, t: t };
  }
  var SPRITES = [3, 4.5, 6, 8].map(crearSprite);   // 4 tamaños
  for (var j = 0; j < flakes.length; j++) {
    flakes[j].sp = SPRITES[Math.floor(Math.random() * SPRITES.length)];
    flakes[j].a = Math.random() * 6.28;            // ángulo inicial
    flakes[j].va = (Math.random() - 0.5) * 0.02;   // giro lento
    flakes[j].v *= 0.6 + flakes[j].sp.t / 25;      // los grandes caen un poco más rápido
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < flakes.length; i++) {
      var f = flakes[i];
      f.y += f.v; f.d += 0.012; f.x += Math.sin(f.d) * 0.45; f.a += f.va;
      if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.a);
      ctx.drawImage(f.sp.img, -f.sp.t / 2, -f.sp.t / 2, f.sp.t, f.sp.t);
      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  // requestAnimationFrame se pausa solo cuando la pestaña no está visible
  draw();
})();

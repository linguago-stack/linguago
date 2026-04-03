// LINGUAGO - Space Effects Overlay (meteors, satellites, nebula)
const SpaceEffects = (() => {
  let canvas, ctx, W, H, animId;
  let meteors = [], satellites = [], nebulas = [];
  let meteorTimer = 0, satTimer = 0;

  function init() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    canvas = document.getElementById('space-overlay');
    if (!canvas) return;
    resize();
    ctx = canvas.getContext('2d');
    window.addEventListener('resize', resize);

    // Pre-spawn some satellites
    for (let i = 0; i < 3; i++) spawnSatellite(true);

    loop();
  }

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  // ── Meteor ──
  function spawnMeteor() {
    // Start from top or left edge, move diagonally across screen
    const fromLeft = Math.random() > 0.5;
    const x = fromLeft ? -50 : Math.random() * W * 0.7;
    const y = fromLeft ? Math.random() * H * 0.5 : -20;
    const angle = fromLeft
      ? 0.3 + Math.random() * 0.4          // left→right diagonal
      : Math.PI / 2 + (Math.random() - 0.5) * 0.5; // top→bottom diagonal

    const speed = 8 + Math.random() * 14;
    const tailLen = 80 + Math.random() * 140;
    const brightness = 0.7 + Math.random() * 0.3;

    meteors.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      tailLen,
      brightness,
      alpha: 1,
      width: 1.5 + Math.random() * 1.5,
      // Color: white-blue-cyan
      r: Math.floor(200 + Math.random() * 55),
      g: Math.floor(220 + Math.random() * 35),
      b: 255,
    });
  }

  // ── Satellite ──
  function spawnSatellite(immediate = false) {
    const side = Math.floor(Math.random() * 4);
    let x, y, vx, vy;
    const speed = 0.3 + Math.random() * 0.5;
    if (side === 0)      { x = Math.random() * W; y = -20; vx = (Math.random()-0.5)*0.2; vy = speed; }
    else if (side === 1) { x = W+20; y = Math.random() * H * 0.6; vx = -speed; vy = (Math.random()-0.5)*0.15; }
    else if (side === 2) { x = Math.random() * W; y = H+20; vx = (Math.random()-0.5)*0.2; vy = -speed; }
    else                 { x = -20; y = Math.random() * H * 0.6; vx = speed; vy = (Math.random()-0.5)*0.15; }

    if (immediate) { x = Math.random() * W; y = Math.random() * H * 0.55; }

    // Angle based on movement direction
    const angle = Math.atan2(vy, vx);

    satellites.push({
      x, y, vx, vy,
      angle,
      scale: 0.8 + Math.random() * 0.7,
      size: 1.5 + Math.random(),
      blinkPhase: Math.random() * Math.PI * 2,
      blinkSpeed: 0.5 + Math.random() * 0.8,
      alpha: 0.7 + Math.random() * 0.3,
      trail: [],
      maxTrail: 12,
    });
  }

  function drawMeteor(m) {
    const tailX = m.x - (m.vx / Math.hypot(m.vx, m.vy)) * m.tailLen;
    const tailY = m.y - (m.vy / Math.hypot(m.vx, m.vy)) * m.tailLen;

    // Main tail gradient
    const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
    grad.addColorStop(0,   `rgba(${m.r},${m.g},${m.b},${m.alpha * m.brightness})`);
    grad.addColorStop(0.15,`rgba(${m.r},${m.g},${m.b},${m.alpha * 0.6})`);
    grad.addColorStop(0.5, `rgba(180,210,255,${m.alpha * 0.25})`);
    grad.addColorStop(1,   `rgba(100,150,255,0)`);

    ctx.save();
    ctx.strokeStyle = grad;
    ctx.lineWidth = m.width;
    ctx.lineCap = 'round';
    ctx.shadowColor = `rgba(${m.r},${m.g},${m.b},0.8)`;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.moveTo(m.x, m.y);
    ctx.lineTo(tailX, tailY);
    ctx.stroke();

    // Bright glowing head
    const headGrad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.width * 3);
    headGrad.addColorStop(0, `rgba(255,255,255,${m.alpha})`);
    headGrad.addColorStop(0.4, `rgba(${m.r},${m.g},${m.b},${m.alpha * 0.7})`);
    headGrad.addColorStop(1, `rgba(${m.r},${m.g},${m.b},0)`);
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.width * 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSatellite(s) {
    const t = performance.now() * 0.001;
    const blink = 0.3 + (Math.sin(t * s.blinkSpeed + s.blinkPhase) + 1) / 2 * 0.7;
    const a = s.alpha * blink;

    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);

    // ── Trail ──
    ctx.restore();
    ctx.save();
    for (let i = 0; i < s.trail.length; i++) {
      const tp = s.trail[i];
      const ta = (i / s.trail.length) * a * 0.35;
      ctx.fillStyle = `rgba(180,220,255,${ta})`;
      ctx.beginPath();
      ctx.arc(tp.x, tp.y, 0.7, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(s.x, s.y);
    ctx.rotate(s.angle);

    const sc = s.scale;

    // ── Solar panels (left & right) ──
    const panelW = 10 * sc, panelH = 4 * sc, panelGap = 5 * sc;

    // Left panel
    const lgLeft = ctx.createLinearGradient(-panelGap - panelW, -panelH/2, -panelGap, panelH/2);
    lgLeft.addColorStop(0, `rgba(20,60,140,${a * 0.9})`);
    lgLeft.addColorStop(0.4, `rgba(30,100,200,${a})`);
    lgLeft.addColorStop(0.6, `rgba(50,130,220,${a})`);
    lgLeft.addColorStop(1, `rgba(20,60,140,${a * 0.9})`);
    ctx.fillStyle = lgLeft;
    ctx.fillRect(-panelGap - panelW, -panelH/2, panelW, panelH);

    // Panel grid lines left
    ctx.strokeStyle = `rgba(100,180,255,${a * 0.5})`;
    ctx.lineWidth = 0.4 * sc;
    for (let g = 1; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(-panelGap - panelW + (panelW/4)*g, -panelH/2);
      ctx.lineTo(-panelGap - panelW + (panelW/4)*g, panelH/2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-panelGap - panelW, 0);
    ctx.lineTo(-panelGap, 0);
    ctx.stroke();

    // Right panel
    const lgRight = ctx.createLinearGradient(panelGap, -panelH/2, panelGap + panelW, panelH/2);
    lgRight.addColorStop(0, `rgba(20,60,140,${a * 0.9})`);
    lgRight.addColorStop(0.4, `rgba(30,100,200,${a})`);
    lgRight.addColorStop(0.6, `rgba(50,130,220,${a})`);
    lgRight.addColorStop(1, `rgba(20,60,140,${a * 0.9})`);
    ctx.fillStyle = lgRight;
    ctx.fillRect(panelGap, -panelH/2, panelW, panelH);

    // Panel grid lines right
    for (let g = 1; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(panelGap + (panelW/4)*g, -panelH/2);
      ctx.lineTo(panelGap + (panelW/4)*g, panelH/2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(panelGap, 0);
    ctx.lineTo(panelGap + panelW, 0);
    ctx.stroke();

    // Panel connectors (booms)
    ctx.strokeStyle = `rgba(180,200,220,${a * 0.8})`;
    ctx.lineWidth = 0.8 * sc;
    ctx.beginPath();
    ctx.moveTo(-panelGap, 0); ctx.lineTo(-panelGap - panelW, 0);
    ctx.moveTo(panelGap, 0);  ctx.lineTo(panelGap + panelW, 0);
    ctx.stroke();

    // ── Main body ──
    const bodyW = 6 * sc, bodyH = 5 * sc;
    const bodyGrad = ctx.createLinearGradient(-bodyW/2, -bodyH/2, bodyW/2, bodyH/2);
    bodyGrad.addColorStop(0, `rgba(200,210,220,${a})`);
    bodyGrad.addColorStop(0.3, `rgba(240,245,255,${a})`);
    bodyGrad.addColorStop(0.7, `rgba(180,195,210,${a})`);
    bodyGrad.addColorStop(1, `rgba(140,160,180,${a})`);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.roundRect(-bodyW/2, -bodyH/2, bodyW, bodyH, 1 * sc);
    ctx.fill();

    // Body outline
    ctx.strokeStyle = `rgba(255,255,255,${a * 0.4})`;
    ctx.lineWidth = 0.5 * sc;
    ctx.stroke();

    // Body detail lines
    ctx.strokeStyle = `rgba(100,130,160,${a * 0.6})`;
    ctx.lineWidth = 0.4 * sc;
    ctx.beginPath();
    ctx.moveTo(-bodyW/2 + 1.5*sc, -bodyH/2); ctx.lineTo(-bodyW/2 + 1.5*sc, bodyH/2);
    ctx.moveTo(bodyW/2 - 1.5*sc, -bodyH/2);  ctx.lineTo(bodyW/2 - 1.5*sc, bodyH/2);
    ctx.stroke();

    // ── Antenna ──
    ctx.strokeStyle = `rgba(220,230,240,${a * 0.9})`;
    ctx.lineWidth = 0.6 * sc;
    ctx.beginPath();
    ctx.moveTo(0, -bodyH/2);
    ctx.lineTo(0, -bodyH/2 - 5*sc);
    ctx.stroke();
    // Dish
    ctx.beginPath();
    ctx.arc(0, -bodyH/2 - 5*sc, 1.5*sc, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${a * 0.8})`;
    ctx.fill();

    // ── Glow ──
    const glowR = ctx.createRadialGradient(0, 0, 0, 0, 0, 18*sc);
    glowR.addColorStop(0, `rgba(100,180,255,${a * 0.15})`);
    glowR.addColorStop(1, `rgba(100,180,255,0)`);
    ctx.fillStyle = glowR;
    ctx.beginPath();
    ctx.arc(0, 0, 18*sc, 0, Math.PI * 2);
    ctx.fill();

    // ── Sun glint (occasional flash) ──
    const glint = Math.sin(t * s.blinkSpeed * 3 + s.blinkPhase);
    if (glint > 0.85) {
      ctx.fillStyle = `rgba(255,255,200,${(glint - 0.85) * a * 4})`;
      ctx.beginPath();
      ctx.arc(bodyW/4, -bodyH/4, 1.5*sc, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);

    // Spawn meteors
    meteorTimer++;
    if (meteorTimer > 120 + Math.random() * 300 && meteors.length < 3) {
      spawnMeteor(); meteorTimer = 0;
    }

    // Spawn satellites
    satTimer++;
    if (satTimer > 600 + Math.random() * 800 && satellites.length < 4) {
      spawnSatellite(); satTimer = 0;
    }

    // Update & draw meteors
    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx; m.y += m.vy;
      m.alpha -= 0.008;
      drawMeteor(m);
      if (m.alpha <= 0 || m.x > W + 200 || m.y > H + 200 || m.x < -200) {
        meteors.splice(i, 1);
      }
    }

    // Update & draw satellites
    for (let i = satellites.length - 1; i >= 0; i--) {
      const s = satellites[i];
      s.trail.push({ x: s.x, y: s.y });
      if (s.trail.length > s.maxTrail) s.trail.shift();
      s.x += s.vx; s.y += s.vy;
      drawSatellite(s);
      if (s.x < -50 || s.x > W + 50 || s.y < -50 || s.y > H + 50) {
        satellites.splice(i, 1);
      }
    }

    animId = requestAnimationFrame(loop);
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
  }

  return { init, destroy };
})();

// LINGUAGO - PHOTOREALISTIC EARTH GLOBE v2
const GlobeBG = (() => {

  let renderer, scene, camera, earth, atm, animId;
  let isDragging = false, lastMouseX = 0, velX = 0;
  const ROT_SPEED = 0.0008;

  // ── Language pins on globe ──
  // lat/lon → 3D position on sphere
  // Each entry: { id, flag, name, lat, lon, color }
  const LANG_PINS = [
    { id:'en',  flag:'🇬🇧', name:'English',    lat: 51.5,  lon: -0.1,   color:'#3B82F6' },
    { id:'fr',  flag:'🇫🇷', name:'Français',   lat: 48.8,  lon:  2.3,   color:'#6366F1' },
    { id:'de',  flag:'🇩🇪', name:'Deutsch',    lat: 52.5,  lon: 13.4,   color:'#F59E0B' },
    { id:'es',  flag:'🇪🇸', name:'Español',    lat: 40.4,  lon: -3.7,   color:'#EF4444' },
    { id:'it',  flag:'🇮🇹', name:'Italiano',   lat: 41.9,  lon: 12.5,   color:'#10B981' },
    { id:'pt',  flag:'🇧🇷', name:'Português',  lat:-15.8,  lon:-47.9,   color:'#22C55E' },
    { id:'ru',  flag:'🇷🇺', name:'Русский',    lat: 55.7,  lon: 37.6,   color:'#8B5CF6' },
    { id:'zh',  flag:'🇨🇳', name:'中文',        lat: 39.9,  lon:116.4,   color:'#F97316' },
    { id:'ja',  flag:'🇯🇵', name:'日本語',      lat: 35.7,  lon:139.7,   color:'#EC4899' },
    { id:'ko',  flag:'🇰🇷', name:'한국어',      lat: 37.6,  lon:126.9,   color:'#06B6D4' },
    { id:'ar',  flag:'🇸🇦', name:'العربية',    lat: 24.7,  lon: 46.7,   color:'#84CC16' },    { id:'tr',  flag:'🇹🇷', name:'Türkçe',     lat: 39.9,  lon: 32.9,   color:'#F43F5E' },
    { id:'hi',  flag:'🇮🇳', name:'हिन्दी',      lat: 28.6,  lon: 77.2,   color:'#FB923C' },
    { id:'nl',  flag:'🇳🇱', name:'Nederlands', lat: 52.4,  lon:  4.9,   color:'#A78BFA' },
    { id:'sv',  flag:'🇸🇪', name:'Svenska',    lat: 59.3,  lon: 18.1,   color:'#38BDF8' },
    { id:'pl',  flag:'🇵🇱', name:'Polski',     lat: 52.2,  lon: 21.0,   color:'#FB7185' },
    { id:'uk',  flag:'🇺🇦', name:'Українська', lat: 50.4,  lon: 30.5,   color:'#FBBF24' },
    { id:'fa',  flag:'🇮🇷', name:'فارسی',      lat: 35.7,  lon: 51.4,   color:'#34D399' },
    { id:'id',  flag:'🇮🇩', name:'Indonesia',  lat: -6.2,  lon:106.8,   color:'#F87171' },
    { id:'vi',  flag:'🇻🇳', name:'Tiếng Việt', lat: 21.0,  lon:105.8,   color:'#4ADE80' },
    { id:'th',  flag:'🇹🇭', name:'ภาษาไทย',    lat: 13.8,  lon:100.5,   color:'#60A5FA' },
    { id:'ms',  flag:'🇲🇾', name:'Melayu',     lat:  3.1,  lon:101.7,   color:'#C084FC' },
    { id:'sw',  flag:'🇰🇪', name:'Kiswahili',  lat: -1.3,  lon: 36.8,   color:'#2DD4BF' },
    { id:'he',  flag:'🇪🇬', name:'العربية المصرية', lat: 30.0,  lon: 31.2,   color:'#818CF8' },
    { id:'el',  flag:'🇬🇷', name:'Ελληνικά',   lat: 37.9,  lon: 23.7,   color:'#FCD34D' },
  ];

  // Convert lat/lon to 3D point on sphere of radius r
  function latLonToVec3(lat, lon, r) {
    const phi   = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
       r * Math.cos(phi),
       r * Math.sin(phi) * Math.sin(theta)
    );
  }

  // ── Draw real flags using canvas shapes ──
  function drawFlag(ctx, id, cx, cy, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - w/2, cy - h/2, w, h);
    ctx.clip();
    const x = cx - w/2, y = cy - h/2;
    switch(id) {
      case 'en': { // UK - blue + red cross
        ctx.fillStyle='#012169'; ctx.fillRect(x,y,w,h);
        ctx.strokeStyle='#fff'; ctx.lineWidth=h*0.2;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+w,y+h); ctx.moveTo(x+w,y); ctx.lineTo(x,y+h); ctx.stroke();
        ctx.strokeStyle='#C8102E'; ctx.lineWidth=h*0.12;
        ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+w,y+h); ctx.moveTo(x+w,y); ctx.lineTo(x,y+h); ctx.stroke();
        ctx.strokeStyle='#fff'; ctx.lineWidth=h*0.25;
        ctx.beginPath(); ctx.moveTo(cx,y); ctx.lineTo(cx,y+h); ctx.moveTo(x,cy); ctx.lineTo(x+w,cy); ctx.stroke();
        ctx.strokeStyle='#C8102E'; ctx.lineWidth=h*0.15;
        ctx.beginPath(); ctx.moveTo(cx,y); ctx.lineTo(cx,y+h); ctx.moveTo(x,cy); ctx.lineTo(x+w,cy); ctx.stroke();
        break; }
      case 'fr': { // France - blue white red
        ctx.fillStyle='#002395'; ctx.fillRect(x,y,w/3,h);
        ctx.fillStyle='#fff';    ctx.fillRect(x+w/3,y,w/3,h);
        ctx.fillStyle='#ED2939'; ctx.fillRect(x+2*w/3,y,w/3,h);
        break; }
      case 'de': { // Germany - black red gold
        ctx.fillStyle='#000'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#D00'; ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#FFCE00'; ctx.fillRect(x,y+2*h/3,w,h/3);
        break; }
      case 'es': { // Spain - red yellow red
        ctx.fillStyle='#c60b1e'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#ffc400'; ctx.fillRect(x,y+h*0.25,w,h*0.5);
        break; }
      case 'it': { // Italy - green white red
        ctx.fillStyle='#009246'; ctx.fillRect(x,y,w/3,h);
        ctx.fillStyle='#fff';    ctx.fillRect(x+w/3,y,w/3,h);
        ctx.fillStyle='#CE2B37'; ctx.fillRect(x+2*w/3,y,w/3,h);
        break; }
      case 'pt': { // Brazil - green + yellow diamond + blue circle
        ctx.fillStyle='#009c3b'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#FFDF00';
        ctx.beginPath(); ctx.moveTo(cx,y+h*0.08); ctx.lineTo(x+w*0.92,cy); ctx.lineTo(cx,y+h*0.92); ctx.lineTo(x+w*0.08,cy); ctx.closePath(); ctx.fill();
        ctx.fillStyle='#002776';
        ctx.beginPath(); ctx.arc(cx,cy,h*0.28,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle='#fff'; ctx.lineWidth=h*0.04;
        ctx.beginPath(); ctx.arc(cx,cy,h*0.28,Math.PI*1.1,Math.PI*1.9); ctx.stroke();
        break; }
      case 'ru': { // Russia - white blue red
        ctx.fillStyle='#fff'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#0039A6'; ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#D52B1E'; ctx.fillRect(x,y+2*h/3,w,h/3);
        break; }
      case 'zh': { // China - red + yellow stars
        ctx.fillStyle='#DE2910'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#FFDE00';
        // Big star
        drawStar(ctx, x+w*0.15, y+h*0.3, h*0.18, 5);
        // Small stars
        drawStar(ctx, x+w*0.32, y+h*0.12, h*0.07, 5);
        drawStar(ctx, x+w*0.38, y+h*0.22, h*0.07, 5);
        drawStar(ctx, x+w*0.38, y+h*0.38, h*0.07, 5);
        drawStar(ctx, x+w*0.32, y+h*0.48, h*0.07, 5);
        break; }
      case 'ja': { // Japan - white + red circle
        ctx.fillStyle='#fff'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#BC002D';
        ctx.beginPath(); ctx.arc(cx,cy,h*0.3,0,Math.PI*2); ctx.fill();
        break; }
      case 'ko': { // South Korea - white + taeguk
        ctx.fillStyle='#fff'; ctx.fillRect(x,y,w,h);
        // Taeguk circle
        ctx.fillStyle='#CD2E3A';
        ctx.beginPath(); ctx.arc(cx,cy,h*0.22,Math.PI,0); ctx.fill();
        ctx.fillStyle='#0047A0';
        ctx.beginPath(); ctx.arc(cx,cy,h*0.22,0,Math.PI); ctx.fill();
        ctx.fillStyle='#CD2E3A';
        ctx.beginPath(); ctx.arc(cx,cy-h*0.11,h*0.11,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#0047A0';
        ctx.beginPath(); ctx.arc(cx,cy+h*0.11,h*0.11,0,Math.PI*2); ctx.fill();
        break; }
      case 'ar': { // Saudi Arabia - green + white sword/text area
        ctx.fillStyle='#006C35'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#fff';
        ctx.fillRect(x+w*0.1, cy-h*0.04, w*0.8, h*0.08);
        ctx.beginPath(); ctx.arc(x+w*0.85, cy, h*0.12, -Math.PI*0.5, Math.PI*0.5); ctx.fill();
        break; }
      case 'tr': { // Turkey - red + white crescent+star
        ctx.fillStyle='#E30A17'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#fff';
        ctx.beginPath(); ctx.arc(cx-w*0.05,cy,h*0.28,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#E30A17';
        ctx.beginPath(); ctx.arc(cx+w*0.04,cy,h*0.22,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#fff';
        drawStar(ctx, cx+w*0.18, cy, h*0.1, 5);
        break; }
      case 'hi': { // India - orange white green + blue wheel
        ctx.fillStyle='#FF9933'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#138808'; ctx.fillRect(x,y+2*h/3,w,h/3);
        ctx.strokeStyle='#000080'; ctx.lineWidth=h*0.03;
        ctx.beginPath(); ctx.arc(cx,cy,h*0.15,0,Math.PI*2); ctx.stroke();
        break; }
      case 'nl': { // Netherlands - red white blue
        ctx.fillStyle='#AE1C28'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#21468B'; ctx.fillRect(x,y+2*h/3,w,h/3);
        break; }
      case 'sv': { // Sweden - blue + yellow cross
        ctx.fillStyle='#006AA7'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#FECC02';
        ctx.fillRect(x,cy-h*0.12,w,h*0.24);
        ctx.fillRect(x+w*0.3,y,w*0.2,h);
        break; }
      case 'pl': { // Poland - white red
        ctx.fillStyle='#fff'; ctx.fillRect(x,y,w,h/2);
        ctx.fillStyle='#DC143C'; ctx.fillRect(x,y+h/2,w,h/2);
        break; }
      case 'uk': { // Ukraine - blue yellow
        ctx.fillStyle='#005BBB'; ctx.fillRect(x,y,w,h/2);
        ctx.fillStyle='#FFD500'; ctx.fillRect(x,y+h/2,w,h/2);
        break; }
      case 'fa': { // Iran - green white red + emblem
        ctx.fillStyle='#239F40'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#DA0000'; ctx.fillRect(x,y+2*h/3,w,h/3);
        ctx.fillStyle='#239F40';
        ctx.beginPath(); ctx.arc(cx,cy,h*0.12,0,Math.PI*2); ctx.fill();
        break; }
      case 'id': { // Indonesia - red white
        ctx.fillStyle='#CE1126'; ctx.fillRect(x,y,w,h/2);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h/2,w,h/2);
        break; }
      case 'vi': { // Vietnam - red + yellow star
        ctx.fillStyle='#DA251D'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#FFCD00';
        drawStar(ctx, cx, cy, h*0.3, 5);
        break; }
      case 'th': { // Thailand - red white blue white red
        ctx.fillStyle='#A51931'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h*0.15,w,h*0.7);
        ctx.fillStyle='#2D2A4A'; ctx.fillRect(x,y+h*0.3,w,h*0.4);
        break; }
      case 'ms': { // Malaysia - red white stripes + blue canton + crescent
        for(let i=0;i<14;i++){
          ctx.fillStyle = i%2===0?'#CC0001':'#fff';
          ctx.fillRect(x,y+i*(h/14),w,h/14);
        }
        ctx.fillStyle='#010066';
        ctx.fillRect(x,y,w*0.5,h*0.5);
        ctx.fillStyle='#FC0';
        ctx.beginPath(); ctx.arc(x+w*0.2,y+h*0.25,h*0.15,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#010066';
        ctx.beginPath(); ctx.arc(x+w*0.25,y+h*0.25,h*0.12,0,Math.PI*2); ctx.fill();
        break; }
      case 'sw': { // Kenya - black red green + white stripes + shield
        ctx.fillStyle='#006600'; ctx.fillRect(x,y,w,h);
        ctx.fillStyle='#000';    ctx.fillRect(x,y+h*0.3,w,h*0.15);
        ctx.fillStyle='#BB0000'; ctx.fillRect(x,y+h*0.38,w,h*0.24);
        ctx.fillStyle='#000';    ctx.fillRect(x,y+h*0.55,w,h*0.15);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h*0.28,w,h*0.04);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h*0.68,w,h*0.04);
        break; }
      case 'he': { // Egypt - red white black + eagle
        ctx.fillStyle='#CE1126'; ctx.fillRect(x,y,w,h/3);
        ctx.fillStyle='#fff';    ctx.fillRect(x,y+h/3,w,h/3);
        ctx.fillStyle='#000';    ctx.fillRect(x,y+2*h/3,w,h/3);
        // Eagle of Saladin (simplified)
        ctx.fillStyle='#C09300';
        ctx.beginPath(); ctx.arc(cx, y+h*0.5, h*0.1, 0, Math.PI*2); ctx.fill();
        break; }
      case 'el': { // Greece - blue white stripes + cross
        for(let i=0;i<9;i++){
          ctx.fillStyle=i%2===0?'#0D5EAF':'#fff';
          ctx.fillRect(x,y+i*(h/9),w,h/9);
        }
        ctx.fillStyle='#0D5EAF'; ctx.fillRect(x,y,w*0.4,h*0.55);
        ctx.fillStyle='#fff';
        ctx.fillRect(x+w*0.04,y+h*0.2,w*0.32,h*0.15);
        ctx.fillRect(x+w*0.14,y+h*0.1,w*0.12,h*0.35);
        break; }
      default: { // fallback - colored rect
        ctx.fillStyle = '#334466'; ctx.fillRect(x,y,w,h);
        break; }
    }
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, r, points) {
    ctx.beginPath();
    for(let i=0;i<points*2;i++){
      const angle = (i*Math.PI/points) - Math.PI/2;
      const rad = i%2===0 ? r : r*0.4;
      const px = cx + rad*Math.cos(angle);
      const py = cy + rad*Math.sin(angle);
      i===0 ? ctx.moveTo(px,py) : ctx.lineTo(px,py);
    }
    ctx.closePath();
    ctx.fill();
  }

  function drawPins() {
    if (!pinCtx || !earth) return;
    const W = pinCanvas.width, H = pinCanvas.height;
    pinCtx.clearRect(0, 0, W, H);

    // Hide pins when user scrolled past the globe area
    if (window.scrollY > window.innerHeight * 0.6) return;

    // Also hide on non-home pages
    const hash = window.location.hash || '#home';
    if (hash !== '#home' && hash !== '#' && hash !== '') return;

    // Fade out as user scrolls down
    const fadeStart = window.innerHeight * 0.2;
    const fadeEnd   = window.innerHeight * 0.6;
    const globalAlpha = window.scrollY < fadeStart ? 1 :
      Math.max(0, 1 - (window.scrollY - fadeStart) / (fadeEnd - fadeStart));
    pinCtx.globalAlpha = globalAlpha;

    const proj = new THREE.Vector3();

    for (const pin of LANG_PINS) {      const base = latLonToVec3(pin.lat, pin.lon, pinGlobeR);
      base.applyEuler(new THREE.Euler(0, earth.rotation.y, 0));
      base.add(pinGlobePos);

      proj.copy(base);
      proj.project(camera);

      const sx = ( proj.x + 1) / 2 * W;
      const sy = (-proj.y + 1) / 2 * H;

      const visible = proj.z < 1 && base.z > -pinGlobeR * 0.1;
      pin._screenX = visible ? sx : -9999;
      pin._screenY = visible ? sy : -9999;
      if (!visible) continue;

      const isHovered = hoveredPin === pin;
      const scale = isHovered ? 1.5 : 1.0;
      const fw = Math.round(28 * scale);   // flag width
      const fh = Math.round(19 * scale);   // flag height (3:2 ratio)
      const cr = Math.round(fh * 0.55);    // clip circle radius

      // Pulse
      const pulse = (Math.sin(Date.now() * 0.003 + pin.lat) + 1) / 2;

      // Glow
      const grd = pinCtx.createRadialGradient(sx, sy, 0, sx, sy, cr * 2.2);
      grd.addColorStop(0, pin.color + '55');
      grd.addColorStop(1, pin.color + '00');
      pinCtx.save();
      pinCtx.fillStyle = grd;
      pinCtx.beginPath();
      pinCtx.arc(sx, sy, cr * 2.2, 0, Math.PI * 2);
      pinCtx.fill();
      pinCtx.restore();

      // Clip circle + draw flag
      pinCtx.save();
      pinCtx.beginPath();
      pinCtx.arc(sx, sy, cr, 0, Math.PI * 2);
      pinCtx.clip();
      drawFlag(pinCtx, pin.id, sx, sy, fw, fh);
      pinCtx.restore();

      // Border
      pinCtx.save();
      pinCtx.beginPath();
      pinCtx.arc(sx, sy, cr, 0, Math.PI * 2);
      pinCtx.strokeStyle = isHovered ? '#ffffff' : 'rgba(255,255,255,0.6)';
      pinCtx.lineWidth = isHovered ? 2.5 : 1.2;
      pinCtx.stroke();
      pinCtx.restore();

      // Pulse ring
      pinCtx.save();
      pinCtx.beginPath();
      pinCtx.arc(sx, sy, cr + 3 + pulse * 5, 0, Math.PI * 2);
      pinCtx.strokeStyle = pin.color + Math.round(30 + pulse * 80).toString(16).padStart(2,'0');
      pinCtx.lineWidth = 1;
      pinCtx.stroke();
      pinCtx.restore();

      // Tooltip
      if (isHovered) {
        pinCtx.font = 'bold 13px Cairo, sans-serif';
        const pad = 10, th = 30;
        const tw = pinCtx.measureText(pin.name).width + pad * 2 + fw + 8;
        let tx = sx - tw / 2, ty = sy - cr - th - 8;
        if (tx < 4) tx = 4;
        if (tx + tw > W - 4) tx = W - 4 - tw;
        if (ty < 4) ty = sy + cr + 8;

        pinCtx.save();
        pinCtx.beginPath();
        pinCtx.roundRect(tx, ty, tw, th, 7);
        pinCtx.fillStyle = 'rgba(4,6,18,0.93)';
        pinCtx.fill();
        pinCtx.strokeStyle = pin.color;
        pinCtx.lineWidth = 1.5;
        pinCtx.stroke();
        pinCtx.restore();

        // Mini flag in tooltip
        pinCtx.save();
        pinCtx.beginPath();
        pinCtx.roundRect(tx + pad - 2, ty + (th - 13) / 2, 20, 13, 2);
        pinCtx.clip();
        drawFlag(pinCtx, pin.id, tx + pad + 8, ty + th/2, 20, 13);
        pinCtx.restore();

        pinCtx.save();
        pinCtx.font = 'bold 13px Cairo, sans-serif';
        pinCtx.fillStyle = '#fff';
        pinCtx.textBaseline = 'middle';
        pinCtx.fillText(pin.name, tx + pad + 26, ty + th / 2);
        pinCtx.restore();
      }
    }
    // Reset global alpha
    pinCtx.globalAlpha = 1;
  }

  // ── Pin overlay canvas ──
  let pinCanvas, pinCtx;
  let pinGlobeR, pinGlobeY, pinGlobePos;
  let hoveredPin = null;

  function initPinOverlay(globeR, globeY) {
    pinGlobeR = globeR;
    pinGlobeY = globeY;
    pinGlobePos = new THREE.Vector3(0, globeY, 0);

    pinCanvas = document.createElement('canvas');
    pinCanvas.id = 'globe-pins';
    pinCanvas.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:4;pointer-events:none;';
    pinCanvas.width  = window.innerWidth;
    pinCanvas.height = window.innerHeight;
    document.body.appendChild(pinCanvas);
    pinCtx = pinCanvas.getContext('2d');

    window.addEventListener('resize', () => {
      pinCanvas.width  = window.innerWidth;
      pinCanvas.height = window.innerHeight;
    });

    // Mouse hover detection
    window.addEventListener('mousemove', e => {
      if (!pinCanvas) return;
      const rect = pinCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      hoveredPin = null;
      for (const pin of LANG_PINS) {
        if (pin._screenX === undefined) continue;
        const dx = mx - pin._screenX, dy = my - pin._screenY;
        if (Math.sqrt(dx*dx + dy*dy) < 18) { hoveredPin = pin; break; }
      }
      pinCanvas.style.pointerEvents = hoveredPin ? 'auto' : 'none';
    });

    // Click on pin → navigate to language first lesson directly
    window.addEventListener('click', e => {
      if (!hoveredPin) return;
      const langId = hoveredPin.id;
      if (typeof Router === 'undefined' || typeof LANGUAGES_DATA === 'undefined') return;

      // Find language - use last occurrence to avoid duplicates issue
      const langs = LANGUAGES_DATA.filter(l => l.id === langId);
      const lang = langs[langs.length - 1] || null;

      if (lang && lang.lessons && lang.lessons.length > 0) {
        Router.navigate(`lesson/${langId}/${lang.lessons[0].id}`);
      } else {
        Router.navigate(`language/${langId}`);
      }
    });
  }

  function init() {
    if (typeof THREE === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const W = window.innerWidth, H = window.innerHeight;

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, precision: 'highp' });
    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // cap at 2x for performance
    renderer.setClearColor(0x03020a);
    renderer.shadowMap.enabled = false;

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 500);
    camera.position.set(0, 0, 3);

    // ── Lighting ──
    scene.add(new THREE.AmbientLight(0x000011, 0.05));
    const sun = new THREE.DirectionalLight(0xfff5e0, 0.6);
    sun.position.set(-5, 3, 2);
    scene.add(sun);

    // ── Stars background ──
    const starsMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: 0x03020a });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(200, 32, 32), starsMat));

    // ── Twinkling Star Points ──
    const STAR_COUNT = isMobile ? 600 : 1200;
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starAlpha = new Float32Array(STAR_COUNT);
    const starPhase = new Float32Array(STAR_COUNT);
    const starSpeed = new Float32Array(STAR_COUNT);
    const starSize = new Float32Array(STAR_COUNT);
    for (let i = 0; i < STAR_COUNT; i++) {
      // Full sphere distribution - stars everywhere
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1); // uniform sphere
      const r = 160 + Math.random() * 30;
      starPos[i*3]   = r * Math.sin(phi) * Math.cos(theta);
      starPos[i*3+1] = r * Math.cos(phi);
      starPos[i*3+2] = r * Math.sin(phi) * Math.sin(theta);
      starAlpha[i] = 0.3 + Math.random() * 0.7;
      starPhase[i] = Math.random() * Math.PI * 2;
      starSpeed[i] = Math.random() * 0.6 + 0.15;
      // Realistic star size distribution - most small, few bright
      starSize[i] = Math.random() < 0.05 ? 3.5 + Math.random() * 2 :
                    Math.random() < 0.2  ? 2.0 + Math.random() * 1.5 :
                                           0.8 + Math.random() * 1.2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(starAlpha), 1));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSize, 1));
    const starMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `
        attribute float aAlpha;
        attribute float aSize;
        varying float vAlpha;
        varying float vSize;
        void main() {
          vAlpha = aAlpha;
          vSize = aSize;
          vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * (300.0 / -mv.z);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        varying float vSize;
        void main() {
          vec2 uv = gl_PointCoord - 0.5;
          float d = length(uv);
          if(d > 0.5) discard;
          // Soft glow core
          float core = 1.0 - smoothstep(0.0, 0.18, d);
          float glow = 1.0 - smoothstep(0.0, 0.5, d);
          float brightness = core * 0.9 + glow * 0.4;
          // Slight blue-white tint for realism
          vec3 col = mix(vec3(0.85, 0.92, 1.0), vec3(1.0, 1.0, 1.0), core);
          gl_FragColor = vec4(col, vAlpha * brightness);
        }
      `,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // ── Meteor pool - removed (handled by space-effects.js overlay) ──
    // ── Satellites - removed (handled by space-effects.js overlay) ──

    // ── Earth sphere ──
    const isMobile = window.innerWidth < 768;
    const GLOBE_R = 1.8, GLOBE_Y = -1.1;
    // ── Language pins overlay ──
    initPinOverlay(GLOBE_R, GLOBE_Y);
    const segments = isMobile ? 64 : 128;
    const earthGeo = new THREE.SphereGeometry(GLOBE_R, segments, segments);    const earthMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      shininess: 5,
      specular: new THREE.Color(0x112244),
    });
    earth = new THREE.Mesh(earthGeo, earthMat);
    earth.position.set(0, GLOBE_Y, 0);
    scene.add(earth);

    // ── Atmosphere glow ──
    const atmMat = new THREE.MeshPhongMaterial({
      color: 0x3399ff,
      transparent: true,
      opacity: 0.22,
      side: THREE.FrontSide,
    });
    atm = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_R * 1.035, segments, segments), atmMat);
    atm.position.copy(earth.position);
    scene.add(atm);

    // Outer rim glow (backside)
    const rimMat = new THREE.MeshPhongMaterial({
      color: 0x55ccff,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide,
    });
    const rimMesh = new THREE.Mesh(new THREE.SphereGeometry(GLOBE_R * 1.08, segments, segments), rimMat);
    rimMesh.position.copy(earth.position);
    scene.add(rimMesh);

    // ── Load textures with max quality settings ──
    const loader = new THREE.TextureLoader();

    loader.load('textures/earth-night.jpg', tex => {
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      earthMat.map = tex;
      earthMat.emissiveMap = tex;
      earthMat.emissive = new THREE.Color(0xffaa44);
      earthMat.emissiveIntensity = 0.8;
      earthMat.needsUpdate = true;
    });

    // Stars background - keep dark so animated star points are visible
    // (no texture loaded - using pure black background)
    // ── Resize ──
    window.addEventListener('resize', () => {
      const nW = window.innerWidth, nH = window.innerHeight;
      renderer.setSize(nW, nH);
      camera.aspect = nW / nH;
      camera.updateProjectionMatrix();
    });

    // ── Drag to rotate ──
    document.addEventListener('mousedown', e => {
      if (e.target.closest('.btn,.lang-card,.nav-link,.nav-logo,.hamburger,.user-menu,.modal-overlay,.navbar')) return;
      isDragging = true; lastMouseX = e.clientX; velX = 0;
      document.body.style.cursor = 'grabbing';
    });
    document.addEventListener('mousemove', e => {
      if (!isDragging) return;
      const dx = e.clientX - lastMouseX;
      velX = dx * 0.005;
      earth.rotation.y += dx * 0.005;
      atm.rotation.y = earth.rotation.y;
      lastMouseX = e.clientX;
    });
    window.addEventListener('mouseup', () => { isDragging = false; document.body.style.cursor = ''; });
    document.addEventListener('touchstart', e => {
      if (e.target.closest('.btn,.lang-card,.nav-link,.hamburger')) return;
      isDragging = true; lastMouseX = e.touches[0].clientX; velX = 0;
    }, { passive: true });
    document.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const dx = e.touches[0].clientX - lastMouseX;
      velX = dx * 0.005;
      earth.rotation.y += dx * 0.005;
      lastMouseX = e.touches[0].clientX;
    }, { passive: true });
    document.addEventListener('touchend', () => { isDragging = false; });

    // ── Animation loop ──
    let frame = 0;
    (function loop() {
      frame++;
      const t = frame * 0.016;

      // Twinkling - realistic random flicker
      const aAttr = starGeo.attributes.aAlpha;
      for (let i = 0; i < STAR_COUNT; i++) {
        const base = 0.2 + (starSize[i] / 6) * 0.5;
        const flicker = (Math.sin(t * starSpeed[i] * 3 + starPhase[i]) + 1) / 2;
        const micro = (Math.sin(t * starSpeed[i] * 11 + starPhase[i] * 2.3) + 1) / 2 * 0.15;
        aAttr.array[i] = Math.min(1, base + flicker * 0.6 + micro);
      }
      aAttr.needsUpdate = true;

      // Meteors & satellites handled by space-effects.js overlay

      if (!isDragging) {
        velX *= 0.95;
        earth.rotation.y += ROT_SPEED + velX;
        atm.rotation.y = earth.rotation.y;
      }
      renderer.render(scene, camera);
      drawPins();
      animId = requestAnimationFrame(loop);
    })();
  }

  function destroy() {
    if (animId) cancelAnimationFrame(animId);
    if (renderer) renderer.dispose();
    if (pinCanvas) pinCanvas.remove();
  }

  return { init, destroy };
})();

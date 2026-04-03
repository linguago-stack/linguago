// LINGUAGO — EARTH GLOBE BACKGROUND
const GlobeBG = (() => {
  const LANG_PINS = {
    en: { lon: -0.1,  lat: 51.5,  label: 'English',  flag: '🇬🇧', color: '#60a5fa' },
    fr: { lon: 2.3,   lat: 48.9,  label: 'Francais', flag: '🇫🇷', color: '#f87171' },
    es: { lon: -3.7,  lat: 40.4,  label: 'Espanol',  flag: '🇪🇸', color: '#fbbf24' },
    de: { lon: 13.4,  lat: 52.5,  label: 'Deutsch',  flag: '🇩🇪', color: '#34d399' },
    pl: { lon: 21.0,  lat: 52.2,  label: 'Polski',   flag: '🇵🇱', color: '#f472b6' },
    cs: { lon: 14.4,  lat: 50.1,  label: 'Cestina',  flag: '🇨🇿', color: '#a78bfa' },
  };
  const CITY_LIGHTS = [
    [-0.1,51.5,1],[2.3,48.9,1],[13.4,52.5,0.9],[12.5,41.9,0.9],[4.9,52.4,0.8],
    [3.7,51.0,0.7],[16.4,48.2,0.8],[19.0,47.5,0.7],[23.7,37.9,0.7],[28.9,41.0,0.9],
    [30.5,50.5,0.8],[37.6,55.8,1],[24.9,60.2,0.7],[18.1,59.3,0.7],[10.7,59.9,0.7],
    [12.6,55.7,0.7],[9.2,45.5,0.8],[2.2,41.4,0.8],[21.0,52.2,0.8],[14.4,50.1,0.7],
    [17.1,48.1,0.7],[-8.6,41.2,0.7],[-9.1,38.7,0.7],[31.2,30.1,0.9],[55.3,25.2,0.9],
    [51.5,25.3,0.8],[46.7,24.7,0.9],[44.4,33.3,0.7],[36.3,33.5,0.7],[35.2,31.8,0.8],
    [39.8,21.4,0.7],[10.2,36.8,0.7],[13.2,32.9,0.6],[3.0,36.7,0.7],[-7.6,33.6,0.7],
    [77.2,28.6,1],[72.9,19.1,1],[88.4,22.6,0.9],[80.3,13.1,0.8],[121.5,31.2,1],
    [116.4,39.9,1],[126.9,37.6,0.9],[139.7,35.7,1],[103.8,1.3,0.9],[100.5,13.8,0.8],
    [106.7,10.8,0.8],[114.2,22.3,0.9],[113.5,34.8,0.8],[104.1,30.7,0.8],
    [-74.0,40.7,1],[-87.6,41.8,1],[-118.2,34.1,1],[-122.4,37.8,1],[-79.4,43.7,0.9],
    [-73.6,45.5,0.8],[-77.0,38.9,0.9],[-95.4,29.8,0.9],[-90.2,38.6,0.8],
    [-84.4,33.7,0.8],[-80.2,25.8,0.8],[-71.1,42.4,0.8],[-99.1,19.4,0.9],
    [-46.6,-23.5,1],[-43.2,-22.9,0.9],[-70.7,-33.5,0.8],[-77.0,2.9,0.7],
    [3.4,6.5,0.8],[7.5,4.0,0.7],[28.0,-26.2,0.8],[18.4,-33.9,0.8],[36.8,-1.3,0.7],
    [151.2,-33.9,0.9],[144.9,-37.8,0.8],[153.0,-27.5,0.7],[115.9,-32.0,0.7],
  ];
  const CONTINENTS = [
    { color: 'rgba(20,80,40,0.75)', pts: [[-10,36],[30,36],[35,45],[30,55],[20,60],[10,58],[0,52],[-5,44],[-10,36]] },
    { color: 'rgba(15,70,30,0.7)',  pts: [[-18,15],[52,15],[52,-35],[20,-35],[10,-25],[-18,-5],[-18,15]] },
    { color: 'rgba(15,65,30,0.7)',  pts: [[30,70],[140,70],[145,40],[130,20],[100,5],[80,10],[60,20],[40,35],[30,45],[30,70]] },
    { color: 'rgba(15,65,30,0.7)',  pts: [[-170,70],[-50,70],[-55,45],[-80,25],[-90,15],[-120,20],[-130,55],[-170,70]] },
    { color: 'rgba(15,65,30,0.65)', pts: [[-80,12],[-35,5],[-35,-55],[-70,-55],[-80,12]] },
    { color: 'rgba(15,65,30,0.65)', pts: [[114,-22],[154,-22],[154,-38],[130,-38],[114,-22]] },
  ];

  let canvas, ctx, W, H, animId;
  let rotation = 0.3, autoRotSpeed = 0.0008, tilt = 0.38;
  let hoveredLang = null, isDragging = false, lastMouseX = 0, velX = 0;
  let stars = [], _t = 0;

  function geo3D(lon, lat, r) {
    const phi = (90 - lat) * Math.PI / 180;
    const theta = (lon + 180) * Math.PI / 180;
    return { x: -r * Math.sin(phi) * Math.cos(theta), y: r * Math.cos(phi), z: r * Math.sin(phi) * Math.sin(theta) };
  }
  function rotY(p, a) { const c=Math.cos(a),s=Math.sin(a); return {x:p.x*c+p.z*s,y:p.y,z:-p.x*s+p.z*c}; }
  function rotX(p, a) { const c=Math.cos(a),s=Math.sin(a); return {x:p.x,y:p.y*c-p.z*s,z:p.y*s+p.z*c}; }
  function proj(p, cx, cy) { return {x:cx+p.x, y:cy-p.y, z:p.z}; }
  function vis(p, R) { return p.z > -R * 0.05; }
  function transform(lon, lat, R) {
    let p = geo3D(lon, lat, R);
    p = rotY(p, rotation); p = rotX(p, tilt);
    return p;
  }

  function initStars() {
    stars = Array.from({length:280}, () => ({
      x: Math.random()*W, y: Math.random()*H,
      r: Math.random()*1.4+0.2, a: Math.random()*0.85+0.1,
      tw: Math.random()*Math.PI*2, sp: Math.random()*0.015+0.003
    }));
  }

  function drawStars() {
    stars.forEach(s => {
      const a = s.a * (0.55 + 0.45 * Math.sin(s.tw + _t * s.sp));
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.fill();
    });
    const mw = ctx.createLinearGradient(W*0.55, 0, W, H*0.5);
    mw.addColorStop(0,'rgba(80,60,120,0)'); mw.addColorStop(0.5,'rgba(80,60,120,0.055)'); mw.addColorStop(1,'rgba(80,60,120,0)');
    ctx.fillStyle = mw; ctx.fillRect(0,0,W,H);
  }

  function drawGlobe(cx, cy, R) {
    ctx.save(); ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2); ctx.clip();
    const ocean = ctx.createRadialGradient(cx-R*0.3,cy-R*0.35,R*0.05,cx,cy,R);
    ocean.addColorStop(0,'#0d2a4a'); ocean.addColorStop(0.3,'#071a35');
    ocean.addColorStop(0.65,'#040e20'); ocean.addColorStop(1,'#010508');
    ctx.fillStyle = ocean; ctx.fillRect(cx-R,cy-R,R*2,R*2);

    CONTINENTS.forEach(c => {
      ctx.beginPath(); let first=true;
      c.pts.forEach(([lon,lat]) => {
        const p = transform(lon, lat, R*0.998);
        const s = proj(p, cx, cy);
        if (!vis(s,R)) { first=true; return; }
        first ? ctx.moveTo(s.x,s.y) : ctx.lineTo(s.x,s.y); first=false;
      });
      ctx.closePath(); ctx.fillStyle=c.color; ctx.fill();
      ctx.strokeStyle='rgba(40,160,80,0.22)'; ctx.lineWidth=0.6; ctx.stroke();
    });

    ctx.strokeStyle='rgba(30,100,180,0.1)'; ctx.lineWidth=0.5;
    for (let lon=-180;lon<180;lon+=30) {
      ctx.beginPath(); let f=true;
      for (let lat=-90;lat<=90;lat+=4) {
        const p=transform(lon,lat,R); const s=proj(p,cx,cy);
        if (!vis(s,R)){f=true;continue;} f?ctx.moveTo(s.x,s.y):ctx.lineTo(s.x,s.y); f=false;
      } ctx.stroke();
    }
    for (let lat=-60;lat<=60;lat+=30) {
      ctx.beginPath(); let f=true;
      for (let lon=-180;lon<=180;lon+=4) {
        const p=transform(lon,lat,R); const s=proj(p,cx,cy);
        if (!vis(s,R)){f=true;continue;} f?ctx.moveTo(s.x,s.y):ctx.lineTo(s.x,s.y); f=false;
      } ctx.stroke();
    }

    CITY_LIGHTS.forEach(([lon,lat,intensity]) => {
      const p=transform(lon,lat,R*0.999); const s=proj(p,cx,cy);
      if (!vis(s,R)) return;
      const night = Math.max(0, Math.min(1, (R*0.3 - s.z) / (R*0.8)));
      if (night < 0.05) return;
      const al = night * intensity * 0.9;
      const sz = (1.5 + intensity*2.5) * (0.5 + night*0.5);
      const g = ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,sz*3);
      g.addColorStop(0,`rgba(255,210,80,${al})`);
      g.addColorStop(0.4,`rgba(255,160,40,${al*0.5})`);
      g.addColorStop(1,'rgba(255,120,20,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(s.x,s.y,sz*3,0,Math.PI*2); ctx.fill();
    });

    const term = ctx.createRadialGradient(cx+R*0.15,cy-R*0.1,R*0.3,cx,cy,R);
    term.addColorStop(0,'rgba(0,0,0,0)'); term.addColorStop(0.55,'rgba(0,0,0,0)');
    term.addColorStop(0.75,'rgba(0,5,15,0.45)'); term.addColorStop(1,'rgba(0,5,15,0.85)');
    ctx.fillStyle=term; ctx.fillRect(cx-R,cy-R,R*2,R*2);

    const shine = ctx.createRadialGradient(cx-R*0.38,cy-R*0.4,0,cx-R*0.2,cy-R*0.2,R*0.65);
    shine.addColorStop(0,'rgba(255,255,255,0.14)'); shine.addColorStop(0.3,'rgba(200,230,255,0.06)'); shine.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=shine; ctx.fillRect(cx-R,cy-R,R*2,R*2);
    ctx.restore();

    const atm = ctx.createRadialGradient(cx,cy,R*0.94,cx,cy,R*1.18);
    atm.addColorStop(0,'rgba(30,140,255,0.22)'); atm.addColorStop(0.35,'rgba(20,100,220,0.14)');
    atm.addColorStop(0.7,'rgba(10,60,180,0.06)'); atm.addColorStop(1,'rgba(0,20,100,0)');
    ctx.fillStyle=atm; ctx.beginPath(); ctx.arc(cx,cy,R*1.18,0,Math.PI*2); ctx.fill();

    ctx.beginPath(); ctx.arc(cx,cy,R*1.04,0,Math.PI*2);
    ctx.strokeStyle='rgba(56,189,248,0.18)'; ctx.lineWidth=R*0.04; ctx.stroke();
    ctx.beginPath(); ctx.arc(cx,cy,R,0,Math.PI*2);
    ctx.strokeStyle='rgba(56,189,248,0.3)'; ctx.lineWidth=1.5; ctx.stroke();

    const bg = ctx.createRadialGradient(cx,cy,R*0.9,cx,cy,R*1.7);
    bg.addColorStop(0,'rgba(20,80,200,0.08)'); bg.addColorStop(0.5,'rgba(10,40,120,0.04)'); bg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=bg; ctx.beginPath(); ctx.arc(cx,cy,R*1.7,0,Math.PI*2); ctx.fill();
  }

  function lighten(hex, amt) {
    const n=parseInt(hex.slice(1),16);
    const r=Math.min(255,(n>>16)+Math.round(255*amt));
    const g=Math.min(255,((n>>8)&0xff)+Math.round(255*amt));
    const b=Math.min(255,(n&0xff)+Math.round(255*amt));
    return `rgb(${r},${g},${b})`;
  }

  function drawPins(cx, cy, R) {
    const pins = [];
    Object.entries(LANG_PINS).forEach(([id,info]) => {
      const p=transform(info.lon,info.lat,R); const s=proj(p,cx,cy);
      if (!vis(s,R) || s.z < R*0.08) return;
      pins.push({id,info,sx:s.x,sy:s.y,depth:(s.z+R)/(2*R)});
    });
    pins.sort((a,b)=>a.depth-b.depth);
    pins.forEach(({id,info,sx,sy,depth}) => {
      const hov=hoveredLang===id, sc=0.55+depth*0.65, al=0.45+depth*0.55;
      const pinH=32, pinR=hov?20:14;
      ctx.save(); ctx.globalAlpha=al; ctx.translate(sx,sy); ctx.scale(sc,sc);
      ctx.shadowColor=info.color; ctx.shadowBlur=hov?12:6;
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-pinH);
      ctx.strokeStyle=hov?'#fff':info.color; ctx.lineWidth=hov?2.5:1.8; ctx.stroke();
      ctx.shadowBlur=0;
      const g=ctx.createRadialGradient(-pinR*0.3,-pinH-pinR*0.3,0,0,-pinH-pinR,pinR);
      g.addColorStop(0,hov?'#ffffff':lighten(info.color,0.4)); g.addColorStop(1,info.color);
      ctx.beginPath(); ctx.arc(0,-pinH-pinR,pinR,0,Math.PI*2);
      ctx.fillStyle=g; ctx.shadowColor=info.color; ctx.shadowBlur=hov?20:10; ctx.fill();
      ctx.shadowBlur=0; ctx.strokeStyle=hov?'rgba(255,255,255,0.9)':'rgba(255,255,255,0.35)'; ctx.lineWidth=1.5; ctx.stroke();
      ctx.beginPath(); ctx.arc(0,0,3,0,Math.PI*2); ctx.fillStyle=info.color; ctx.fill();
      ctx.font=`${hov?16:12}px serif`; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.globalAlpha=1; ctx.fillText(info.flag,0,-pinH-pinR);
      if (hov) {
        const txt=info.label; ctx.font='bold 13px Cairo,sans-serif';
        const tw=ctx.measureText(txt).width+24, th=28;
        const tx=-tw/2, ty=-pinH-pinR*2-th-6;
        ctx.fillStyle='rgba(3,2,10,0.95)'; ctx.beginPath();
        if(ctx.roundRect) ctx.roundRect(tx,ty,tw,th,8); else ctx.rect(tx,ty,tw,th);
        ctx.fill(); ctx.strokeStyle=info.color; ctx.lineWidth=1.5; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-6,ty+th); ctx.lineTo(6,ty+th); ctx.lineTo(0,ty+th+6);
        ctx.closePath(); ctx.fillStyle=info.color; ctx.fill();
        ctx.fillStyle='#fff'; ctx.font='bold 13px Cairo,sans-serif';
        ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(txt,0,ty+th/2);
      }
      ctx.restore();
    });
  }

  function hitTest(mx, my, cx, cy, R) {
    let hit=null, best=35;
    Object.entries(LANG_PINS).forEach(([id,info]) => {
      const p=transform(info.lon,info.lat,R); const s=proj(p,cx,cy);
      if (!vis(s,R)||s.z<R*0.08) return;
      const depth=(s.z+R)/(2*R), sc=0.55+depth*0.65;
      const py=s.y-(32+14)*sc;
      const d=Math.hypot(mx-s.x,my-py);
      if (d<best){best=d;hit=id;}
    });
    return hit;
  }

  function getR() { return Math.min(W,H)*(W<768?0.68:0.58); }

  function loop() {
    _t++;
    if (!isDragging) { velX*=0.96; rotation+=autoRotSpeed+velX; }
    const cx=W/2, cy=H/2, R=getR();
    ctx.fillStyle='#03020a'; ctx.fillRect(0,0,W,H);
    drawStars(); drawGlobe(cx,cy,R); drawPins(cx,cy,R);
    animId=requestAnimationFrame(loop);
  }

  function resize() {
    W=canvas.width=window.innerWidth; H=canvas.height=window.innerHeight; initStars();
  }

  function bindEvents() {
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', e => {
      if (isDragging) {
        const dx=e.clientX-lastMouseX; velX=dx*0.004; rotation+=dx*0.004; lastMouseX=e.clientX;
      } else {
        const hit=hitTest(e.clientX,e.clientY,W/2,H/2,getR());
        hoveredLang=hit; canvas.style.cursor=hit?'pointer':'grab';
      }
    });
    canvas.addEventListener('mousedown', e => {
      isDragging=true; lastMouseX=e.clientX; velX=0; canvas.style.cursor='grabbing';
    });
    window.addEventListener('mouseup', () => {
      isDragging=false; canvas.style.cursor=hoveredLang?'pointer':'grab';
    });
    canvas.addEventListener('click', e => {
      const hit=hitTest(e.clientX,e.clientY,W/2,H/2,getR());
      if (hit && typeof Router!=='undefined') Router.navigate('language/'+hit);
    });
    canvas.addEventListener('touchstart', e => {
      isDragging=true; lastMouseX=e.touches[0].clientX; velX=0;
    },{passive:true});
    canvas.addEventListener('touchmove', e => {
      if (!isDragging) return;
      const dx=e.touches[0].clientX-lastMouseX; velX=dx*0.004; rotation+=dx*0.004; lastMouseX=e.touches[0].clientX;
    },{passive:true});
    canvas.addEventListener('touchend', ()=>{isDragging=false;});
  }

  function init() {
    canvas=document.getElementById('bg-canvas');
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches){canvas.style.display='none';return;}
    ctx=canvas.getContext('2d'); resize(); bindEvents(); loop();
  }

  function destroy() { if(animId) cancelAnimationFrame(animId); }
  return {init,destroy};
})();
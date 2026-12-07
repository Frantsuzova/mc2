(()=>{
  const q=(s,r=document)=>r.querySelector(s);
  const qa=(s,r=document)=>Array.from(r.querySelectorAll(s));

  /* --------- animated details / smoother accordions --------- */
  /* --------- Mayakovsky mobile ordering --------- */
  const mayaStrip = q('.maya-strip');
  if(mayaStrip){
    const current = qa('img', mayaStrip).map(img=>img.getAttribute('src'));
    const desktopOrder = (mayaStrip.dataset.desktopOrder || current.join('|')).split('|').filter(Boolean);
    const mobileOrder = (mayaStrip.dataset.mobileOrder || desktopOrder.join('|')).split('|').filter(Boolean);
    const nodes = Object.fromEntries(qa('img', mayaStrip).map(img=>[img.getAttribute('src'), img]));
    let lastMode = '';
    const reorderMaya = ()=>{
      const mobile = matchMedia('(max-width: 720px)').matches;
      const mode = mobile ? 'mobile' : 'desktop';
      if(mode === lastMode) return;
      lastMode = mode;
      const order = mobile ? mobileOrder : desktopOrder;
      order.forEach(src=>{ if(nodes[src]) mayaStrip.appendChild(nodes[src]); });
      const count = q('.maya-count');
      if(count) count.textContent = `${1} / ${order.length}`;
    };
    reorderMaya();
    addEventListener('resize', reorderMaya, {passive:true});
  }

  /* --------- enhanced idle waveform for all audios --------- */
  const hashSeed = str => Array.from(str).reduce((acc,ch)=>acc*33 + ch.charCodeAt(0), 5381) >>> 0;
  const makeBars = key => {
    let seed = hashSeed(key || 'wave');
    const bars = [];
    for(let i=0;i<140;i++){
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const v = 0.15 + ((seed / 4294967295) ** 1.9) * 0.85;
      bars.push(v);
    }
    return bars;
  };
  const drawBars = (canvas, bars, progress, colorA, colorB)=>{
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0,0,w,h);
    const mid = h/2;
    const step = w / bars.length;
    bars.forEach((v, i)=>{
      const x = i * step + step/2;
      const amp = Math.max(3, v * h * .36);
      ctx.strokeStyle = (i / (bars.length - 1)) <= progress ? colorA : colorB;
      ctx.lineWidth = Math.max(1.4, step * .45);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, mid - amp);
      ctx.lineTo(x, mid + amp);
      ctx.stroke();
    });
  };
  qa('.audio').forEach(audioFigure=>{
    const audio = q('audio', audioFigure);
    const canvas = q('canvas', audioFigure);
    const range = q('input[type="range"]', audioFigure);
    const clock = q('.clock', audioFigure);
    if(!audio || !canvas) return;
    const key = audio.getAttribute('src') || audioFigure.dataset.file || 'audio';
    const bars = makeBars(key);
    const refresh = ()=>{
      const progress = audio.duration ? audio.currentTime / audio.duration : 0;
      drawBars(canvas, bars, progress, '#e4b77e', '#9cac9f');
      if(clock){
        const time = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
        clock.textContent = Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0');
      }
      if(range) range.value = audio.duration ? Math.round(progress * 1000) : 0;
    };
    ['loadedmetadata','timeupdate','play','pause','ended','seeked'].forEach(ev=>audio.addEventListener(ev, refresh));
    refresh();
  });

  /* --------- philharmonic drift / Paris veil motion ---------- */
  let ticking = false;
  const updateMotion = ()=>{
    ticking = false;
    const ph = q('.philh-transition');
    if(ph){
      const r = ph.getBoundingClientRect();
      const v = Math.max(0, Math.min(1, (innerHeight - r.top) / (innerHeight + r.height)));
      ph.style.setProperty('--philhZoom', String(1.02 + v * .09));
      ph.style.setProperty('--philhY', `${(0.5 - v) * 18}px`);
    }
  };
  addEventListener('scroll', ()=>{
    if(!ticking){ ticking = true; requestAnimationFrame(updateMotion); }
  }, {passive:true});
  updateMotion();
})();

try {
/* inline JS */
(()=>{const q=(x,r=document)=>r.querySelector(x),qa=(x,r=document)=>[...r.querySelectorAll(x)];let enabled=false;const all=qa('audio,video');const toggle=q('#sound');function setSound(v){enabled=v;toggle.textContent=v?'Звук включён':'Включить звук';if(!v)all.forEach(m=>m.pause());}toggle.onclick=()=>setSound(!enabled);qa('.audio').forEach(f=>{let m=q('audio',f),b=q('.play',f),r=q('input',f),c=q('canvas',f),ctx=c.getContext('2d'),status=q('.audio-status',f),clock=q('.clock',f);function draw(){let w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.strokeStyle=getComputedStyle(f).color;ctx.globalAlpha=.5;ctx.beginPath();ctx.moveTo(0,h/2);ctx.lineTo(w,h/2);ctx.stroke();ctx.globalAlpha=1;}draw();m.addEventListener('loadedmetadata',()=>{status.textContent='';});m.addEventListener('error',()=>status.textContent='Файл пока не добавлен');b.onclick=()=>{if(m.paused){if(!enabled)setSound(true);m.play().catch(()=>status.textContent='Файл пока не добавлен или недоступен')}else m.pause()};m.onplay=()=>{b.dataset.playing='true'};m.onpause=()=>{b.dataset.playing='false'};m.ontimeupdate=()=>{r.value=m.duration?1000*m.currentTime/m.duration:0;clock.textContent=Math.floor(m.currentTime/60)+':'+String(Math.floor(m.currentTime%60)).padStart(2,'0')};r.oninput=()=>{if(Number.isFinite(m.duration))m.currentTime=m.duration*r.value/1000};let ac,an,src; m.addEventListener('play',()=>{try{if(location.protocol==='file:')return;if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();an=ac.createAnalyser();src=ac.createMediaElementSource(m);src.connect(an);an.connect(ac.destination)}ac.resume();let data=new Uint8Array(an.fftSize);function tick(){if(m.paused)return;an.getByteTimeDomainData(data);ctx.clearRect(0,0,c.width,c.height);ctx.strokeStyle=getComputedStyle(f).color;ctx.beginPath();data.forEach((v,i)=>{let x=i*c.width/(data.length-1),y=v/255*c.height;i?ctx.lineTo(x,y):ctx.moveTo(x,y)});ctx.stroke();requestAnimationFrame(tick)}tick()}catch(e){}});});let current=0;function select(i){current=Math.max(0,Math.min(qa("[data-stop]").length-1,i));qa('[data-stop]').forEach(x=>x.hidden=+x.dataset.stop!==current);qa('[data-point]').forEach(x=>x.classList.toggle('active',+x.dataset.point===current));if(q('#prev'))q('#prev').disabled=current===0;if(q('#next'))q('#next').disabled=current===qa("[data-stop]").length-1;all.filter(x=>x.closest('[hidden]')).forEach(x=>x.pause());}qa('[data-point]').forEach(x=>x.onclick=()=>select(+x.dataset.point));if(q('#prev'))q('#prev').onclick=()=>select(current-1);if(q('#next'))q('#next').onclick=()=>select(current+1);select(0);if('IntersectionObserver'in window){let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}),{threshold:.08});qa('.reveal').forEach(x=>io.observe(x))}let pending=false;function update(){pending=false;q('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';qa('.portal').forEach(p=>{let r=p.getBoundingClientRect(),v=Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight+r.height)));p.style.setProperty('--zoom',1+.18*v);p.style.setProperty('--light',.55+.45*Math.sin(v*Math.PI/2))});}window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(update)}},{passive:true});update();})();
} catch (error) { console.error("Promenade / module 1:", error); }

try {
/* inline JS */
(()=>{const vals=[0.041200000792741776, 0.02590000070631504, 0.015200000256299973, 0.06560000032186508, 0.053300000727176666, 0.03550000116229057, 0.040300000458955765, 0.054499998688697815, 0.11169999837875366, 0.2630000114440918, 0.3637000024318695, 0.399399995803833, 0.5776000022888184, 0.288100004196167, 0.14990000426769257, 0.5126000046730042, 0.36329999566078186, 0.25209999084472656, 0.11890000104904175, 0.06970000267028809, 0.2924000024795532, 0.17730000615119934, 0.12120000272989273, 0.2858000099658966, 0.4422000050544739, 0.320499986410141, 0.1914999932050705, 0.13009999692440033, 0.07029999792575836, 0.0869000032544136, 0.09860000014305115, 0.12790000438690186, 0.0934000015258789, 0.14980000257492065, 0.10869999974966049, 0.0812000036239624, 0.06549999862909317, 0.057500001043081284, 0.06319999694824219, 0.07240000367164612, 0.06369999796152115, 0.06719999760389328, 0.07410000264644623, 0.0885000005364418, 0.1800999939441681, 0.20319999754428864, 0.2732999920845032, 0.28439998626708984, 0.272599995136261, 0.1451999992132187, 0.1664000004529953, 0.16769999265670776, 0.13230000436306, 0.10050000250339508, 0.09019999951124191, 0.07940000295639038, 0.05689999833703041, 0.10459999740123749, 0.14180000126361847, 0.2989000082015991, 0.29089999198913574, 0.6116999983787537, 0.5480999946594238, 0.16060000658035278, 0.2354000061750412, 0.19020000100135803, 0.11540000140666962, 0.5590000152587891, 0.423799991607666, 0.2215999960899353, 0.17960000038146973, 0.14589999616146088, 0.2160000056028366, 0.3124000132083893, 0.3402000069618225, 0.21150000393390656, 0.2029999941587448, 0.19470000267028809, 0.2240000069141388, 0.2953999936580658, 0.26579999923706055, 0.35749998688697815, 0.3709999918937683, 0.27889999747276306, 0.38179999589920044, 0.35690000653266907, 0.26179999113082886, 0.2522999942302704, 0.27160000801086426, 0.335099995136261, 0.3127000033855438, 0.24940000474452972, 0.20759999752044678, 0.23749999701976776, 0.33959999680519104, 0.5633000135421753, 0.3725000023841858, 0.1746000051498413, 0.8914999961853027, 1.0, 0.7148000001907349, 0.39500001072883606, 0.26499998569488525, 0.15469999611377716, 0.09269999712705612, 0.09480000287294388, 0.16869999468326569, 0.22589999437332153, 0.2957000136375427, 0.19380000233650208, 0.21960000693798065, 0.25429999828338623, 0.3043999969959259, 0.3467000126838684, 0.36899998784065247, 0.24130000174045563, 0.3817000091075897, 0.4620000123977661, 0.38179999589920044, 0.3792000114917755, 0.23849999904632568, 0.550599992275238, 0.3447999954223633, 0.2459000051021576, 0.263700008392334, 0.24560000002384186, 0.43320000171661377, 0.313400000333786, 0.2935999929904938, 0.2777000069618225, 0.2727999985218048, 0.2062000036239624, 0.19009999930858612, 0.25119999051094055, 0.20059999823570251, 0.09520000219345093, 0.12489999830722809, 0.15809999406337738, 0.2257000058889389, 0.2921999990940094, 0.33180001378059387, 0.24220000207424164, 0.27079999446868896, 0.48809999227523804, 0.27790001034736633, 0.18400000035762787, 0.34060001373291016, 0.5038999915122986, 0.29030001163482666, 0.12160000205039978, 0.08020000159740448, 0.22290000319480896, 0.2919999957084656, 0.32030001282691956, 0.34619998931884766, 0.7716000080108643, 0.5317999720573425, 0.23170000314712524, 0.13269999623298645, 0.10239999741315842, 0.09960000216960907, 0.1014999970793724, 0.0934000015258789, 0.08479999750852585, 0.12080000340938568, 0.07819999754428864, 0.21780000627040863, 0.2574999928474426, 0.23029999434947968, 0.11729999631643295, 0.11069999635219574, 0.1039000004529953, 0.10719999670982361, 0.14550000429153442, 0.11330000311136246, 0.12559999525547028, 0.09350000321865082, 0.10909999907016754, 0.0754999965429306, 0.05660000070929527, 0.04690000042319298, 0.05339999869465828, 0.09560000151395798, 0.12520000338554382, 0.13920000195503235, 0.13590000569820404, 0.09950000047683716, 0.06599999964237213, 0.06859999895095825, 0.061000000685453415, 0.06019999831914902, 0.05779999867081642, 0.20110000669956207, 0.17730000615119934, 0.14069999754428864, 0.4934999942779541, 0.5777000188827515, 0.4357999861240387, 0.25130000710487366, 0.1234000027179718, 0.6657000184059143, 0.4799000024795532, 0.2345999926328659, 0.13439999520778656, 0.5054000020027161, 0.43059998750686646, 0.31209999322891235, 0.12240000069141388, 0.06629999727010727, 0.09549999982118607, 0.2549999952316284, 0.31189998984336853, 0.3066999912261963, 0.24210000038146973, 0.08990000188350677, 0.08259999752044678, 0.20800000429153442, 0.31029999256134033, 0.2775999903678894, 0.3555999994277954, 0.12700000405311584, 0.08269999921321869, 0.05719999969005585, 0.05220000073313713, 0.04639999940991402, 0.050200000405311584, 0.04910000041127205, 0.04230000078678131, 0.04989999905228615, 0.04479999840259552, 0.13050000369548798, 0.1005999967455864, 0.14820000529289246, 0.14429999887943268, 0.11289999634027481, 0.06379999965429306, 0.08340000361204147, 0.09669999778270721, 0.12120000272989273, 0.0908999964594841];const f=document.querySelector('[data-file="sphinx_contact.mp3"]');const m=f.querySelector('audio'),c=f.querySelector('canvas'),ctx=c.getContext('2d');function wave(){const w=c.width,h=c.height;ctx.clearRect(0,0,w,h);const progress=m.duration?m.currentTime/m.duration:0;vals.forEach((v,i)=>{const x=i*w/vals.length,amp=Math.max(1,Math.pow(v,.65)*h*.46);ctx.strokeStyle=i/vals.length<=progress?'#e4b77e':'#a9b5ad';ctx.beginPath();ctx.moveTo(x,h/2-amp);ctx.lineTo(x,h/2+amp);ctx.stroke()})}m.addEventListener('timeupdate',wave);m.addEventListener('loadedmetadata',wave);wave();const chapters=[...document.querySelectorAll('.chapter')],nav=[...document.querySelectorAll('[data-chapter]')];let busy=false;const clamp=x=>Math.min(1,Math.max(0,x));function update(){busy=false;let i=-1;chapters.forEach((c,j)=>{if(c.getBoundingClientRect().top<innerHeight*.35)i=j});nav.forEach((n,j)=>{n.classList.toggle('active',i===j);if(i===j)n.setAttribute('aria-current','location');else n.removeAttribute('aria-current')});document.querySelector('.nav-track i').style.width=Math.max(0,i/5*100)+'%';document.querySelectorAll('.water-scene,.nevsky-montage,.mist-passage').forEach(el=>{const r=el.getBoundingClientRect(),v=clamp((innerHeight-r.top)/(innerHeight+r.height));el.style.setProperty('--waterzoom',1+.65*v);el.style.setProperty('--filmzoom',1+.12*v);el.style.setProperty('--emerge',clamp((v-.18)*1.8));el.style.setProperty('--fog',1-clamp((v-.12)*1.5));el.style.setProperty('--year',Math.sin(v*Math.PI)*.8)})}addEventListener('scroll',()=>{if(!busy){busy=true;requestAnimationFrame(update)}},{passive:true});update()})();
} catch (error) { console.error("Promenade / module 2:", error); }

try {
/* inline JS */

(()=>{const hero=document.querySelector('.hero'),line=hero.querySelector('.hero-line svg'),path=line.querySelector('path'),portrait=hero.querySelector('.silhouette'),word=hero.querySelector('h2');function layout(){const h=hero.getBoundingClientRect(),p=portrait.getBoundingClientRect(),w=word.getBoundingClientRect();const ih=portrait.naturalHeight||1,iw=portrait.naturalWidth||1,k=Math.min(p.width/iw,p.height/ih),left=p.left-h.left+(p.width-iw*k)/2,top=p.top-h.top+(p.height-ih*k)/2;const x=left+iw*k*.54,y=top+ih*k*.20;const ex=w.left-h.left+8,ey=w.bottom-h.top-4;line.setAttribute('viewBox',`0 0 ${h.width} ${h.height}`);path.setAttribute('d',`M ${x} ${y} C ${x-150} ${y+45}, ${x-95} ${ey+35}, ${x-300} ${ey} S ${ex+190} ${ey}, ${ex} ${ey}`)}portrait.addEventListener('load',layout);addEventListener('resize',layout);layout();const clamp=v=>Math.max(0,Math.min(1,v));const water=document.querySelector('.water-scene .surface'),mist=document.querySelector('.mist-passage'),frames=[...document.querySelectorAll('.nevsky-montage figure')];let raf=0;function update(){raf=0;const r=water.getBoundingClientRect();let visible=clamp(Math.min(r.bottom,innerHeight)-Math.max(r.top,70))/Math.min(r.height,innerHeight);let center=clamp(1-Math.abs(r.top+r.height/2-innerHeight*.52)/(innerHeight*.65));water.style.setProperty('--visiblezoom',1+.18*center*clamp(visible*2));let m=mist.getBoundingClientRect(),v=clamp((innerHeight-m.top)/(innerHeight+m.height));mist.style.setProperty('--dateopacity',clamp((v-.18)*3));mist.style.setProperty('--dateblur',(1-clamp((v-.18)*3))*18+'px');mist.style.setProperty('--dateoffset',(1-v)*25+'px');frames.forEach(f=>{let r=f.getBoundingClientRect(),v=clamp(1-Math.abs(r.top+r.height/2-innerHeight*.5)/innerHeight);f.style.setProperty('--cinemazoom',1+.055*v)})}function schedule(){if(!raf)raf=requestAnimationFrame(update)}addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);update();const shutter=new Audio('assets/sfx_shutter_nevsky.wav');shutter.volume=.35;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;let queue=Promise.resolve();if('IntersectionObserver'in window){const obs=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;obs.unobserve(e.target);queue=queue.then(()=>new Promise(resolve=>{setTimeout(()=>{if(e.target.getBoundingClientRect().bottom<0||e.target.getBoundingClientRect().top>innerHeight)return;if(!reduced)e.target.classList.add('shot');if(document.querySelector('#sound').textContent.trim()==='Звук включён'){shutter.currentTime=0;shutter.play().catch(()=>{})}},850);setTimeout(resolve,1400)}))}),{threshold:.45});frames.forEach(f=>obs.observe(f))}})();

} catch (error) { console.error("Promenade / module 3:", error); }

try {
/* inline JS */
(()=>{const q=x=>document.querySelector(x),qa=x=>[...document.querySelectorAll(x)],clamp=x=>Math.max(0,Math.min(1,x));const links=qa('[data-chapter]'),sections=links.map(a=>q(a.hash));function progress(){let y=scrollY+innerHeight*.3;let starts=sections.map(s=>s.getBoundingClientRect().top+scrollY);let i=starts.reduce((n,v,j)=>v<=y?j:n,-1);links.forEach((a,j)=>{a.classList.toggle('active',j===i);if(j===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});let frac=i<0?0:i===starts.length-1?1:(i+clamp((y-starts[i])/(starts[i+1]-starts[i])))/(starts.length-1);q('.nav-track i').style.width=frac*100+'%';const mist=q('.mist-passage'),r=mist.getBoundingClientRect(),v=clamp((innerHeight-r.top)/(innerHeight*.7));mist.style.setProperty('--dateopacity',v);mist.style.setProperty('--dateblur',(1-v)*12+'px');}addEventListener('scroll',()=>requestAnimationFrame(progress),{passive:true});addEventListener('resize',progress);progress();const letter=q('.ink-paper img');if(letter&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let stage=document.createElement('div');stage.className='ink-stage';letter.parentNode.insertBefore(stage,letter);stage.append(letter);let cuts=[0,30,48,65,80,100];let rows=cuts.slice(0,-1).map((v,i)=>{let row=letter.cloneNode();row.className='ink-row';row.alt='';row.style.setProperty('--top',v+'%');row.style.setProperty('--bottom',(100-cuts[i+1])+'%');row.style.setProperty('--reveal','0%');stage.append(row);return row});let obs=new IntersectionObserver(es=>{if(es[0].isIntersecting){obs.disconnect();rows.forEach((row,i)=>{row.style.transition='mask-image 1s';setTimeout(()=>{let start=performance.now();function tick(t){let p=clamp((t-start)/1100);row.style.setProperty('--reveal',p*100+'%');if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)},i*1050)})}},{threshold:.4});obs.observe(stage)}})();
} catch (error) { console.error("Promenade / module 4:", error); }

try {
/* inline JS */

(()=>{const q=s=>document.querySelector(s),cl=x=>Math.max(0,Math.min(1,x));const mist=q('.mist-passage'),water=q('.water-scene .surface');let raf=0;function frame(){raf=0;if(mist){const r=mist.getBoundingClientRect(),v=cl((innerHeight*.9-r.top)/(innerHeight*.65));mist.style.setProperty('--v11-date-blur',18*(1-v)+'px');mist.style.setProperty('--v11-date-opacity',v);mist.style.setProperty('--v11-date-y',12*(1-v)+'px')}if(water){const r=water.getBoundingClientRect(),v=cl((innerHeight*.92-r.top)/Math.min(r.height,innerHeight*.7));water.style.setProperty('--v11-water',1+.17*v)}}function tick(){if(!raf)raf=requestAnimationFrame(frame)}addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);frame();
const buttons=[...document.querySelectorAll('.score [data-point]')],stops=[...document.querySelectorAll('.stop')],status=q('#map-status'),toolbar=q('.map-toolbar'),canvas=q('#map-canvas');
const points=stops.map(s=>({name:s.querySelector('h3').textContent,coord:s.querySelector('.stop-coords').textContent.split(',').map(Number).reverse()}));
const active=()=>Math.max(0,buttons.findIndex(b=>b.classList.contains('active')));
function external(){const p=points[active()];q('#map-external').href='https://yandex.ru/maps/?ll='+p.coord.join('%2C')+'&z=16&pt='+p.coord.join('%2C')+',pm2rdm'}external();new MutationObserver(external).observe(q('.score'),{subtree:true,attributes:true,attributeFilter:['class']});
toolbar.hidden=true;
const key=window.PROMENADE_YMAP_KEY, initial={center:[30.3122,59.9392],zoom:13.45};
let map=null,loading=false,attempt=0,loader=null,userMarker=null,zoom=initial.zoom;
let softTimer,hardTimer,retryTimer,autoRetries=0,needsReload=false;
const message=status.querySelector('.map-load-message');
const retry=status.querySelector('.map-retry');
const locate=document.createElement('button');locate.type='button';locate.dataset.mapAction='locate';locate.className='map-locate';locate.setAttribute('aria-label','Моё местоположение');locate.title='Моё местоположение';locate.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/></svg>';toolbar.append(locate);
const notice=document.createElement('div');notice.className='map-notice';notice.setAttribute('role','status');notice.hidden=true;canvas.parentElement.append(notice);let noticeTimer;function inform(text){notice.textContent=text;notice.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>notice.hidden=true,6500)}
function clearMapTimers(){clearTimeout(softTimer);clearTimeout(hardTimer);clearTimeout(retryTimer)}
function fail(err,id,phase){if(id!==attempt)return;clearMapTimers();loading=false;attempt++;if(loader){loader.remove();loader=null}if(map){try{map.destroy()}catch(_){}map=null}canvas.replaceChildren();toolbar.hidden=true;status.hidden=false;status.removeAttribute('aria-busy');message.textContent='Карта пока не загрузилась. Все остановки доступны ниже.';retry.hidden=false;needsReload=!!window.ymaps3;retry.textContent=needsReload?'Обновить страницу':'Повторить загрузку';console.warn('Promenade / Yandex Maps / '+phase,err);if(!needsReload&&key&&autoRetries<1&&navigator.onLine!==false){autoRetries++;retryTimer=setTimeout(loadMap,2000)}}
async function loadMap(){if(loading||map)return;clearMapTimers();if(needsReload){location.reload();return}const id=++attempt;loading=true;status.hidden=false;status.setAttribute('aria-busy','true');retry.hidden=true;retry.textContent='Повторить загрузку';message.textContent='Загружаем карту. Вы уже можете выбрать остановку ниже.';if(!key){fail(new Error('Нет ключа JavaScript API'),id,'config');return}let phase='script';
// A slow request is not a failed request: do not destroy a late-loading SDK.
softTimer=setTimeout(()=>{if(id!==attempt||!loading)return;message.textContent='Карта загружается дольше обычного. Можно продолжить прогулку по остановкам.'},12000);
hardTimer=setTimeout(()=>{if(id!==attempt||!loading)return;message.textContent='Карта пока не загрузилась. Можно продолжить прогулку или обновить страницу.';retry.textContent='Обновить страницу';retry.hidden=false;console.warn('Promenade / Yandex Maps / waiting',phase)},60000);
try{
 if(!window.ymaps3){await new Promise((resolve,reject)=>{loader=document.createElement('script');loader.src='https://api-maps.yandex.ru/v3/?apikey='+encodeURIComponent(key)+'&lang=ru_RU';loader.referrerPolicy='strict-origin-when-cross-origin';loader.onload=resolve;loader.onerror=()=>reject(new Error('Не удалось получить JavaScript API'));document.head.append(loader)})}
 phase='ready';if(!window.ymaps3?.ready)throw new Error('JavaScript API не предоставил ymaps3.ready');await window.ymaps3.ready;if(id!==attempt)return;
 phase='render';
 const {YMap,YMapDefaultSchemeLayer,YMapDefaultFeaturesLayer,YMapMarker}=window.ymaps3;
 map=new YMap(canvas,{location:initial,mode:'vector',behaviors:['drag','pinchZoom','dblClick']});
 const style=(tags,elements,color)=>({tags:{any:tags},elements,stylers:[{color}]});
 map.addChild(new YMapDefaultSchemeLayer({customization:[{elements:'label',stylers:[{visibility:'off'}]},style(['land','urban_area','landcover','park'],'geometry','#455752'),style(['water'],'geometry','#e9e3d4'),style(['building'],'geometry','#51635d'),style(['road','path'],'geometry.fill','#b6bbaf'),style(['road','path'],'geometry.outline','#5d7069'),{tags:{any:['poi','transit','address']},stylers:[{visibility:'off'}]}]}));map.addChild(new YMapDefaultFeaturesLayer());
 const pins=points.map((p,i)=>{const el=document.createElement('button');el.className='map-pin v13-pin v14-pin v15-pin';el.type='button';el.setAttribute('aria-label',p.name);el.innerHTML='<i>'+String(i+1).padStart(2,'0')+'</i>';el.title=p.name;el.onclick=()=>buttons[i].click();map.addChild(new YMapMarker({coordinates:p.coord},el));return el});
 let previous=-1;function sync(){let i=active();pins.forEach((p,j)=>p.classList.toggle('active',i===j));if(previous!==-1&&previous!==i){zoom=15;map.setLocation({center:points[i].coord,zoom,duration:1050})}previous=i}new MutationObserver(sync).observe(q('.score'),{subtree:true,attributes:true,attributeFilter:['class']});sync();clearMapTimers();toolbar.hidden=false;status.hidden=true;status.removeAttribute('aria-busy');loading=false;
 toolbar.onclick=e=>{let a=e.target.closest('button')?.dataset.mapAction;if(!a)return;if(a==='locate'){if(!navigator.geolocation||!window.isSecureContext){inform('Геолокация доступна только в безопасном контексте HTTPS.');return}locate.disabled=true;inform('Определяем местоположение…');navigator.geolocation.getCurrentPosition(pos=>{locate.disabled=false;const coord=[pos.coords.longitude,pos.coords.latitude];if(!userMarker){const dot=document.createElement('div');dot.className='map-user-dot';dot.title='Вы здесь';dot.setAttribute('aria-label','Вы здесь');userMarker=new YMapMarker({coordinates:coord,zIndex:1000},dot);map.addChild(userMarker)}else userMarker.update({coordinates:coord});zoom=15;map.setLocation({center:coord,zoom,duration:800});inform('Ваше местоположение на карте')},err=>{locate.disabled=false;inform(err.code===1?'Разрешите доступ к геопозиции в настройках браузера.':'Не удалось определить местоположение. Попробуйте ещё раз.')},{enableHighAccuracy:false,timeout:15000,maximumAge:30000});return}if(a==='reset'){zoom=initial.zoom;map.setLocation({...initial,duration:1100})}else{zoom=Math.min(19,Math.max(10,zoom+(a==='in'?1:-1)));map.setLocation({zoom,duration:520})}};
 }catch(e){fail(e,id,phase)}}
retry.onclick=()=>{if(loading||needsReload){location.reload();return}autoRetries=0;loadMap()};
// Initialize when the map approaches the viewport, including on mobile and slow connections.
if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();loadMap()}},{rootMargin:'1800px 0px'});io.observe(q('#city-map'))}else loadMap();
window.addEventListener('online',()=>{if(!map&&!loading&&!needsReload&&!retry.hidden){autoRetries=0;loadMap()}});
})();
} catch (error) { console.error("Promenade / module 5:", error); }

try {
/* v18.js */
(()=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
qa('details.archive,details.newspaper').forEach(d=>{const summary=d.querySelector('summary');if(!summary)return;const b=document.createElement('button');b.type='button';b.className='collapse-end';b.textContent='Свернуть';d.append(b);let busy=false;function toggle(open,fromEnd=false){if(busy||d.open===open)return;busy=true;const h=d.offsetHeight;const top=d.getBoundingClientRect().top;d.style.overflow='hidden';d.style.height=h+'px';if(open)d.open=true;const target=open?d.scrollHeight:summary.offsetHeight+parseFloat(getComputedStyle(d).paddingTop)+parseFloat(getComputedStyle(d).paddingBottom)+parseFloat(getComputedStyle(d).borderTopWidth)+parseFloat(getComputedStyle(d).borderBottomWidth);if(fromEnd&&top<70)window.scrollTo({top:scrollY+top-90,behavior:'smooth'});const a=d.animate([{height:h+'px'},{height:target+'px'}],{duration:reduce?0:600,easing:'cubic-bezier(.25,.7,.25,1)',fill:'forwards'});a.onfinish=()=>{d.open=open;d.style.height='';d.style.overflow='';a.cancel();busy=false}}summary.addEventListener('click',e=>{e.preventDefault();toggle(!d.open)});b.onclick=()=>toggle(false,true)});
const sound=q('#sound');let current=null,scheduled=false;const played=new WeakSet();const media=()=>qa('audio,video');const visible=m=>{if(m.closest('[hidden]')||m.closest('.drawer-shut .stops'))return false;const r=(m.closest('figure')||m).getBoundingClientRect();return r.height>0&&r.top<innerHeight*.75&&r.bottom>innerHeight*.25};const enabled=()=>sound.textContent.includes('включён');function update(){scheduled=false;if(!enabled())return;if(current&&!visible(current)){current.pause();current=null}if(current&&!current.paused)return;const next=media().filter(m=>visible(m)&&!played.has(m)&&!m.error).sort((a,b)=>Math.abs((a.closest('figure')||a).getBoundingClientRect().top-innerHeight*.3)-Math.abs((b.closest('figure')||b).getBoundingClientRect().top-innerHeight*.3))[0];if(next){played.add(next);next.play().catch(()=>{played.delete(next)})}}function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}document.addEventListener('play',e=>{if(!e.target.matches('audio,video'))return;const m=e.target;played.add(m);current=m;media().forEach(n=>{if(n!==m)n.pause()})},true);sound.addEventListener('click',()=>{if(!enabled()){media().forEach(m=>m.pause());current=null}else schedule()});addEventListener('scroll',schedule,{passive:true});document.addEventListener('scroll',schedule,true);document.addEventListener('click',schedule);new MutationObserver(schedule).observe(q('.map-stage'),{subtree:true,attributes:true,attributeFilter:['hidden','class'],childList:true});schedule();
})();

(()=>{const el=document.querySelector('.ink18');if(!el)return;const rows=[...el.querySelectorAll('.ink18-row')];const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;function show(){rows.forEach((r,i)=>{r.style.setProperty('opacity','.28','important');r.style.setProperty('clip-path','inset(var(--top) 0 var(--bottom) 0)','important');r.style.setProperty('animation','none','important')})}if(reduce){show();return}const io=new IntersectionObserver(es=>{if(!es.some(e=>e.isIntersecting))return;io.disconnect();const start=performance.now();function frame(now){let done=true;rows.forEach((r,i)=>{const p=Math.max(0,Math.min(1,(now-start-i*900)/2000));if(p<1)done=false;const v=p*p*(3-2*p);r.style.setProperty('animation','none','important');r.style.setProperty('opacity',String(.28*v),'important');r.style.setProperty('clip-path',`inset(var(--top) ${100*(1-v)}% var(--bottom) 0)`,'important')});if(!done)requestAnimationFrame(frame)}requestAnimationFrame(frame)},{threshold:.05});io.observe(el)})();

} catch (error) { console.error("Promenade / module 6:", error); }

try {
/* inline JS */
(()=>{const q=(x,r=document)=>r.querySelector(x),qa=(x,r=document)=>[...r.querySelectorAll(x)];const buttons=qa('.score [data-point]');const pins=qa('[data-pin]');pins.forEach(pin=>{pin.onclick=()=>{const target=q(`.score [data-point="${pin.dataset.pin}"]`);if(target)target.click()};pin.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin.click()}}});function sync(){let i=buttons.findIndex(b=>b.classList.contains('active'));pins.forEach((pin,j)=>{pin.classList.toggle('active',i===j);pin.setAttribute('aria-pressed',String(i===j))});buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}const score=q('.score');if(score)new MutationObserver(sync).observe(score,{subtree:true,attributes:true,attributeFilter:['class']});if(buttons.length&&!buttons.some(b=>b.classList.contains('active')))buttons[0].click();sync();const lb=q('#image-lightbox');if(lb){const im=q('.lightbox-image',lb);qa('.inspect-trigger').forEach(b=>b.onclick=()=>{im.src=b.dataset.src;q('.lightbox-caption',lb).textContent=b.dataset.caption;lb.hidden=false;q('.lightbox-close',lb).focus()});const close=()=>{lb.hidden=true};q('.lightbox-close',lb).onclick=close;lb.onclick=e=>{if(e.target===lb)close()};addEventListener('keydown',e=>{if(e.key==='Escape')close()})}const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add('developed');if(e.target.classList.contains('sphinx-develop')&&q('#sound').textContent.includes('включён')){let a=new Audio('assets/shutter_short.wav');a.play().catch(()=>{})}}),{threshold:.35});qa('.develop-photo').forEach(f=>{f.classList.add('fx-ready');io.observe(f)})}})();
} catch (error) { console.error("Promenade / module 7:", error); }

try {
/* v13.js */
(()=>{const q=s=>document.querySelector(s);const letter=q('.letter-reveal');if(letter&&!matchMedia('(prefers-reduced-motion: reduce)').matches){letter.classList.add('ready');const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){letter.classList.add('written');io.disconnect()}},{threshold:.12});io.observe(letter)}const markin=q('.markin-portrait');if(markin){const im=markin.querySelector('img');im.onload=()=>markin.hidden=false;im.src='assets/markin_portrait.jpg'}})();
} catch (error) { console.error("Promenade / module 8:", error); }

try {
/* v13-extra.js */
(()=>{const q=s=>document.querySelector(s);const dialog=q('#festival-dialog');q('#festival-open')?.addEventListener('click',()=>dialog.showModal());q('.festival-close')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});document.querySelectorAll('.route-audio').forEach(box=>{const url='assets/'+box.dataset.routeAudio;fetch(url,{method:'HEAD'}).then(r=>{if(!r.ok)return;const audio=document.createElement('audio');audio.controls=true;audio.preload='none';audio.src=url;audio.addEventListener('play',()=>document.querySelectorAll('audio,video').forEach(m=>{if(m!==audio)m.pause()}));box.append(audio)}).catch(()=>{})});})();

} catch (error) { console.error("Promenade / module 9:", error); }

try {
/* v14.js */
(()=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];const imgs=qa('.maya-strip img');let idx=0;function slide(){imgs.forEach((im,i)=>im.hidden=i!==idx);q('.maya-count').textContent=`${String(idx+1).padStart(2,'0')} / ${String(imgs.length).padStart(2,'0')}`;}qa('[data-maya]').forEach(b=>b.onclick=()=>{idx=(idx+Number(b.dataset.maya)+imgs.length)%imgs.length;slide()});slide();
})();
} catch (error) { console.error("Promenade / module 10:", error); }

try {
/* v15.js */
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

} catch (error) { console.error("Promenade / module 11:", error); }

try {
/* v16.js */
(()=>{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];const stage=q('.map-stage'),drawer=q('.stops'),buttons=qa('.score [data-point]');let last=-1;function open(i){stage.classList.remove('drawer-shut');last=i;drawer.scrollTop=0;}function close(){stage.classList.add('drawer-shut');last=-1;drawer.querySelectorAll('audio').forEach(a=>a.pause())}buttons.forEach((b,i)=>b.addEventListener('click',()=>{if(last===i&&!stage.classList.contains('drawer-shut'))close();else open(i)}));q('.drawer-close').addEventListener('click',close);['#prev','#next'].forEach(sel=>q(sel).addEventListener('click',()=>open(buttons.findIndex(b=>b.classList.contains('active')))));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
// Keep the controls outside the aspect-ratio constrained video surface.
const fmt=n=>Number.isFinite(n)?`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`:'0:00';qa('figure.video').forEach(f=>{const v=f.querySelector('video'),surface=f.querySelector('.surface');if(!v||!surface)return;const c=document.createElement('div');c.className='film-controls v16-film';c.innerHTML='<button class="film-play" aria-label="Воспроизвести" type="button" data-playing="false"><svg class="media-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="media-glyph-play" d="M8 5.5 19 12 8 18.5Z"/><g class="media-glyph-pause"><rect x="7" y="5.5" width="3.5" height="13" rx="0.65"/><rect x="13.5" y="5.5" width="3.5" height="13" rx="0.65"/></g></svg></button><input type="range" min="0" max="1000" value="0" aria-label="Позиция видео"><span class="film-time">0:00 / 0:00</span><button class="film-mute" type="button" aria-label="Звук">♪</button><button class="film-full" type="button" aria-label="Полноэкранный режим">⛶</button>';surface.append(c);f.classList.add('video-custom');const [play,mute,full]=c.querySelectorAll('button'),seek=c.querySelector('input'),time=c.querySelector('span');let dragging=false,pendingSeek=null;function tick(){if(!dragging&&pendingSeek===null)seek.value=v.duration?Math.round(v.currentTime/v.duration*1000):0;time.textContent=fmt(v.currentTime)+' / '+fmt(v.duration);play.dataset.playing=String(!v.paused&&!v.ended);mute.textContent=v.muted?'∅':'♪'}function setup(){if(!v.videoWidth)return;let ratio=v.videoWidth/v.videoHeight;if(f.dataset.file==='chronicle_leningrad_1952.mp4'&&ratio>1.6){f.classList.add('chronicle-crop');v.style.setProperty('--crop-width',`${ratio/(4/3)*100}%`);ratio=4/3}f.style.setProperty('--video-ratio',ratio);f.style.setProperty('--video-width',`min(100%, ${Math.round(520*ratio)}px)`);if(v.dataset.start&&!v.dataset.positioned){v.dataset.positioned='1';v.currentTime=Math.min(+v.dataset.start,Math.max(0,v.duration-.05))}tick()}v.addEventListener('loadedmetadata',setup);if(v.readyState>=1)setup();v.controls=false;function toggle(){if(v.paused)v.play().catch(()=>{v.controls=true});else v.pause()}play.onclick=toggle;v.onclick=toggle;mute.onclick=()=>{v.muted=!v.muted;tick()};full.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else if(f.requestFullscreen)f.requestFullscreen();else v.webkitEnterFullscreen?.()};function seekTo(value){if(!Number.isFinite(v.duration)||v.duration<=0)return;pendingSeek=Math.min(v.duration,Math.max(0,v.duration*value/1000));v.currentTime=pendingSeek;time.textContent=fmt(pendingSeek)+' / '+fmt(v.duration)}
seek.addEventListener('pointerdown',e=>{dragging=true;const r=seek.getBoundingClientRect();seek.value=Math.round(1000*Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)));seekTo(+seek.value)});seek.addEventListener('input',()=>seekTo(+seek.value));seek.addEventListener('change',()=>{seekTo(+seek.value);dragging=false});window.addEventListener('pointerup',()=>{if(dragging){dragging=false;seekTo(+seek.value)}});seek.addEventListener('pointercancel',()=>{dragging=false});v.addEventListener('seeked',()=>{pendingSeek=null;tick()});v.addEventListener('error',()=>{pendingSeek=null;v.controls=true;c.hidden=true});['timeupdate','play','pause','ended','volumechange','seeked'].forEach(e=>v.addEventListener(e,tick));tick()});})();

} catch (error) { console.error("Promenade / module 12:", error); }

try {
/* inline JS */

(()=>{function bind(){document.querySelectorAll('figure.audio,figure.video').forEach(f=>{const m=f.querySelector('audio,video'),b=f.querySelector('.play,.film-play');if(!m||!b)return;const update=()=>{b.dataset.playing=String(!m.paused&&!m.ended);b.setAttribute('aria-label',m.paused||m.ended?'Воспроизвести':'Пауза')};['play','pause','ended','loadedmetadata'].forEach(e=>m.addEventListener(e,update));update()})}bind();})();

} catch (error) { console.error("Promenade / module 13:", error); }

try {
/* inline JS */

(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced && 'IntersectionObserver' in window){
  for(const [selector,ready,visible] of [['.philh-collage','v20-hall-ready','v20-hall-visible']]){
   document.querySelectorAll(selector).forEach(el=>{el.classList.add(ready);const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){el.classList.add(visible);io.disconnect()}},{threshold:.06,rootMargin:'0px 0px 80px 0px'});io.observe(el)});
  }
 }
 const audio=document.querySelector('.sarabande-overlay audio');
 const status=document.querySelector('.sarabande-overlay .audio-status');
 if(audio&&status){const ok=()=>status.textContent='';audio.addEventListener('loadedmetadata',ok);audio.addEventListener('canplay',ok);audio.addEventListener('error',()=>{status.textContent='Не удалось воспроизвести запись.'});if(audio.readyState>=1)ok();}
})();

;


} catch (error) { console.error("Promenade / module 14:", error); }

try {
/* v23 — image protection and print edition */
(()=>{
  const isProjectImage=el=>el instanceof Element&&!!el.closest('img, .photo .surface, .photo-cell, .maya-lion, .maya-feature, .maya-strip, .nevsky-frame')&&!el.closest('#map-canvas,#print-edition');
  document.addEventListener('contextmenu',e=>{if(isProjectImage(e.target))e.preventDefault()},true);
  document.addEventListener('dragstart',e=>{if(isProjectImage(e.target))e.preventDefault()},true);
  const protect=root=>{if(root instanceof Element&&root.matches('img')&&isProjectImage(root))root.draggable=false;root.querySelectorAll?.('img').forEach(im=>{if(isProjectImage(im))im.draggable=false})};
  protect(document);
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n instanceof Element&&!n.closest('#map-canvas,#print-edition'))protect(n)}))).observe(document.body,{subtree:true,childList:true});
  const template=document.querySelector('#print-template');
  if(template){document.body.append(template.content.cloneNode(true));const edition=document.querySelector('#print-edition');const button=document.querySelector('#print-longread');
    const stopMedia=()=>document.querySelectorAll('audio,video').forEach(m=>m.pause());
    window.addEventListener('beforeprint',stopMedia);
    button?.addEventListener('click',async()=>{stopMedia();button.disabled=true;button.setAttribute('aria-busy','true');try{await Promise.race([Promise.all([...edition.querySelectorAll('img')].map(im=>im.decode?.().catch(()=>{})||Promise.resolve())),new Promise(r=>setTimeout(r,3000))]);window.print()}finally{button.disabled=false;button.removeAttribute('aria-busy')}});
  }
  const openStopFromHash=()=>{const match=location.hash.match(/^#walk-stop-(\d{2})$/);if(!match)return;const index=Number(match[1])-1;const point=document.querySelector(`.score [data-point="${index}"]`);if(!point)return;const stage=document.querySelector('.map-stage');if(stage?.classList.contains('drawer-shut')||!point.classList.contains('active'))point.click();document.querySelector('.walk')?.scrollIntoView({block:'start'});};
  window.addEventListener('hashchange',openStopFromHash);if(location.hash.startsWith('#walk-stop-'))requestAnimationFrame(openStopFromHash);
})();

} catch (error) { console.error("Promenade / module 15:", error); }

const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
const main=$('main'),modal=$('dialog')
const icon=(n,s=20)=>`<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[n]||''}</svg>`
const esc=s=>String(s).replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]))
const img=(n,alt='',cls='')=>`<img class="${cls}" src="assets/${n}.webp" alt="${esc(alt)}">`
const ib=(n,label,attr='',size=21)=>`<button class="icon" title="${label}" aria-label="${label}" ${attr}>${icon(n,size)}</button>`
const A=(route,label,n='',cls='')=>`<a href="#/${route}" class="${cls}">${n?icon(n,18):''}${label}</a>`
const tag=t=>`<span class="tag">${t}</span>`
const tabs=(items,key)=>`<div class="tabs">${items.map(([id,n])=>A(id,n,'',key===id?'active':'')).join('')}</div>`
const table=rows=>`<div class="tablebox"><table>${rows.map((r,i)=>`<${i?'tr':'thead'}>${i?'':'<tr>'}${r.map(c=>i?`<td>${esc(c)}</td>`:`<th>${esc(c)}</th>`).join('')}${i?'':'</tr>'}</${i?'tr':'thead'}>`).join('')}</table></div>`
const pad=n=>String(n).padStart(2,'0')
const brand=`<a href="#/" aria-label="DISEUS home" class="brand"><img src="assets/insignia.svg" width="48" height="46" alt="">DISEUS</a>`
const studyMode=typeof library!=='undefined'
const phaseLinks=phases.map((p,i)=>[p.slug,p.name])
const craftLinks=[['vehicle/rocket','Crew launch rocket'],['vehicle/assembly','Virtual assembly'],['vehicle/ship','DISEUS transfer ship'],['landing','Mars lander'],['parts','Parts inventory']]
const infoLinks=[['math','Calculations'],['program','Cost and risk'],['timeline','Mission timeline'],['gallery','Gallery']]
if(studyMode)infoLinks.splice(3,0,['files','Mission files'])
const navList=items=>items.map(a=>A(...a)).join('')
const fileKind=f=>f.file.split('.').pop().toUpperCase()
const extIcon={MD:'file-text',CSV:'table-2',PY:'code-xml'}
const fileLink=(id,small=false)=>{
 if(!studyMode)return ''
 const f=library[id];if(!f)return '';const e=fileKind(f)
 return `<a class="resource" href="#/file/${id}">${icon(extIcon[e]||'code-xml',21)}<span>${f.title}${small?'':'<small>'+f.file+'</small>'}</span><em>${e}</em></a>`
}
const pdfLink=`<a class="button" download href="DISEUS.docx">${icon('download',17)}Outbound study (Word)</a>`
const supplement=`<a class="button" download href="DISEUS-Return.docx">${icon('download',17)}Return study (Word)</a>`
const zipLink=`<a class="button secondary" download href="DISEUS-archive.zip">${icon('archive',17)}Source archive</a>`
let route='',key='',extra='',scene=0,viewer,dialogKey,seq=0
const links=(label,items,current)=>`<div class="menu"><button class="${current?'selected':''}" aria-expanded="false">${label}${icon('chevron-down',15)}</button><div class="dropdown" hidden>${navList(items)}</div></div>`
function chrome(){
 $('header').innerHTML=`<div class="bar wrap">${brand}<nav aria-label="Main">${A('','Overview','',!route?'selected':'')}
 ${links('Mission phases',[...phaseLinks,['timeline','Full timeline']],phases.some(p=>p.slug===route)||route==='timeline')}
 ${links('Spacecraft',craftLinks,['vehicles','vehicle','parts'].includes(route))}
 ${A('math','Calculations','',['math','program'].includes(route)?'selected':'')}${A('gallery','Gallery','',route==='gallery'?'selected':'')}</nav>
 <div class="utils">${ib('search','Search mission','data-search',22)}${studyMode?A('files','Mission files','folder-open','fileBtn'):''}${ib('menu','Navigation menu','data-nav')}</div></div>`
 $('footer').innerHTML=`<div class="wrap"><div class="footNav"><div>${brand}<p>Independent Mars mission concept.<br>Illustrations and simulations are conceptual.</p></div><div>${navList(phaseLinks)}</div><div>${navList(craftLinks)}</div><div>${navList(infoLinks)}</div></div><div class="base">${studyMode?'<span>DISEUS &nbsp; / &nbsp; Educational study</span><a href="assets/licenses.txt">Software credits</a>':'<a class="missionPack" href="DISEUS-Study.zip" download title="Download the mission files as a ZIP" aria-label="Mission files, download ZIP">'+icon('download',16)+'Mission files</a>'}</div></div>`
 all('.menu button').forEach(b=>b.onclick=()=>{const show=b.nextElementSibling.hidden;collapse();b.nextElementSibling.hidden=!show;b.setAttribute('aria-expanded',show)})
}
function collapse(){all('.menu button').forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})}
const watch=(t=0,label='Watch film')=>`<button class="watch" data-film="${t}"><span>${icon('play',14)}</span>${label}</button>`
const cards=()=>`<div class="cards">${phases.map((p,i)=>`<a href="#/${p.slug}" class="card">${img(p.photo)}<span class="num">PHASE ${pad(i+1)}</span><strong>${p.name}</strong></a>`).join('')}</div>`
const heading=(title,extra='')=>`<div class="line"><h2>${title}</h2>${extra}</div>`
const intro=(k,h,p)=>`<div class="intro">${tag(k)}<h1>${h}</h1><p>${p}</p></div>`
const metrics=items=>`<div class="metrics">${items.map(([a,b])=>`<div><small>${a}</small><strong>${b}</strong></div>`).join('')}</div>`
const buttons=(...x)=>'<div class="buttons">'+x.join('')+'</div>'
function home(){
 scene=0
 main.innerHTML=`<div class="hero" aria-label="Mission highlights"><div id="showcase"></div><div class="wrap controls">
 <div class="indicate">${ib('chevron-left','Previous highlight','data-slide="-1"')}${ib('chevron-right','Next highlight','data-slide="1"')}<span id="current">01</span><div class="progress"><b></b></div><span>${pad(scenes.length)}</span></div>
 <span class="place">${icon('map-pin',16)}<span></span></span></div></div>
 <section class="wrap phaseList" id="phases">${heading('Mission phases',A('timeline','View timeline','list','more'))}${cards()}</section>
 <section class="wrap feature">${img('ship','DISEUS in low Earth orbit')}<div>${tag('Spacecraft')}<h2>The rotating ship</h2><p>Step inside the design of DISEUS. Explore the hub, the habitat wheel and the solar arrays that travel with six astronauts to Mars.</p>${buttons(A('vehicle/ship','Explore in 3D','box','button'),A('parts','Browse parts','layers','subtle'))}</div></section>
 <section class="wrap stats">${heading('Mission in numbers',A('math','Calculations','calculator','more'))}${metrics([['Crew size','6 people'],['Each crossing','258.9 days'],['Mars surface','180 days'],['Round trip','972.1 days']])}</section>
 ${studyMode?`<section class="wrap feature end">${img('base','Surface concept at dusk')}<div>${tag('Mission archive')}<h2>Read the full study</h2><p>The original study covers the outbound vehicles and landing. The return study updates the mass and budget for both crossings and follows the crew home.</p>${buttons(supplement,pdfLink,zipLink)}</div></section>`:`<section class="wrap feature end">${img('homebound','Returning to Earth')}<div>${tag('Return journey')}<h2>The flight home</h2><p>Why wait nine months after leaving the surface? Follow the orbit back to Earth and see how the crew spends that time.</p>${buttons(A('return','Explore the return','orbit','button'),watch(36,'Watch the return'))}</div></section>`}`
 highlight()
}
function highlight(){
 const [pic,location,title,copy,link]=scenes[scene]
 $('#showcase').innerHTML=`${img(pic,'','heroPic pic-'+pic)}<div class="wrap story" aria-live="polite">${tag(scene?'Mission phase '+pad(scene+1):'Crewed Mars mission')}<h1>${title}</h1><p>${copy}</p>${buttons(scene?A(link,'Explore phase','orbit','button'):'<button class="button" data-explore>'+icon('orbit',20)+'Explore mission</button>',watch(phases[scene].film*(scene?1:0),scene?'Watch scene':'Watch mission film'))}</div>`
 $('.place span').textContent=location;$('#current').textContent=pad(scene+1);$('.progress b').style.width=((scene+1)/scenes.length*100)+'%'
}
function phase(i){
 const p=phases[i],next=phases[i+1]
 const special=[
  ['vehicle/rocket','Inspect rocket in 3D','box'],['math/orbit','Explore orbit math','calculator'],
  ['vehicle/ship','Inspect ship in 3D','box'],['math/wheel','Adjust the wheel','settings-2'],
  ['math/entry','Explore landing energy','calculator'],['math/power','Size the solar field','sun'],
  ...(studyMode?[
   ['file/30/3','Mars ascent math','calculator'],['file/30/4','Return math','calculator'],['file/30/9','Earth arrival math','calculator']
  ]:[
   ['parts/31','Return systems','layers'],['math/stores','Calculate supplies','calculator'],['timeline','See the timeline','waypoints']
  ])
 ][i]
 main.innerHTML=`<div class="phaseHero">${img(p.photo,p.name)}<div class="wrap">${intro('Mission phase '+pad(i+1)+' / '+pad(phases.length),p.title,p.lead)}${buttons(A(...special,'button'),watch(p.film,i===8?'Watch recovery':'Watch scene'))}</div></div>
 <article class="wrap inner">${metrics(p.metrics)}${i===7?'<div id="homeLab"></div>':''}${i===3?'<div id="flightpath"></div>':''}<div class="columns"><div>${p.sections.map(([t,s],j)=>`<h2>${t}</h2><p>${s}</p>${j===1?table(p.table):''}`).join('')}
 ${A(next?next.slug:'program',next?'Next phase &nbsp; / &nbsp; '+next.name:'Review cost and risk','waypoints','button secondary')}</div>
 <aside>${i===0?A('vehicle/assembly','Assemble the model','layers','subtle'):''}${studyMode?'<h3>Related files</h3>'+p.links.map(id=>fileLink(id,true)).join(''):''}<h3>Mission phases</h3>${phases.map((f,k)=>A(f.slug,pad(k+1)+' &nbsp; '+f.name,'',k===i?'here':'')).join('')}</aside></div></article>`
 if(i===3)transferPath()
 if(i===7)returnExplorer()
}
const loadJS=src=>new Promise((resolve,reject)=>{
 const el=document.createElement('script');el.onload=resolve;el.onerror=reject;el.src='assets/'+src+'.js';document.head.append(el)
})
const modelTabs=[['vehicle/rocket','Crew launch rocket'],['vehicle/ship','DISEUS transfer ship'],['vehicle/assembly','Virtual assembly']]
async function vehicles(){
 const isShip=key==='ship',m=isShip?'ship':'rocket',n=seq
 const exploded=isShip?'Spin habitat':'Separate stages'
 main.innerHTML=`<article class="wrap inner">${intro('Spacecraft','3D vehicle explorer','Drag to rotate. Use the controls to zoom, inspect the rocket stages or spin the habitat at three revolutions per minute.')}${tabs(modelTabs,'vehicle/'+m)}
 <section class="lab"><div class="stage"><canvas aria-label="Three-dimensional ${m}"></canvas>
 <div class="tools">${[['left','rotate-ccw','Rotate left'],['right','rotate-ccw','Rotate right'],['out','zoom-out','Zoom out'],['in','zoom-in','Zoom in'],['reset','focus','Reset view']].map(([id,ic,title])=>ib(ic,title,'data-model="'+id+'"')).join('')}</div></div>
 <div class="spec"><h2>${modelTabs[+isShip][1]}</h2><p>${isShip?'The outer wheel houses the crew. The docking port and propulsion system share a central spine.':'A three-stage rocket carries the crew taxi to orbit. The uppermost tower represents the launch escape system.'}</p>
 <button class="button secondary" disabled data-model="${isShip?'spin':'explode'}">${icon(isShip?'orbit':'layers',18)}<span>${exploded}</span></button>
 ${(isShip?[['Spin rate','3 rpm'],['Diameter','75.4 m'],['Departure mass','753.4 t']]:[['Booster','333.47 t'],['Upper stage','87.90 t'],['Insertion stage','42.48 t'],['Taxi & overhead','36 t']]).map(([a,b])=>`<div class="row"><span>${a}</span><b>${b}</b></div>`).join('')}</div></section>
 <p class="note">Illustrative geometry. The model shows the main assemblies and their relative positions. Component dimensions and clearances are approximate.</p>
 ${heading(isShip?'Ship design':'How the rocket fits together')}${phases[isShip?3:0].sections.slice(0,2).map(([a,b])=>`<h3>${a}</h3><p class="readable">${b}</p>`).join('')}
 ${buttons(A(isShip?'transit':'launch','Mission phase','orbit','button'),A('parts/'+(isShip?6:5),'All components','layers','button secondary'),studyMode?A('file/'+(isShip?'30/6':4),'Worked math','calculator','button secondary'):'')}</article>`
 all('[data-model]').forEach(b=>b.disabled=true)
 if(key==='assembly'){
 $('.tabs .active').classList.remove('active')
 $('.tabs a:last-child').classList.add('active')
 $('.intro p').textContent='Build a digital model from the booster up. Each step adds one assembly and updates the total mass.'
 $('.spec').innerHTML='<div id="stepPanel"></div><div class="buttons"><button class="subtle" id="removePart">Previous</button><button class="button" id="addPart">Next</button></div>'
 }
 try{
 if(!window.modelViewer)await loadJS('model')
 if(n!==seq)return
 viewer=modelViewer($('canvas'),m)
 if(key==='assembly')assemble()
 let on=false
 all('[data-model]').forEach(b=>{b.disabled=false;b.onclick=()=>{viewer.action(b.dataset.model)
 if(b.querySelector('span')){on=!on;b.querySelector('span').textContent=on?(isShip?'Stop rotation':'Join stages'):exploded}}})
 }catch(e){if(n!==seq)return;$('.stage').innerHTML=img(isShip?'ship':'ascent');$('.spec button')?.remove();if(key==='assembly')$('.spec').innerHTML=A('parts/5','All rocket components','layers','subtle');main.querySelector('.intro p').textContent='3D requires WebGL. This browser is showing the concept illustration.'}
}
function timeline(){
 main.innerHTML=`<article class="wrap inner">${intro('Flight plan','Mission timeline','Follow six astronauts to Mars and back. Day zero is departure from Earth orbit. The 972.1-day clock includes the time spent waiting for Earth alignment. Local flight events are grouped at the boundaries.')}
 ${buttons(watch(),studyMode?A('file/30/1','Read the calendar','file-text','subtle'):A('return','Explore the return','orbit','subtle'))}<div class="timeline">
 ${[['Before liftoff','Orbital assembly','The study assumes three advance cargo launches for the ascent vehicle and six to assemble and provision DISEUS.','design','vehicle/ship'],...phases.map(p=>[p.time,p.name,p.lead,p.photo,p.slug])].map(([t,name,copy,photo,link])=>`<a href="#/${link}"><small>${t}</small><div><h2>${name}</h2><p>${copy}</p></div>${img(photo)}</a>`).join('')}</div></article>`
}
function galleryPage(){
 main.innerHTML=`<article class="wrap inner">${intro('Mission media','Gallery','See the original DISEUS studies alongside new concept illustrations and a short 3D film. All scenes are simulated.')}
 <div class="screen">${img('ascent')}<div>${tag('Mission film / 01:01')}<h2>Earth to Mars and back</h2>${buttons(watch(),'<a class="subtle" href="DISEUS-flight.mp4" download>'+icon('download',17)+' MP4</a>')}</div></div>
 <div class="gallery">${gallery.map(([pic,title,desc],i)=>`<button data-photo="${i}">${img(pic,desc)}<span>${title}${icon('expand',17)}</span></button>`).join('')}</div></article>`
}
function show(html,cls=''){
 modal.className=cls;modal.innerHTML=ib('x','Close','data-close')+html
 if(!modal.open)modal.showModal()
 document.body.classList.add('overlay')
}
modal.onclose=()=>{modal.innerHTML='';dialogKey=null;document.body.classList.remove('overlay')}
function lightbox(i){
 const [pic,title,desc]=gallery[i]
 show(`<div class="large">${img(pic,desc)}</div><div class="caption"><div><h2>${title}</h2><p>${desc}</p></div><div class="indicate">
 <a class="icon" href="assets/${pic}.webp" download aria-label="Download illustration">${icon('download')}</a>
 ${ib('chevron-left','Previous image','data-photo="'+((i+gallery.length-1)%gallery.length)+'"')}${ib('chevron-right','Next image','data-photo="'+((i+1)%gallery.length)+'"')}</div></div>`,'lightbox')
 dialogKey=d=>lightbox((i+d+gallery.length)%gallery.length)
}
let localMovie
function film(start){
 const chapters=[[0,'Launch'],[9,'Staging'],[16,'Rendezvous'],[24,'Docking'],[28,'Mars orbit'],[32,'Surface'],[36,'Ascent'],[39,'Rejoin'],[46,'Return'],[52,'Entry'],[57,'Recovery']]
 show(`<div class="movie"><video aria-label="Time-compressed concept animation from Earth launch to Mars and back" playsinline controls poster="assets/ascent.webp"></video></div>
 <div class="chapters">${chapters.map(([t,n])=>`<button data-time="${t}"><small>00:${pad(t)}</small>${n}</button>`).join('')}<a href="DISEUS-flight.mp4" class="icon" aria-label="Download film" download>${icon('download')}</a></div>`,'film')
 const v=$('video')
 let target=start
 function go(t){
  target=t
  if(v.readyState>=1)v.currentTime=target
  v.play().catch(()=>{})
 }
 v.onloadedmetadata=()=>{v.currentTime=target}
 v.ontimeupdate=()=>all('[data-time]').forEach((b,i)=>b.classList.toggle('active',v.currentTime>=chapters[i][0]&&v.currentTime<(chapters[i+1]?.[0]||62)))
 all('[data-time]').forEach(b=>b.onclick=()=>go(+b.dataset.time))
 if(location.protocol==='file:'){v.src='DISEUS-flight.mp4';go(start)}
 else{
  // Some static servers do not support byte ranges. A local blob keeps all chapters seekable.
  v.preload='none'


  localMovie??=fetch('DISEUS-flight.mp4').then(r=>{
   if(!r.ok)throw Error('Film unavailable')
   return r.blob()
  }).then(blob=>URL.createObjectURL(blob)).catch(()=> 'DISEUS-flight.mp4')
  localMovie.then(src=>{if(v.isConnected){v.src=src;go(target)}})
 }
}
function assemble(){
 const stages=[
 ['First stage',333474.412612,'The booster accounts for about two thirds of the starting mass. In the model it supports the rest of the vehicle during the first part of the climb.'],
 ['Second stage',87902.922903,'The next stage takes over as the booster falls away. Each discarded section reduces the mass carried onward.'],
 ['Insertion stage',42475.531005,'The top stage provides the final push toward a circular orbit. The crew taxi will separate from it in space.'],
 ['Crew taxi',30000,'Six astronauts ride in the pressurized capsule. Its service section stays attached for the journey to DISEUS.'],
 ['Escape system and fairing',6000,'The tower represents the last 6 tonnes of launch overhead. The complete model now includes all five mass allocations.']
 ]
 let step=0
 function update(){
 const mass=stages.slice(0,step+1).reduce((a,v)=>a+v[1],0)
 viewer.action(step+1)
 $('#stepPanel').innerHTML=tag('Assembly '+(step+1)+' / 5')+'<h2 style="margin-top:20px">'+stages[step][0]+'</h2><p>'+stages[step][2]+'</p><div class="row"><span>Added mass</span><b>'+(stages[step][1]/1000).toFixed(2)+' t</b></div><div class="row"><span>Total mass</span><b>'+(mass/1000).toFixed(2)+' t</b></div>'
 $('#removePart').disabled=step===0
 $('#addPart').textContent=step===4?'Start over':'Add '+['','second stage','top stage','crew taxi','escape system'][step]
 }
 $('#removePart').onclick=()=>{step--;update()}
 $('#addPart').onclick=()=>{step=(step+1)%5;update()}
 update()
}
function transferPath(){
 const box=$('#flightpath'),pi=Math.PI,scale=134,r=1.523679,a=(1+r)/2,e=(r-1)/(r+1),b=a*Math.sqrt(1-e*e),days=258.8657589
 box.innerHTML=`<section class="lab orbitLab"><div class="diagram">
 <svg viewBox="-270 -234 540 468" role="img" aria-label="Top view of the heliocentric transfer from Earth to Mars">
 <defs><radialGradient id="sun"><stop stop-color="#fffbe0"/><stop offset=".18" stop-color="#ffbf5d"/><stop offset=".26" stop-color="#ff8e27" stop-opacity=".3"/><stop offset="1" stop-color="#ff6000" stop-opacity="0"/></radialGradient></defs>
 <g fill="none" stroke="#4b5769"><circle r="134"/><circle r="${r*scale}"/><path d="M134 0 A${a*scale} ${b*scale} 0 0 0 ${-r*scale} 0" stroke="#ff9262" stroke-width="2" stroke-dasharray="6 4"/></g>
 <circle r="50" fill="url(#sun)"/>
 <g font-family="Space" font-size="17" text-anchor="middle" fill="#deeaff">
 <text y="31">Sun</text>
 <g id="earthmark"><circle r="9" fill="#68b7ff"/></g>
 <g id="marsmark"><circle r="8" fill="#fa8153"/></g>
 <g id="shipmark"><circle r="4" fill="white"/><circle r="14" stroke="white" fill="none"/></g>
 </g></svg><div class="legend"><span>Earth</span><span>Mars</span><span>DISEUS</span></div></div>
 <div class="spec"><h2>Transfer orbit</h2><p>Move through the journey to see how the ship meets Mars halfway around the Sun. This diagram assumes circular orbits in one plane. Bodies are enlarged for visibility.</p>
 <label class="control"><span>Elapsed time<output></output></span><input aria-label="Cruise day" type="range" min="0" max="1000" value="430"></label>
 <div class="row"><span>Distance from Sun</span><b id="distance"></b></div><div class="row"><span>Solar orbit speed</span><b id="speed"></b></div>${studyMode?A('file/9/5','Transfer math','calculator','subtle'):''}</div></section>`
 const slider=box.querySelector('input')
 function updatePath(){
 const f=+slider.value/1000,M=f*pi
 let E=M
 // Solve Kepler's equation for the eccentric anomaly.
 for(let i=0;i<6;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E))
 const pos=(id,x,y)=>$(id).setAttribute('transform','translate('+scale*x+' '+scale*y+')')
 const earth=f*pi*a**1.5,mars=pi-(1-f)*pi*(a/r)**1.5
 pos('#earthmark',Math.cos(earth),Math.sin(earth))
 pos('#marsmark',r*Math.cos(mars),r*Math.sin(mars))
 pos('#shipmark',a*(Math.cos(E)-e),b*Math.sin(E))
 const radius=a*(1-e*Math.cos(E))
 box.querySelector('output').textContent=(days*f).toFixed(1)+' days'
 $('#distance').textContent=radius.toFixed(3)+' AU'
 $('#speed').textContent=(29.78469*Math.sqrt(2/radius-1/a)).toFixed(2)+' km/s'
 }
 slider.oninput=updatePath
 updatePath()
}

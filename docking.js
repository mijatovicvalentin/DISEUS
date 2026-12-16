// The header and timeline state the reference case. The lab below explores alternatives.
Object.assign(phases[2],{
 time:'8 h 51 min 53 s to contact (model)',
 lead:'The taxi catches DISEUS in a lower orbit. Then it has to match the ship’s motion and align two docking rings moving around Earth at nearly 7.67 km/s.',
 metrics:[['Crew','6 people'],['To 1 km','8:26:53'],['Four burns','56.88 m/s'],['Contact speed','0.10 m/s']],
 links:[37,38,39,4],
 sections:[
 ['What can move the meeting point?','A small error in the starting orbit changes how fast the taxi gains on DISEUS. The reference case below illustrates why a precise clock alone cannot guarantee a meeting.'],
 ['The port moves too','A docking sensor measures the ring, while orbital calculations usually track the centre of mass. Even a small body rotation can move an off-axis ring sideways. The habitat wheel turns separately from the hub. Its three revolutions per minute are not the port’s spin rate.'],
 ['From contact to crew transfer','Soft capture has to absorb relative motion and align the rings. Hard capture secures the structural joint. Only after seal checks and pressure equalization could the six astronauts open the hatches. The model clock ends at first contact.']
 ],
 table:[['Reference perturbation','Isolated effect'],['One extra second in the lower orbit','85.64 m along track'],['0.10° plane change at 400 km','13.38 m/s impulse'],['0.10°/s body rotation, 5 m perpendicular arm','8.73 mm/s at the port'],['1 mm/s lateral drift for 300 s','0.30 m if uncorrected']]
})
function dockingExplorer(){
 const host=document.createElement('section')
 host.id='dockLab'
 $('.inner .metrics').after(host)
 const control=(key,label,min,max,value,step=1)=>`<label class="control"><span>${label}<output id="${key}Out" for="${key}"></output></span><input id="${key}" aria-label="${label}" type="range" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
 const eq=(...keys)=>keys.map(k=>'<div class="dockEq">'+dockingEquations[k]+'</div>').join('')
 const result=id=>'<div class="dockResult" id="'+id+'"></div>'
 const part=(n,h,txt)=>`<div class="dockIntro">${tag(n)}<h2>${h}</h2><p>${txt}</p></div>`
 const rows=items=>items.map(([a,b])=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>').join('')
 const graph=(id,label)=>`<svg viewBox="0 0 640 338" id="${id}" role="img" aria-label="${label}"></svg>`
 host.innerHTML=`
 ${part('01 / Orbital phasing','Catching up with DISEUS','DISEUS starts 20° ahead. Dropping into a lower orbit lets the taxi gain on it. Change the height or the initial lead, then move the clock to see where the taxi is. The figures above stay fixed as a reference.')}
 <div class="lab dockView"><div class="dockPlot">
 <small id="phaseStatus"></small>${graph('phasePlot','Taxi altitude against time, with two transfer arcs and a lower circular coast')}
 <div class="dockRead" id="phaseRead"></div>${control('phaseClock','Elapsed time',0,1000,460)}
 <div class="presets"><button data-moment="0">Start</button><button data-moment="1">Level off</button><button data-moment="2">Climb</button><button data-moment="3">1 km ahead</button></div>
 </div><div class="spec"><h2>Orbit selection</h2>
 ${control('lowKm','Lower orbit',300,380,350,5)}${control('leadDeg','Initial lead',10,40,20)}
 <div id="phaseNumbers"></div>
 <button type="button" class="subtle" id="dockReset">${icon('rotate-ccw',16)}Reset all inputs</button></div></div>
 <div class="dockWork"><div><h3>Four changes in velocity</h3>
 <p>H and L are orbital radii, measured from Earth’s centre. Add 6,378,137 m to each altitude. Use μ = 3.986004418 × 10¹⁴ m³/s². Each transfer follows half an ellipse, with a circular coast between the two transfers.</p>
 ${eq('radius','vis')}${result('radii')}${eq('burns')}${result('burnTable')}
 </div><div><h3>Why the clock changes</h3>
 <p>Each transfer takes τ seconds. The taxi travels π radians while DISEUS travels n<sub>H</sub>τ. Their difference g reduces the lead twice. Gain an extra δ = sin⁻¹(1,000 / H) to finish 1 km ahead of DISEUS. A negative lead on the chart means the taxi has moved ahead.</p>
 ${eq('time','coast')}${result('timeMath')}
 <p>The older 7.76 h estimate treated the entire 20° gain as lower-orbit drift. Exact circular rates alone give 7.67 h. Neither clock includes the time and angular gain of both transfer arcs.</p><p><strong>Why ahead?</strong> The taxi is slower at the top of the climb. Targeting a point 1 km behind would bring it within roughly 79 m of DISEUS earlier in the reference climb. We instead assume a forward-facing port and start the final approach from ahead.</p>
 </div></div>
 ${part('02 / Relative motion','The last kilometre','Now the view moves with DISEUS. A push toward the ship also changes the taxi’s orbit. The orange curve is an unpowered arc between two impulses. Move through the arc to see the taxi drift above the ship and curve back.')}
 <div class="lab dockView"><div class="dockPlot">
 <small>Ship frame &nbsp; / &nbsp; metres</small>${graph('localPlot','Relative motion of the crew taxi above and ahead of the ship, with radial distances exaggerated')}
 <div class="dockRead" id="localRead"></div>${control('localClock','Time on arc',0,1000,500)}
 <div class="presets"><button data-arc="0">Depart</button><button data-arc="500">Midpoint</button><button data-arc="1000">Brake</button></div>
 </div><div class="spec"><h2>Approach duration</h2><p>Choose the flight time to a 30 m gap between ports. The model allows 40 m between vehicle centres when the rings touch. This is assumed geometry.</p>
 ${control('minutes','Time to hold',15,40,20)}<div id="localNumbers"></div></div></div>
 <div class="dockWork"><div><h3>Gravity in a rotating frame</h3>
 <p>Let x point radially outward, y forward along the orbit and z out of its plane. The Hill–Clohessy–Wiltshire equations linearize gravity about DISEUS’s circular orbit. Here n = n<sub>H</sub>, with z and its rate set to zero.</p>
 ${eq('hill')}
 <p>At the start, y₀ = +1,000 m. Both centres have the same orbital radius, so x₀ = √(H² − y₀²) − H = −0.07377 m. Relative velocity is zero before the first impulse.</p>
 ${eq('state','matrix','drift')}
 <p>Here s = sin(nT), c = cos(nT) and T is the selected duration in seconds. X and Y describe free drift without the initial push.</p>
 ${result('matrixValues')}</div>
 <div><h3>Solve for the two impulses</h3>
 <p>The target is x = 0, y = +70 m. Invert the velocity block to find the required initial radial and forward speeds. Differentiate the trajectory to get the arrival velocity, then cancel it.</p>
 ${eq('solve','brake')}${result('impulses')}
 <h3>Check against nonlinear gravity</h3>
 <p>Start from the same state and integrate the full planar two-body equations with fourth-order Runge–Kutta steps of 2 s. The difference at the hold point shows what the linear model neglects.</p>
 ${eq('nonlinear','rk')}${result('nonlinearResult')}
 </div></div>
 ${part('03 / Final approach','From a 30 m gap to contact','Assume the taxi has corrected the hold-point error and stopped relative to DISEUS. It now moves along the negative y axis at speed w. Neither the correction nor any time spent waiting is included.')}
 <div class="lab dockContact"><div class="spec"><h2>Closing speed</h2>
 ${control('contactSpeed','Axial speed',5,10,10,1)}
 <div class="presets"><button data-speed="5">5 cm/s</button><button data-speed="7">7 cm/s</button><button data-speed="10">10 cm/s</button></div>
 <p>Double the speed and the energy rises by a factor of four. The slider compares examples, not certified operating limits for DISEUS.</p>
 </div><div class="answer" aria-live="polite"><small>Energy to dissipate</small><strong id="contactEnergy"></strong><div class="energyBar"><b></b></div><div id="contactNumbers"></div></div></div>
 <div class="dockWork"><div><h3>Keeping the approach straight</h3>
 <p>At x = 0, an outward acceleration offsets the Coriolis term. Integrating its magnitude over the final d = 30 m gives the radial control cost. Without this correction, the trajectory bends inward.</p>
 ${eq('trim','coastOff')}${result('trimValues')}
 <h3>Which point is moving?</h3>
 ${eq('ports')}<p>Compute the velocity of each port from its centre velocity, angular velocity and lever arm, all in one frame. Subtract the port velocities, then project onto the docking axis. A sideways error will not show up in the axial speed alone.</p>
 </div><div><h3>Sharing momentum</h3>
 <p>For aligned, non-rotating bodies that stick together, the reduced mass m* relates the relative speed to the exchanged impulse J and lost translational energy E. The ship is massive, but it can recoil.</p>
 ${eq('capture')}${result('energyMath')}
 <p>These are ideal axial values. Predicting peak loads requires contact geometry, structural flexibility, damping, inertia tensors and a measured force history.</p>
 <h3>Orbital plane sensitivity</h3>${eq('angle')}
 <p>At a common orbital node, a small angular mismatch costs extra velocity. This comparison assumes both speeds equal the 400 km circular speed. The reference flight assumes no mismatch.</p>
 </div></div>
 ${part('04 / Flight budget','Time and propellant','The original study reserves 150 m/s for the taxi, including 10 m/s for proximity operations. Compare the selected trajectory with those allowances. The two budgets are nested, not additive.')}
 <div class="dockWork dockBudget"><div id="costTable"></div><div><h3>Propellant carried at insertion</h3>
 <p>Take 30,000 kg as the taxi’s starting mass including propellant. Assume 300 s specific impulse and g₀ = 9.80665 m/s². This engine performance is a study input.</p>
 ${eq('mass')}${result('massMath')}</div></div>
 <p class="note">This educational model assumes a spherical Earth, coplanar motion, instantaneous burns, perfect measurements and a fixed port in the orbital frame. It omits drag, Earth’s oblateness, finite thrust, wait times, attitude control, approach constraints, navigation uncertainty, collision avoidance and aborts. It cannot establish a safe approach or crew survival probability.</p>
 <details class="dockSources"><summary>Methods and references</summary><p>
 <a class="source" href="https://orbital-mechanics.space/orbital-maneuvers/hohmann-transfer/">Hohmann transfer and orbital energy</a> ·
 <a class="source" href="https://ntrs.nasa.gov/citations/19930020463">NASA relative motion reference</a> ·
 <a class="source" href="https://www.internationaldockingstandard.com/download/IDSS_IDD_Revision_F.pdf#page=50">International Docking System Standard, Rev. F, Table 3.3.1.1-2</a> ·
 <a class="source" href="https://www.esa.int/articles/about-us/directorates/human-and-robotic-exploration/low-earth-orbit/international-space-station/atv/europe-s-atv-supply-ship-docks-safely-with-space-station">ESA’s ATV docking example</a>.</p><p>The standard describes contact conditions for specific interfaces and mass combinations. DISEUS has no demonstrated compliance. The 40 m centre spacing and illustrative 30 m stop are project assumptions.</p></details>`
 setupDockControls(host,rows)
}

function setupDockControls(host,rows){
 const f=(v,d=2)=>Number(v).toFixed(d).replace('-','−')
 const clock=t=>[Math.floor(Math.round(t)/3600),Math.floor(Math.round(t)/60)%60,Math.round(t)%60].map(pad).join(':')
 const html=(id,s)=>$('#'+id).innerHTML=s
 const text=(id,s)=>$('#'+id).textContent=s
 const line=(x,y,X,Y,cls='')=>`<line class="${cls}" x1="${x}" y1="${y}" x2="${X}" y2="${Y}"/>`
 const label=(x,y,s,anchor='middle')=>`<text x="${x}" y="${y}" text-anchor="${anchor}">${s}</text>`
 const cursor=(x,y)=>line(x,46,x,272,'cross')+`<circle class="halo" cx="${x}" cy="${y}" r="16"/><circle class="point" cx="${x}" cy="${y}" r="7"/>`
 const trace=(id,path)=>`<path class="trailPath" d="${path}"/><path id="${id}Done" class="donePath" d="${path}" pathLength="1"/><g id="${id}Cursor"></g>`
 const path=points=>points.map(([x,y],i)=>(i?'L':'M')+x.toFixed(3)+' '+y.toFixed(3)).join(' ')
 const read=(id,items)=>html(id,items.map(([a,b])=>'<div><small>'+a+'</small><b>'+b+'</b></div>').join(''))
 const get=id=>+$('#'+id).value
 const report=(id,value)=>{text(id+'Out',value);$('#'+id).setAttribute('aria-valuetext',value)}
 let m,mark=null
 const sx=t=>76+530*t/m.elapsed,sy=r=>64+195*(m.H-r)/(m.H-m.L)
 const tx=y=>77+.523*y,ty=x=>251-.77*x
 function plot(){
  let map=label(75,27,'ALTITUDE / KM','start')+label(606,27,'TIME / H','end')
  for(let i=0;i<=4;i++){
   const y=64+195*i/4,t=m.elapsed*i/4,x=sx(t)
   map+=line(76,y,606,y)+line(x,52,x,273)+label(60,y+6,f(400+(m.lowKm-400)*i/4,1),'end')+label(x,306,f(t/3600,1))
  }
  const track=[]
  // Sample each ellipse separately to resolve short transfers even on long coasts.
  for(const start of [0,m.elapsed-m.half])for(let i=0;i<=80;i++){
   const t=start+m.half*i/80
   track.push([sx(t),sy(m.track(t).r)])
  }
  map+=line(76,64,606,64,'targetLine')+trace('phase',path(track))
  for(const [x,y] of [track[0],track[80],track[81],track[161]])map+='<circle class="burn" cx="'+x+'" cy="'+y+'" r="5"/>'
  html('phasePlot',map)
  let grid=label(75,27,'RADIAL / M','start')+label(603,27,'ALONG TRACK / M','end')
  for(const x of [0,100,200])grid+=line(74,ty(x),604,ty(x))+label(59,ty(x)+6,x,'end')
  for(const y of [0,250,500,750,1000])grid+=line(tx(y),48,tx(y),273)+label(tx(y),305,y)
  const points=Array.from({length:161},(_,i)=>{const q=m.local(m.T*i/160);return [tx(q.y),ty(q.x)]})
  grid+=line(76,251,600,251,'targetLine')+trace('relative',path(points))
  grid+='<circle class="port" cx="77" cy="251" r="7"/>'+label(77,210,'DISEUS','start')+label(599,210,'Taxi','end')
  html('localPlot',grid)
 }
 function orbital(){
  const t=mark===null?m.elapsed*get('phaseClock')/1000:[0,m.half,m.elapsed-m.half,m.elapsed][mark]
  const q=m.track(t)
  report('phaseClock',clock(t))
  text('phaseStatus',t>=m.elapsed?'Circularized at 400 km':q.phase+' · Earth orbit')
  html('phaseCursor',cursor(sx(t),sy(q.r)))
  $('#phaseDone').setAttribute('stroke-dasharray',(t/m.elapsed)+' 1')
  read('phaseRead',[['Altitude',f((q.r-m.R)/1000,1)+' km'],['Lead',f(q.gap/m.rad,3)+'°'],['Range',f(q.range/1000,2)+' km']])
 }
 function relative(){
  const t=m.T*get('localClock')/1000,q=m.local(t)
  report('localClock',Math.floor(Math.round(t)/60)+' min '+pad(Math.round(t)%60)+' s')
  html('relativeCursor',cursor(tx(q.y),ty(q.x)))
  const curve=$('#relativeDone'),length=curve.getTotalLength()
  let lower=0,upper=length
  for(let i=0;i<14;i++){
   const mid=(lower+upper)/2
   if(curve.getPointAtLength(mid).x>tx(q.y))lower=mid
   else upper=mid
  }
  curve.setAttribute('stroke-dasharray',(upper/length)+' 1')
  read('localRead',[['Radial',f(q.x,1)+' m'],['Along track',f(q.y,1)+' m'],['Arc speed',f(Math.hypot(q.dx,q.dy),3)+' m/s']])
 }
 function calculate(){
  m=dockingModel({lowKm:get('lowKm'),leadDeg:get('leadDeg'),minutes:get('minutes'),speed:get('contactSpeed')/100})
  const err=dockingResidual(m)
  report('lowKm',m.lowKm+' km');report('leadDeg',m.leadDeg+'°')
  report('minutes',m.minutes+' min');report('contactSpeed',f(m.speed)+' m/s')
  if(mark!==null)$('#phaseClock').value=Math.round([0,m.half,m.elapsed-m.half,m.elapsed][mark]*1000/m.elapsed)
  plot();orbital();relative()
  html('phaseNumbers',rows([['Gain per transfer',f(m.gain/m.rad,4)+'°'],['Lower orbit gain',f(m.drift*3600/m.rad,3)+'°/h'],['Time to 1 km',clock(m.elapsed)],['Four burns',f(m.transfer,3)+' m/s']]))
  text('radii','H = '+m.H+' m  ·  L = '+m.L+' m\na = '+m.a+' m\nvH = '+f(m.vH,3)+' m/s  ·  vL = '+f(m.vL,3)+' m/s')
  html('burnTable',table([['Impulse','Δv (m/s)'],...['Leave 400 km','Circularize below','Start climb','Match 400 km'].map((k,i)=>[k,(i>1?'+':'')+f(m.burns[i],5)]),['Sum of magnitudes',f(m.transfer,5)]]))
  text('timeMath','τ = '+f(m.half,3)+' s  ·  g = '+f(m.gain/m.rad,6)+'°\nδ = '+f(m.ahead/m.rad,6)+'°\nCoast = ('+m.leadDeg+' + '+f(m.ahead/m.rad,6)+' − 2 × '+f(m.gain/m.rad,6)+') / '+f(m.drift*3600/m.rad,6)+'\n= '+f(m.coast/3600,4)+' h\nTotal = '+f(2*m.half/3600,4)+' + '+f(m.coast/3600,4)+' = '+f(m.elapsed/3600,4)+' h')
  html('localNumbers',rows([['Initial impulse',f(m.depart,4)+' m/s'],['Braking impulse',f(m.brake,4)+' m/s'],['Midpoint radial offset',f(m.local(m.T/2).x,1)+' m'],['Two-model difference',f(err.miss*100,1)+' cm']]))
  text('matrixValues','n = '+f(m.n,10)+' rad/s  ·  T = '+m.T+' s\nA = '+f(m.A,3)+' s  ·  B = '+f(m.B,3)+' s\nD = '+f(m.D,3)+' s\nX = '+f(m.X,4)+' m  ·  Y = '+f(m.Y,4)+' m\nAD + B² = '+f(m.det,2)+' s²')
  text('impulses','Start Δv = ('+f(m.vx,5)+', '+f(m.vy,5)+') m/s\nBrake Δv = ('+f(-m.finish.dx,5)+', '+f(-m.finish.dy,5)+') m/s')
  text('nonlinearResult','Radial difference = '+f(err.radial*100,2)+' cm\nAlong track = '+f(err.along*100,2)+' cm\nPosition difference = '+f(err.miss*100,2)+' cm\nVelocity difference = '+f(err.velocityMiss*1000,3)+' mm/s\nThis compares models, not navigation accuracy.')
  text('contactEnergy',f(m.energy,1)+' J')
  $('.energyBar b').style.width=((m.speed/.1)**2*100)+'%'
  html('contactNumbers',rows([['Final 30 m',f(m.run,1)+' s'],['Capture impulse',f(m.impulse,1)+' N·s'],['Time to contact',clock(m.idealTime)]]))
  text('trimValues','30 / '+f(m.speed)+' = '+f(m.run,2)+' s\naₓ = '+f(2000*m.n*m.speed,4)+' mm/s²\nRadial Δv = '+f(m.trim,5)+' m/s\nFree radial drift at that time = '+f(m.freeX,2)+' m')
  text('energyMath','Taxi mass = '+f(m.taxi)+' kg\nDISEUS = '+f(m.ship)+' kg\nReduced mass = '+f(m.reduced)+' kg\nE = ½ × '+f(m.reduced)+' × '+f(m.speed)+'² = '+f(m.energy,2)+' J')
  html('costTable',table([['Ideal flight budget','m/s'],['Orbit changes',f(m.transfer,4)],['Approach and stop',f(m.depart+m.brake,4)],['Final push and trim',f(m.speed+m.trim,4)],['Proximity subtotal',f(m.near,4)],['Unused within 10 m/s',f(10-m.near,4)],['Total modeled Δv',f(m.used,4)],['Unused within 150 m/s',f(150-m.used,4)]]))
  text('massMath','Modeled use = '+f(m.spent,2)+' kg\nFull 150 m/s allocation = '+f(m.allocation,2)+' kg\nUnspent allocation = '+f(m.allocation-m.spent,2)+' kg\nTime to first contact = '+clock(m.idealTime)+' (h:m:s)')
 }
 host.oninput=event=>{
  if(event.target.id==='phaseClock'){mark=null;orbital()}
  else if(event.target.id==='localClock')relative()
  else calculate()
 }
 host.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const d=b.dataset
  if('moment'in d)mark=+d.moment
  if('arc'in d)$('#localClock').value=d.arc
  if('speed'in d)$('#contactSpeed').value=d.speed
  if(b.id==='dockReset'){
   mark=null
   host.querySelectorAll('input').forEach(el=>el.value=el.defaultValue)
  }
  calculate()
 }
 calculate()
}

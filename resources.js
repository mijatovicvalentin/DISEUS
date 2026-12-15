function files(){
 main.innerHTML='<article class="inner wrap">'+intro('Archive','Mission files','Start with the return study for the complete flight plan. The original reports document the earlier one-way design.')+buttons(supplement,pdfLink,zipLink,A('parts','Parts inventory','layers','subtle'))+
 '<div class="filter">'+input('Search files','Search files and contents…')+'<select aria-label="File category">'+['All categories',...new Set(library.filter(Boolean).map(f=>f.category))].map(x=>'<option>'+x+'</option>').join('')+'</select></div><small id="count"></small><div class="fileGrid"></div></article>'
 const q=$('main input'),select=$('select')
 function draw(){
 const term=q.value.toLowerCase().trim()
 const list=library.flatMap((f,i)=>(!select.selectedIndex||select.value===f.category)&&(f.title+' '+f.raw+' '+f.file).toLowerCase().includes(term)?[i]:[])
 $('#count').textContent=list.length+' of '+library.filter(Boolean).length+' files'
 $('.fileGrid').innerHTML=list.sort((a,b)=>(b>=30)-(a>=30)).map(i=>fileLink(i)).join('')||'<p>No files match those filters.</p>'
 }
 q.oninput=select.onchange=draw;draw()
}
const listOfParts=[5,6,7,8,31]
function parts(){
 const id=listOfParts.includes(+key)?+key:5
 const groups=(studyMode?library[id].raw:inventory[id]).split(/^## /m).slice(1).map(section=>{
 const name=section.split('\n')[0]
 const rows=section.split('\n').filter(l=>l.startsWith('|')).map(l=>l.slice(1,-1).split('|').map(v=>v.trim().replaceAll('**','')))
 return {name,head:rows[0],items:rows.slice(2)}
 }).filter(g=>g.items.length&&g.head[1]==='Part')
 main.innerHTML='<article class="inner wrap">'+intro('Spacecraft','Parts inventory','Browse the assemblies and estimated quantities for each vehicle. These conceptual lists group components into families. Manufacturing drawings and supplier specifications are outside the study.')+
 tabs(listOfParts.map((x,i)=>['parts/'+x,['Crew rocket','Transfer ship','Mars lander','Surface systems','Return systems'][i]]),'parts/'+id)+
 '<div class="filter">'+input('Find part','Find a part or system…')+(studyMode?A('file/'+id,'Read full list','file-text','button secondary'):'')+'</div><small id="count"></small><div id="groups"></div></article>'
 const q=$('main input')
 function draw(){
 const term=q.value.trim().toLowerCase()
 let count=0
 $('#groups').innerHTML=groups.map(g=>{
 const rows=g.items.filter(r=>(g.name+' '+r.join(' ')).toLowerCase().includes(term))
 count+=rows.length
 return !rows.length?'':'<section><h3>'+esc(g.name)+'</h3>'+table([g.head,...rows])+'</section>'
 }).join('')||'<p>No parts match your search.</p>'
 $('#count').textContent=count+' entries'
 }
 q.oninput=draw;draw()
}
function docHtml(f){
 const ext=fileKind(f)
 if(ext==='CSV')return table(csv.parse(f.raw.trim(),{skipEmptyLines:true}).data)
 if(ext!=='MD')return '<pre><code>'+esc(f.raw)+'</code></pre>'
 const equations=[]
 function eq(v,displayMode){
 const formula=katex.renderToString(v.trim(),{throwOnError:false,displayMode,strict:'ignore'})
 equations.push(displayMode?'<div class="equation">'+formula+'</div>':formula)
 return 'FORMULASLOT'+(equations.length-1)+'END'
 }
 const body=f.raw.replace(/^# .+\n/,'')
 .replace(/\x60\x60\x60mermaid[\s\S]*?\x60\x60\x60/g,()=>'<ol>'+phases.map(p=>'<li>'+A(p.slug,p.name)+'</li>').join('')+'</ol>')
 .replace(/\\\[([\s\S]*?)\\\]/g,(_,v)=>eq(v,true))
 .replace(/\\\((.+?)\\\)/g,(_,v)=>eq(v,false))
 .replace(/\]\(([^)]+)\)/g,(m,file)=>{
 const i=library.findIndex(f=>f?.file===file)
 if(i>=0)return '](#/file/'+i+')'
 return file.startsWith('images/')?'](assets/'+file.slice(7)+')':m
 })
 return marked.parse(body).replace(/FORMULASLOT(\d+)END/g,(_,i)=>equations[i])
}
async function reader(){
 const f=library[key],n=seq
 if(!f){files();return}
 const note= f.category==='Return'?'Six-person round trip. The estimates use ideal orbits and unverified hardware assumptions.':f.category==='Earlier study'?'Earlier round-trip proposal. Its timeline and budget differ from the DISEUS mission.':
 'Archived study. The 28.44 m/s transfer is one leg. Stage sizing omits the 6 t overhead. Timings and risk scores are estimates.'
 main.innerHTML='<article class="inner wrap"><div class="docHead">'+A('files','Mission files','folder-open')+'<button class="subtle" id="download">'+icon('download',16)+' Download '+fileKind(f)+'</button></div><div class="intro"><h1>'+esc(f.title)+'</h1><small>'+f.file+'</small></div>'+
 (f.category==='Math solver'?'':'<div class="notice">'+note+' '+A('program','Review assumptions')+'</div>')+
 '<div class="reader"><aside class="toc"></aside><div class="prose">Opening file…</div></div></article>'
 $('#download').onclick=()=>{
 const link=document.createElement('a');link.download=f.file
 const url=link.href=URL.createObjectURL(new Blob([f.raw],{type:'text/plain;charset=utf-8'}))
 link.click();setTimeout(()=>URL.revokeObjectURL(url),1200)
 }
 try{
 if(!window.katex)await loadJS('read')
 if(n!==seq)return
 $('.prose').innerHTML=docHtml(f)
 all('.prose table').forEach(t=>{if(!t.closest('.tablebox')){const box=document.createElement('div');box.className='tablebox';t.replaceWith(box);box.append(t)}})
 const heads=all('.prose h2')
 if(!heads.length){$('.toc').remove();$('.reader').classList.add('single')}
 else{
 $('.toc').innerHTML='<small>In this file</small>'+heads.map((h,i)=>'<a href="#/file/'+key+'/'+(i+1)+'">'+esc(h.textContent)+'</a>').join('')
 if(extra&&heads[+extra-1])requestAnimationFrame(()=>heads[+extra-1].scrollIntoView())
 }
 }catch(e){if(n===seq)$('.prose').innerHTML='<pre>'+esc(f.raw)+'</pre>';console.error(e)}
}
function program(){
 main.innerHTML='<article class="inner wrap">'+intro('Mission review','Cost and risk','Six launches for the transfer ship, three for advance cargo and one for the crew. These are mass-based estimates. The costs below use the original comparison prices.')+
 metrics([['Development','$125B'],['Ten flights','$41B'],['Base operations','$12.5B'],['Partial budget','$214.20B']])+
 '<div class="columns"><div><h2>What the round trip adds</h2><p>Four more flights add $19.68 billion with reserve to the earlier one-way estimate of $194.52 billion. The new subtotal includes a 20% reserve but leaves return development, hardware, testing, recovery and extra operations unpriced. Every additional $1 billion adds $1.2 billion with reserve. The $4.1 billion per flight is a comparison value. Actual contracts, vehicle availability and inflation could change the result. The subsystem spreadsheet overlaps several mass categories and uses separate illustrative costs.</p>'+
 A('math/cost','Explore cost assumptions','calculator','button secondary')+
 '<h2>Risks on the return</h2>'+table([['Phase','Evidence still needed'],['Mars ascent and docking','Cargo landing, stored propellant, orbital alignment and backup rendezvous'],['Orbit and cruise','Hydrogen retention for 713 days, debris protection, radiation shielding and recycling uptime'],['Earth recovery','Capsule separation, atmospheric heating, entry loads, parachutes and crew recovery']])+'<p>There are no validated risk scores for these phases. Scaling the same radiation example over 972 days gives 1.26 or 1.59 Sv depending on the assumed Mars orbit rate. These scenarios cannot predict a personal dose or establish safety.</p>'+ (studyMode?A('file/30/8','Compare radiation assumptions','book-open','subtle'):'')+'<h2>Original outbound risk scores</h2><p>The scores below combine chosen weights and judgments about severity. A score of 42.2 does not mean a 42.2% chance of failure. No measured probability of crew loss is available for this concept.</p>'+
 table([['Phase','Index / 100','Main uncertainties'],['Launch and docking','20.7','Ascent loads, orbital debris and docking contact'],['Cruise','37.1','Radiation, rotating structures, recycling and micrometeoroids'],['Mars landing','42.2','Heating, terrain, deceleration and dust']])+
 '<p>The study scales a <a class="source" href="https://science.nasa.gov/resource/radiation-exposure-comparisons-with-mars-trip-calculation/">NASA radiation comparison</a> by time to estimate approximately 0.60 Sv for cruise and the surface stay. Actual exposures depend on shielding geometry and solar activity. This estimate cannot establish safety for an individual.</p>'+
 (studyMode?'<h2>Checking the round trip</h2>'+A('file/33','Read the independent arithmetic check','calculator','subtle')+'<h2>The original nine checks</h2><p>The Python script checks eight arithmetic relationships and one text-encoding condition. All nine pass. They do not test physical feasibility or establish crew safety.</p><h3>Reading the source calculations</h3>'+
 '<p>The rocket appendix gives the correct final orbital speed. Its intermediate squared speed should read 58,806,784.49 m²/s². Using full precision, the exponents in the three stage mass ratios are 0.988816, 0.679811 and 0.725132 in flight order. See the <a class="source" href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/ideal-rocket-equation/">NASA Glenn rocket equation</a>.</p>'+
 '<p>The stage calculation adds the abort and fairing mass after sizing. The listed acceleration subtracts a constant Earth gravity and cannot predict seat loads. The docking estimate covers only the lower transfer. The return adds another 28.44 m/s.</p>'+
 '<p>The 85 t lander allocation differs from its estimated 85.05 t mass. The 4.5 t transit allowance and the separate supplies row in the budget must also be reconciled before adding loads. The surface power estimate omits seasonal outages. No safe landing angle or return capability has been established.</p></div><aside><h3>Check the numbers</h3>'+
 [30,32,33,11,12,13,14,9,22].map(i=>fileLink(i,true)).join('')+'</aside>':'</div><aside><h3>Explore the mission</h3>'+navList(phaseLinks)+'</aside>')+'</div></article>'
}
const labs=[
 ['orbit','Orbit','Circular orbit','Altitude changes how fast the taxi circles Earth. Compare the lower phasing orbit with the orbit of DISEUS.',[['Altitude',200,1000,400,5,'km']],4,3],
 ['wheel','Gravity','Artificial gravity','The radius is fixed at 37.7 m. Compare the acceleration at the rim with standard Earth gravity.',[['Rotation',0,6,3,.1,'rpm']],9,7],
 ['stores','Supplies','Life support','The study assumes 75% oxygen recovery, 85% water recovery and a 30% contingency. Choose a phase or the entire journey.',[['Crew',1,12,6,1,'people'],['Duration',1,1100,258.8657589,.0000001,'days']],30,5],
 ['power','Solar','Solar power','The study assumes 30% efficient panels, 75% atmospheric transmission and a whole-day averaging factor of 0.25.',[['Continuous load',10,100,50,1,'kW'],['Output after dust',20,100,85,1,'%']],9,16],
 ['entry','Landing','Touchdown energy','Change the mass in motion and see how energy scales with speed. The baseline uses only the payload mass.',[['Moving mass',10,90,45,1,'t'],['Speed',0,5,2,.1,'m/s']],9,15],
 ['cost','Cost','Round-trip budget','The original development and operations figures are fixed. Set extra costs for new hardware, testing and operations. Zero leaves these costs unpriced.',[['Launch count',1,16,10,1,'flights'],['Cost per launch',.1,10,4.1,.1,'$B'],['Reserve',0,50,20,1,'%'],['Extra costs',0,200,0,1,'$B']],30,10]
]
function mathPage(){
 const [slug,label,title,description,controls,id,section]=labs.find(l=>l[0]===key)||labs[0]
 main.innerHTML='<article class="wrap inner">'+intro('Mission math','Calculations','Adjust the inputs to see how each result changes. The equation shows the values you selected.')+
 tabs(labs.map(([id,n])=>['math/'+id,n]),'math/'+slug)+'<div class="lab calc"><div class="spec"><h2>'+title+'</h2><p>'+description+'</p>'+
 controls.map(([name,min,max,val,step,unit],i)=>'<label class="control"><span>'+name+'<output></output></span><input type="range" min="'+min+'" max="'+max+'" step="'+(step<.001?'any':step)+'" value="'+val+'" aria-label="'+name+'"></label>').join('')+
 '<button class="subtle" id="reset">'+icon('rotate-ccw',16)+'Reset inputs</button></div><div class="answer" aria-live="polite"></div></div>'+
 (studyMode?'<div class="columns"><div><h2>Step-by-step derivations</h2>'+[30,32,4,9,13,14,34].map(i=>fileLink(i)).join('')+'</div><aside><h3>Related study</h3>'+A('return','Explore the return orbit','orbit','more')+[33,0,11,12].map(i=>fileLink(i,true)).join('')+A('program','Review assumptions','info','more')+'</aside></div>':buttons(A('return','Explore the return orbit','orbit','more'),A('program','Cost and risk','waypoints','more')))+'</article>'
 if(slug==='stores')$('#reset').insertAdjacentHTML('beforebegin','<div class="presets"><button data-days="180">Surface stay</button><button data-days="258.8657589">Cruise</button><button data-days="'+trip.orbit+'">Mars orbit</button><button data-days="'+trip.total+'">Round trip</button></div>')
 const controlsUI=all('.control input'),fmt=(x,n=2)=>x.toLocaleString('en-US',{maximumFractionDigits:n})
 function calculate(){
 const [a,b,c,d]=controlsUI.map((el,i)=>{
 const unit=controls[i][5]
 el.previousElementSibling.querySelector('output').textContent=fmt(+el.value,3)+' '+unit
 return +el.value
 })
 let rows,expr,steps
 if(slug==='orbit'){
 const r=a+6378.137,v=Math.sqrt(398600.4418/r)
 expr='v = √(μ / r)';steps='√(398600.4418 / '+fmt(r,3)+')'
 rows=[['Circular speed',fmt(v,4)+' km/s'],['Period',fmt(2*Math.PI*r/v/60)+' min'],['Orbit radius',fmt(r,3)+' km']]
 }else if(slug==='wheel'){
 const omega=2*Math.PI*a/60,g=omega**2*37.7
 expr='a = ω² × r';steps='(2π × '+a+' / 60)² × 37.7'
 rows=[['Acceleration',fmt(g,3)+' m/s²'],['Earth gravity',fmt(g/9.80665*100)+'%'],['Rim speed',fmt(omega*37.7)+' m/s']]
 }else if(slug==='stores'){
 const total=a*b*1.3
 expr='Mass = crew × days × daily load × 1.3';steps=a+' × '+fmt(b,5)+' × (0.21 + 0.62 + 0.75) × 1.30'
 rows=[['Total',fmt(total*1.58)+' kg'],['Oxygen',fmt(total*.21)+' kg'],['Food',fmt(total*.62)+' kg'],['Water',fmt(total*.75)+' kg']]
 }else if(slug==='power'){
 const flux=1361/1.523679**2*.3*.75*b/100*.25
 expr='Area = load / mean output';steps=fmt(1000*a)+' W / '+fmt(flux,4)+' W/m²'
 rows=[['Array area',fmt(1000*a/flux)+' m²'],['Mean output',fmt(flux)+' W/m²'],['Night storage',fmt(a*24.6597/2*1.3/.8)+' kWh']]
 }else if(slug==='entry'){
 expr='E = ½ × m × v²';steps='0.5 × '+fmt(a*1000)+' × '+b+'²'
 rows=[['Kinetic energy',fmt(.5*a*b*b*1000)+' J'],['Mass',fmt(a*1000)+' kg']]
 }else{
 expr='Budget = subtotal × (1 + reserve)';steps='(125 + '+a+' × '+b+' + 12.5 + '+d+') × '+fmt(1+c/100)
 rows=[[d?'Scenario':'Partial budget','$'+fmt((137.5+a*b+d)*(1+c/100),3)+'B'],['Launches','$'+fmt(a*b)+'B'],['Reserve','$'+fmt((137.5+a*b+d)*c/100,3)+'B']]
 }
 $('.answer').innerHTML='<small>'+rows[0][0]+'</small><strong>'+rows[0][1]+'</strong><code>'+expr+'<br>'+steps+'</code>'+rows.slice(1).map(([k,v])=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>').join('')+(studyMode?A('file/'+id+'/'+section,'View derivation','book-open','subtle'):'')
 }
 all('[data-days]').forEach(b=>b.onclick=()=>{controlsUI[1].value=b.dataset.days;calculate()})
 controlsUI.forEach(el=>el.oninput=calculate)
 $('#reset').onclick=()=>{controlsUI.forEach((el,i)=>el.value=controls[i][3]);calculate()}
 calculate()
}

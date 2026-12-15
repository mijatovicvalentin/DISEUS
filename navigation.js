const pageNames={'':'Mission to Mars',timeline:'Mission timeline',vehicles:'3D vehicle explorer',vehicle:'Spacecraft',math:'Calculations',program:'Cost and risk',parts:'Parts inventory',gallery:'Gallery',files:'Mission files'}
const sitePages=[...phaseLinks,...craftLinks,...infoLinks,['','Overview']]
sitePages.push(['math/orbit','Orbital speed and period'],['math/wheel','Artificial gravity'],['math/stores','Life support'],['math/power','Solar field and storage'],['math/entry','Touchdown energy'],['math/cost','Program budget'])
const input=(label,placeholder)=>`<label class="searchbox">${icon('search')}<input type="search" aria-label="${label}" placeholder="${placeholder}"></label>`
function search(){
 show(`<div class="searchPanel"><h2 class="dialogHead">Search DISEUS</h2>${input('Search DISEUS','Search the mission…')}<div class="results"></div></div>`)
 const q=$('dialog input')
 function update(){
 const term=q.value.toLowerCase().trim()
 const list=sitePages.filter(([slug,title])=>(title+' '+slug).toLowerCase().includes(term))
 const titles=!studyMode?[]:library.flatMap((f,i)=>f.title.toLowerCase().includes(term)?[i]:[])
 const matches=studyMode&&term?library.flatMap((f,i)=>!titles.includes(i)&&(f.raw+' '+f.file).toLowerCase().includes(term)?[i]:[]):[]
 const res=navList(list)+(studyMode?[...titles,...matches].map(id=>fileLink(id)).join(''):'')
 $('.results').innerHTML=res||'<p>No results. Try “orbit” or “solar”.</p>'
 }
 q.oninput=update;update();q.focus()
}
function run(){
 seq++;viewer?.stop();viewer=null
 if(modal.open)modal.close()
 ;[route='',key='',extra='']=location.hash.replace(/^#\/?/,'').split('/')
 const i=phases.findIndex(p=>p.slug===route)
 if(!studyMode&&['files','file'].includes(route)){
   route='math'
   history.replaceState(null,'','#/math')
 }
 document.title='DISEUS | '+(phases[i]?.name||pageNames[route]||(studyMode&&library[key]?.title)||'Mission explorer')
 chrome()
 if(i>=0)phase(i)
 else ({timeline,vehicle:vehicles,vehicles,files,parts,program,math:mathPage,file:reader,gallery:galleryPage}[route]||home)()
 window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!e.target.closest('.menu'))collapse()
 if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}
 if(!b)return
 const d=b.dataset
 if(b.tagName==='A'&&b.hash&&modal.open)modal.close()
 if(b.hash===location.hash&&b.hash&&b.hash!=='#content')window.scrollTo(0,0)
 if('slide'in d){scene=(scene+scenes.length+Number(d.slide))%scenes.length;highlight()}
 if('film'in d)film(+d.film)
 if('photo'in d)lightbox(+d.photo)
 if('close'in d)modal.close()
 if('search'in d)search()
 if('explore'in d)$('#phases').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 if('nav'in d)show(`<div class="menuPanel">${brand}${A('','Overview')}<h3>Mission phases</h3>${navList(phaseLinks)}<h3>Spacecraft</h3>${navList(craftLinks)}<h3>Resources</h3>${navList(infoLinks)}</div>`)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')collapse()
 if(['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName))return
 if(e.key==='/'&&!modal.open){e.preventDefault();search()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
 const d=e.key==='ArrowRight'?1:-1
 if(modal.open)dialogKey?.(d)
 else if(!route){scene=(scene+scenes.length+d)%scenes.length;highlight()}
 }
})
window.addEventListener('hashchange',run)
run()

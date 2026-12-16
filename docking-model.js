// Distances in m, time in s, angles in radians except leadDeg.
function dockingModel({lowKm=350,leadDeg=20,minutes=20,speed=0.10}={}){
 const {PI,sqrt,sin,cos,asin,atan2,hypot,exp}=Math
 if(![lowKm,leadDeg,minutes,speed].every(Number.isFinite)||lowKm<300||lowKm>380||
   leadDeg<10||leadDeg>40||minutes<15||minutes>40||speed<.05||speed>.1)throw RangeError('Outside docking study range')
 const mu=3.986004418e14,R=6378137,H=R+400000,L=R+lowKm*1000
 const a=(H+L)/2,e=(H-L)/(H+L),rad=PI/180,lead=leadDeg*rad
 const n=sqrt(mu/H**3),nl=sqrt(mu/L**3),nt=sqrt(mu/a**3),half=PI/nt
 const vH=n*H,vL=nl*L,vA=sqrt(mu*(2/H-1/a)),vP=sqrt(mu*(2/L-1/a))
 const burns=[vA-vH,vL-vP,vP-vL,vH-vA],transfer=burns.reduce((sum,v)=>sum+Math.abs(v),0)
 const ahead=asin(1000/H),gain=PI-n*half,drift=nl-n
 // At apogee the taxi is slower. Finishing behind would cause an earlier
 // close pass on the climb, so finish ahead and approach the forward port.
 const coast=(lead+ahead-2*gain)/drift,elapsed=coast+2*half
 // Continuous unwrapped angle. Use anomaly measured from the ellipse's perigee.
 function track(t){
  if(t<0||t>elapsed+1e-6)throw RangeError('Time outside phase')
  const down=t<half,up=t>=half+coast
  let r=L,delta=gain+drift*(t-half)
  if(down||up){
   const u=down?t:t-half-coast,M=nt*u+(down?-PI:0)
   let E=M
   for(let i=0;i<5;i++)E-=(E-e*sin(E)-M)/(1-e*cos(E))
   r=a*(1-e*cos(E))
   let theta=atan2(sqrt(1-e*e)*sin(E),cos(E)-e)
   if(down&&theta>0)theta-=2*PI
   if(up&&theta<0&&u>half/2)theta+=2*PI
   delta=(down?PI:gain+drift*coast)+theta-n*u
  }
  const gap=lead-delta
  return {r,gap,range:hypot(H-r,2*sqrt(H*r)*sin(gap/2)),phase:down?'Descending':up?'Climbing':'Lower orbit'}
 }
 // LVLH position of the taxi centre at handoff. The exact circular offset
 // makes its rotating-frame velocity zero, even though its inertial velocity differs.
 const y0=1000,x0=-(y0**2)/(H+sqrt(H**2-y0**2)),offset=40,finalGap=30
 const y1=offset+finalGap,T=minutes*60
 function blocks(t){
  const u=n*t,c=cos(u),s=sin(u),k=2*sin(u/2)**2
  return {c,s,A:s/n,B:2*k/n,D:(4*s-3*u)/n,X:(1+3*k)*x0,Y:y0+6*(s-u)*x0}
 }
 const {A,B,D,X,Y}=blocks(T),det=A*D+B*B
 const vx=(-D*X-B*(y1-Y))/det,vy=(-B*X+A*(y1-Y))/det
 function local(t){
  const {c,s,A,B,D,X,Y}=blocks(t)
  return {x:X+A*vx+B*vy,y:Y-B*vx+D*vy,
   dx:3*n*s*x0+c*vx+2*s*vy,dy:6*n*(c-1)*x0-2*s*vx+(4*c-3)*vy}
 }
 const finish=local(T),depart=hypot(vx,vy),brake=hypot(finish.dx,finish.dy)
 const trim=2*n*finalGap,run=finalGap/speed,near=depart+brake+speed+trim
 const used=transfer+near,idealTime=elapsed+T+run
 const ve=300*9.80665,m0=30000,ship=753369.01
 const taxi=m0*exp(-used/ve),spent=m0-taxi,allocation=m0*(1-exp(-150/ve))
 const reduced=taxi*ship/(taxi+ship),impulse=reduced*speed,energy=.5*impulse*speed
 const freeX=-2*(1-cos(n*run))*speed/n
 const phaseSensitivity=H*drift,plane=2*vH*sin(.1*rad/2)
 const positionError=hypot(finish.x,finish.y-y1)
 return {lowKm,leadDeg,minutes,speed,mu,R,H,L,a,e,lead,rad,n,nl,nt,half,vH,vL,vA,vP,burns,transfer,
  ahead,gain,drift,coast,elapsed,track,x0,y0,offset,finalGap,y1,T,A,B,D,X,Y,det,vx,vy,local,
  finish,depart,brake,trim,run,near,used,idealTime,ve,m0,taxi,ship,spent,allocation,reduced,impulse,
  energy,freeX,phaseSensitivity,plane,positionError}
}
// Nonlinear two-body field expressed in the rotating target frame. Integrate
// the same initial conditions without linearizing the gravity gradient.
function dockingResidual(m){
 const {H,n,mu,T,x0,y0,vx,vy}=m
 function derivative([x,y,u,v]){
  const k=mu/Math.hypot(H+x,y)**3,n2=n*n
  return [u,v,(n2-k)*(H+x)+2*n*v,(n2-k)*y-2*n*u]
 }
 const advance=(q,d,h)=>q.map((v,i)=>v+h*d[i])
 let q=[x0,y0,vx,vy]
 const steps=Math.ceil(T/2),h=T/steps
 for(let j=0;j<steps;j++){
  const a=derivative(q),b=derivative(advance(q,a,h/2))
  const c=derivative(advance(q,b,h/2)),d=derivative(advance(q,c,h))
  q=q.map((v,i)=>v+h*(a[i]+2*b[i]+2*c[i]+d[i])/6)
 }
 return {radial:q[0],along:q[1]-m.y1,miss:Math.hypot(q[0],q[1]-m.y1),
  velocityMiss:Math.hypot(q[2]-m.finish.dx,q[3]-m.finish.dy)}
}
if(typeof module!=='undefined')module.exports={dockingModel,dockingResidual}

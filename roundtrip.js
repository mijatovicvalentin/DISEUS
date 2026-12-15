// SI units except where a field name gives another unit. All days are 86,400 s.
function roundTrip(surfaceDays=180) {
  const {PI, sqrt, exp, ceil}=Math, day=86400
  const au=149597870700, sun=1.32712440018e20, earth=3.986004418e14, mars=4.282837e13
  const rE=au,rM=au*1.523679,a=(rE+rM)/2
  const nE=day*sqrt(sun/rE**3),nM=day*sqrt(sun/rM**3)
  const leg=PI*sqrt(a**3/sun)/day
  // At Mars arrival, Mars is at pi and Earth is at nE*leg.
  // Choose the first nonnegative wait that closes the second half-ellipse.
  const synodic=2*PI/(nE-nM)
  const wait=(4*PI-2*nE*leg)/(nE-nM)
  const total=2*leg+wait
  if(!Number.isFinite(surfaceDays)||surfaceDays<0||surfaceDays>wait)throw RangeError('Outside the first return window')
  const orbit=wait-surfaceDays
  const degrees=x=>x*180/PI
  const lead=degrees(PI-nM*leg),lag=degrees(nE*leg-PI)
  const vM=sqrt(sun/rM),vE=sqrt(sun/rE)
  const slow=sqrt(sun*(2/rM-1/a)),fast=sqrt(sun*(2/rE-1/a))
  const excessM=vM-slow,excessE=fast-vE
  const injection=(mu,r,v)=>sqrt(v*v+2*mu/r)-sqrt(mu/r)
  const tei=injection(mars,3389500+250000,excessM)
  const tmi=injection(earth,6378137+400000,excessE)
  const out=tmi+150+tei,back=tei+150
  const approach=sqrt(excessE**2+2*earth/(6378137+120000))
  const loads=days=>{
    const people=days*6
    const oxygen=people*.84*.25*1.3,food=people*.62*1.3,water=people*5*.15*1.3
    return {days,people,oxygen,food,water,sum:oxygen+food+water}
  }
  const cruise=loads(leg),station=loads(orbit),surface=loads(surfaceDays),all=loads(total)
  const fuel=(dv,isp,dry)=>dry*Math.expm1(dv/(isp*9.80665))
  const ascent=fuel(4100,360,21000)
  const ascentWet=21000+ascent
  const descent=fuel(1200,360,52000)
  const lander=52000+12000+descent
  // Retain full stores as waste or reserve, without credit for venting or disposal.
  const stores=Math.max(4500,2*cruise.sum+station.sum)
  const surfaceExtra=Math.max(0,surface.sum-loads(180).sum)
  const inert=1.10*(193000+12000+stores)
  const homeFuel=fuel(back,900,inert)
  const marsDeparture=inert+homeFuel
  const delivered=marsDeparture+lander
  const outFuel=fuel(out,900,delivered)
  const launch=delivered+outFuel
  const cargo=ceil(launch/130000)
  // Sensitivity case: pre-position a scaled cargo lander with its own 40 t tug.
  const cargoLander=(ascentWet+surfaceExtra)*lander/45000
  const freight=(cargoLander+40000)*exp(out/(900*9.80665))
  const freightLaunches=ceil(freight/130000)
  const launchCount=cargo+freightLaunches+1
  const partialCost=1.2*(125+4.1*launchCount+12.5)
  const flow=450000/(900*9.80665)
  const teiFuel=marsDeparture*(1-exp(-tei/(900*9.80665)))
  const pot=1361/(1.523679**2)*.3*.75*1200/1000
  const scienceEnergy=50*surfaceDays*24,habEnergy=80*(total-surfaceDays)*24
  const doseMin=2*leg/540+wait/1500,doseMax=2*leg/540+surfaceDays/1500+orbit/540
  return {a,nE,nM,leg,synodic,wait,total,lead,lag,orbit,vM,vE,slow,fast,excessM,excessE,tei,tmi,out,back,approach,
    cruise,station,surface,all,ascent,ascentWet,descent,lander,stores,surfaceExtra,inert,homeFuel,marsDeparture,
    delivered,outFuel,launch,cargo,cargoLander,freight,freightLaunches,launchCount,partialCost,flow,teiFuel,teiSeconds:teiFuel/flow,pot,scienceEnergy,habEnergy,doseMin,doseMax}
}
const trip=roundTrip()
if(typeof module!=='undefined')module.exports=roundTrip

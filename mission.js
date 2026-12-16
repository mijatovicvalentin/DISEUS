const phases=[
{slug:'launch',name:'Launch & ascent',title:'Launch and ascent',photo:'ascent',time:'T+0 to 8.2 min',lead:'Three stages lift a six-person crew taxi into low Earth orbit. The much larger DISEUS is already waiting there.',metrics:[['Liftoff mass','499.9 t'],['Taxi mass','30 t'],['Powered ascent','492 s'],['Orbit target','400 km']],links:[3,4,5],film:3,sections:[
['Start with the payload','The design starts with a 30-tonne crew taxi that carries the astronauts, docking equipment and short-duration life support. In the round-trip scenario six cargo flights bring DISEUS to Earth orbit. Three earlier launches send the Mars ascent vehicle and cargo ahead. The crew flight comes last.'],
['Size the stages from the top down','The upper stage carries the taxi. The middle stage carries both, and the booster carries the entire stack. The worked example uses the ideal rocket equation to estimate each stage’s starting mass. Select “Separate stages” on the model to see how they fit together.'],
['Account for the remaining mass','The study adds 6 tonnes for the abort system and fairing after sizing the stages. Those components still have to be lifted. This omission means the stated velocity margin needs a new mass calculation before it can be relied on.'],
['What the ascent numbers mean','The three burn times add to 491.66 seconds. Coasting and separation intervals would add time. The 31 kPa pressure estimate uses a single assumed altitude and speed. Finding peak dynamic pressure would require a full trajectory.']
],table:[['Stage','Wet mass','Dry mass','Propellant','Burn time'],['First','333.47 t','23.34 t','310.13 t','133.8 s'],['Second','87.90 t','8.79 t','79.11 t','174.6 s'],['Third','42.48 t','5.10 t','37.38 t','183.3 s']]},
{slug:'orbit',name:'Earth orbit',title:'Into Earth orbit',photo:'earth',time:'First orbit',lead:'At 400 km, the crew taxi circles Earth in about 93 minutes. A temporary lower orbit lets it gain on DISEUS.',metrics:[['Altitude','400 km'],['Speed','7.67 km/s'],['Inclination','28.5°'],['Period','92.56 min']],links:[4,1,13],film:10,sections:[
['From climbing to orbiting','The crew taxi separates from the last stage. At orbital speed, the path of a freely falling spacecraft curves around Earth. The crew experience weightlessness while Earth’s gravity continues to act on them.'],
['Closing the gap','The crew taxi and DISEUS would keep roughly the same angular separation if both remained in the same circular orbit. The study puts the taxi temporarily at 350 km, where each revolution takes about 61 seconds less.'],
['Interpreting the clock','For a 20° lead, the original approximation gives 7.76 hours. Using both circular periods in the relative angular speed gives 7.67 hours. Both estimates leave out travel between the orbits and the final approach. Neither gives a docking time.']
],table:[['Circular orbit','Radius','Orbital speed','Period'],['DISEUS','6,778 km','7.669 km/s','5,553.62 s'],['Phasing orbit','6,728 km','7.697 km/s','5,492.29 s']]},
{slug:'docking',name:'Rendezvous & docking',title:'Docking with DISEUS',photo:'dock',time:'After orbital phasing',lead:'The crew taxi returns to the transfer ship’s altitude, matches its motion and meets the docking port on the central hull.',metrics:[['Crew','6'],['Target orbit','400 km'],['Orbit changes','56.88 m/s'],['Closing speed','0.10 m/s']],links:[4,5,6],film:16,sections:[
['One trip down, another back up','The two changes of speed in the source calculation move the taxi from a 400 km circular orbit to a 350 km circular orbit. Their magnitudes add to 28.44 m/s. A symmetric return brings the total to 56.88 m/s before approach and corrections.'],
['Two different speeds','Both vehicles travel around Earth at nearly 7.67 km/s. What matters at contact is the small difference between their velocities. In the film the capsule approaches the fixed hub while the habitat rotates separately. The study assumes a final closing speed of 0.10 m/s.'],
['Moving the crew aboard','The concept calls for a mechanical connection, seal checks and pressure equalization before the hatches open. The six astronauts can then enter the transfer ship. Docking tolerances, contact forces and abort trajectories still require analysis.']
],table:[['Budget item','Change in speed'],['Lower orbit transfer','28.44 m/s'],['Return to DISEUS altitude','28.44 m/s'],['Proximity operations allowance','10 m/s'],['Remaining allowance within 150 m/s','83.12 m/s']]},
{slug:'transit',name:'Mars transfer',title:'The voyage to Mars',photo:'ship',time:'258.9 days',lead:'DISEUS follows a long arc around the Sun. Inside the rotating habitat, the floor pushes against the crew’s feet with about the same acceleration they would feel on Mars.',metrics:[['Transit','258.9 days'],['Departure mass','600.6 t'],['Wheel diameter','75.4 m'],['Spin rate','3 rpm']],links:[6,9,13],film:27,sections:[
['Assemble in Earth orbit','A central spine carries the docking port, solar arrays, tanks and propulsion system. Spokes connect the hub to the habitat wheel. The 310.75-tonne pre-propellant estimate includes the Mars lander and a 10% integration allowance.'],
['A moving destination','The transfer ellipse touches Earth’s orbit at one end and Mars’s orbit at the other. The study assumes circular, coplanar planetary orbits and a departure when Mars is about 44.3° ahead. That gives a reference duration independent of any particular launch date.'],
['Life on the rim','A 37.7 m radius at three revolutions per minute produces about 3.72 m/s² at the rim. Near the axis the effect fades. The concept places a storm shelter, exercise equipment, medical supplies and recycling systems on board. The long-term health effects of this rotation remain uncertain.'],
['Braking at Mars','The concept assumes nuclear thermal propulsion and 289.9 tonnes of propellant. Its ideal velocity budget treats the burns as instantaneous. The proposed long burn times make finite-burn trajectory analysis essential.']
],table:[['Transfer segment','Velocity budget'],['Leave Earth orbit','3.569 km/s'],['Course corrections','0.150 km/s'],['Enter Mars orbit','2.097 km/s'],['Total','5.816 km/s']]},
{slug:'landing',name:'Mars landing',title:'Descent to Mars',photo:'lander',time:'After Mars orbit insertion',lead:'DISEUS remains in a 250 km orbit. A separate lander carries all six astronauts through the atmosphere to the surface.',metrics:[['Parking orbit','250 km'],['Entry mass','~85 t'],['Aeroshell','18 m'],['Surface load','45 t']],links:[7,9,2],film:28,sections:[
['Separate the lander','The study assumes one to three days of orbital checks. The astronauts board a roughly 85-tonne lander. Leaving the wheel, tanks and transfer engines in orbit greatly reduces the mass that must reach the surface.'],
['Pass through the atmosphere','The entry calculation gives about 3.50 km/s at 125 km altitude. Its −1.86° flight-path angle comes from one orbital geometry. The calculation does not establish a safe entry corridor. Atmospheric variation, heating and vehicle stability remain open questions.'],
['Slow the final descent','The lander uses an aeroshell to encounter the atmosphere, then relies on propulsion for the final descent. The estimate assumes 21.05 tonnes of propellant and a 7-tonne descent stage. A 45-tonne surface load at 2 m/s has 90 kJ of kinetic energy before accounting for the stage.']
],table:[['Mass allocation','Model value'],['Surface equipment and crew systems','45 t'],['Descent hardware','7 t'],['Descent propellant','21.05 t'],['Aeroshell and thermal protection','12 t'],['Combined mass','85.05 t']]},
{slug:'surface',name:'Surface operations',title:'Living on Mars',photo:'base',time:'180 days',lead:'Six people spend 1,080 person-days on the surface. Their habitat needs power after sunset and enough stored supplies to cover recycling losses.',metrics:[['Surface stay','180 days'],['Solar field','2,000 m²'],['Power target','50 kW'],['Storage','1,002 kWh']],links:[8,9,11],film:32,sections:[
['First week','The crew would activate the habitat, communications mast, batteries and solar field. The model assumes about 28 watts of average output per square metre over a Martian day. It leaves local seasons and extended dust storms unresolved.'],
['Days 8 through 30','The crew checks life support, prepares suits and surveys the area. Oxygen and water recovery reduce resupply mass. The calculation includes a 30% allowance on replacement supplies. Initial loop inventory and emergency stocks need separate sizing.'],
['Days 31 through 180','The plan shifts to science and maintenance. Food is the largest unrecycled daily input. Charging batteries during daylight keeps the habitat powered through an assumed 12.33-hour night.'],
['Where the study ends','This version ends after six months on Mars. An earlier study explored a return flight using a different vehicle and timetable. A credible plan for crew return or sustained habitation is still needed.']
],table:[['Supply','Cruise','Surface'],['Oxygen','424 kg','295 kg'],['Food','1,252 kg','870 kg'],['Water','1,514 kg','1,053 kg'],['Total','3,190 kg','2,218 kg']]}
]
const gallery=[
 ['pad','Before liftoff','The crew rocket at the launch complex in Florida.'],
 ['ascent','Above the clouds','The three-stage launch vehicle climbs over the Atlantic.'],
 ['earth','The orbital horizon','Earth seen from the crew taxi in low orbit.'],
 ['dock','Final approach','The capsule and forward docking port above Earth.'],
 ['ship','DISEUS in orbit','The original rotating-habitat concept with a docked lander.'],
 ['design','The transfer ship','An early layout study of the wheel, truss, arrays and tanks.'],
 ['mars','Mars from orbit','The crew’s destination after nearly nine months in transit.'],
 ['lander','Descent over Mars','The lander approaching its touchdown site.'],
 ['base','Surface habitat','A solar field and crew quarters at sunset on Mars.'],
 ['legacy','Earlier return concept','A separate study featuring a return capsule and Mars ascent vehicle.'],
 ['sky','Over the Atlantic','Clouds at sunrise, the backdrop for the ascent sequence.']
]
const scenes=[
 ['pad','Kennedy Space Center, Florida','Project Lazarus','Follow six astronauts from liftoff at Kennedy Space Center to a 180-day stay on the surface of Mars.','launch'],
 ['earth','Low Earth orbit','Earth orbit','Watch the crew taxi enter a 400 km orbit and close the distance to DISEUS.','orbit'],
 ['dock','Forward docking port','Docking','A small crew taxi meets a rotating transfer ship above Earth.','docking'],
 ['ship','DISEUS transfer ship','Deep space','Explore a 75-metre habitat wheel and the 259-day journey to Mars.','transit'],
 ['mars','Mars orbit','Mars arrival','Follow the lander from a 250 km parking orbit through the Martian atmosphere.','landing'],
 ['base','Mars surface','Life on Mars','Explore the habitat, solar field and supplies for six months on Mars.','surface']
]

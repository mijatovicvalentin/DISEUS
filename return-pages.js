const homeMath = 30, homeParts = 31;
phases[3].metrics[1][1] = "753.4 t", phases[3].sections[0][1] = "In the return study the spine carries a separate Earth capsule, retained supplies and the Mars lander. The ship must also transport 68.49 t of homeward propellant to Mars. Its revised Earth departure mass is 753.37 t.", phases[3].sections[3][1] = "The return study budgets 363.59 t of outbound nuclear thermal propellant, plus 68.49 t for the trip home. The vehicle would need new tanks, long-duration cooling and a validated finite-burn trajectory.", phases[3].links = [6, 30, 9], phases[5].sections[3] = ["Preparing to leave", "A separate cargo campaign would have delivered the ascent vehicle before the crew left Earth. After 180 days on the ground the astronauts must reach the orbiting ship and wait for the return alignment."], phases.push(
  { slug: "ascent", name: "Mars ascent", title: "Back to DISEUS", photo: "liftoff", time: "Day 439", film: 36, lead: "After six months on Mars, the crew leaves the habitat behind. A separately delivered vehicle carries the astronauts back to the ship in orbit.", metrics: [["Ascent mass", "67.08 t"], ["Propellant", "46.08 t"], ["Orbit target", "250 km"], ["Orbit period", "111 min"]], links: [30, 31, 32], sections: [
    ["The return starts before launch", "A cargo tug would deliver a dedicated ascent vehicle ahead of the astronauts. The earlier lander can carry 45 tonnes to the surface. The ascent vehicle alone exceeds that capacity by about 22 tonnes. Advance delivery is a major open design problem."],
    ["Meeting the rotating ship", "The ascent cabin must reach the same orbit and match the fixed docking port on the central hull. The ship and taxi travel at roughly 3.43 km/s relative to Mars. Contact depends on their much smaller relative motion."],
    ["The long wait", "The crew moves into the habitat and leaves the ascent cabin behind. The reference calendar allows roughly 274 days for local flight, checks and waiting in orbit. A missed window could add another 780 days. The present supplies cannot cover that delay."]
  ], table: [["Ascent allocation", "Mass"], ["Hardware", "18 t"], ["Crew and equipment allowance", "3 t"], ["Propellant", "46.08 t"], ["Total", "67.08 t"]] },
  { slug: "return", name: "Return to Earth", title: "The flight home", photo: "homebound", time: "Day 713 to day 972", film: 46, lead: "Earth must move into the right position while DISEUS crosses the solar system. Explore the orbit and see why a six-month surface stay still leaves nine months to wait.", metrics: [["Mars departure", "Day 713"], ["Return cruise", "258.9 days"], ["Return fuel load", "68.49 t"], ["Full journey", "972.1 days"]], links: [30, 32, 31], sections: [
    ["Waiting for Earth", "When DISEUS first reaches Mars, Earth is 75.14° ahead. To meet the crew on the return ellipse, Earth must instead trail Mars by 75.14° at departure. The planets take 454.36 days to reach that alignment."],
    ["Carrying the return fuel", "The same transfer ship makes both crossings. Its ideal departure burn from Mars lasts about 21 minutes at the assumed thrust. A burn that long requires a more detailed trajectory. The most difficult storage assumption is retaining the return hydrogen for about 713 days."],
    ["Maintaining a habitable ship", "The six-person rotating habitat needs recycling, shielding, exercise equipment and backup systems for both cruises and the time in orbit. The 11.98 t supply estimate assumes the same oxygen and water recovery on the ship and on Mars."]
  ], table: [["Ship mass ledger", "Tonnes"], ["Earth departure", "753.37"], ["After outbound burns", "389.78"], ["After releasing lander", "304.73"], ["After return burns", "236.24"]] },
  { slug: "recovery", name: "Earth recovery", title: "Home on Earth", photo: "recovery", time: "Day 972", film: 52, lead: "The crew transfers into a dedicated entry capsule. DISEUS passes Earth on a separate trajectory while the capsule returns the astronauts to the ocean.", metrics: [["Crew", "6"], ["Capsule allowance", "12 t"], ["Approach speed", "11.46 km/s"], ["Kinetic energy", "788 GJ"]], links: [30, 31, 32], sections: [
    ["Two different destinations", "The capsule has to work after almost three years in space. Its independent life support, guidance, thermal protection and recovery systems would all need long-duration qualification. Keeping DISEUS out of the atmosphere avoids a major capture burn. Its eventual disposal remains unresolved."],
    ["Energy at the atmosphere", "The study combines Earth’s gravity with the incoming excess speed to find the speed at a nominal altitude of 120 km. The kinetic energy describes the moving capsule. It cannot determine heat shield thickness, maximum deceleration or a safe entry angle."],
    ["Ocean recovery", "The concept includes atmospheric braking, parachutes, flotation and retrieval by a recovery team. The film illustrates one possible ending. No landing zone, weather limits or medical recovery protocol have been established."]
  ], table: [["Quantity", "Reference"], ["Excess speed", "2.945 km/s"], ["Interface altitude", "120 km"], ["Inertial speed", "11.461 km/s"], ["Entry load qualification", "Open"]] }
), scenes[0][3] = "Follow six astronauts from liftoff to Mars, through a 180-day surface stay and back to Earth.", scenes.push(["liftoff", "Mars surface", "Mars ascent", phases[6].lead, "ascent"], ["homebound", "Interplanetary cruise", "The flight home", phases[7].lead, "return"], ["recovery", "Earth recovery", "Splashdown", phases[8].lead, "recovery"]), gallery.splice(8, 0, ["liftoff", "Leaving Mars", "The six-person ascent vehicle lifts away from the surface."], ["rejoin", "Rendezvous at Mars", "The crew arrives at the central hub."], ["homebound", "Earth approach", "The capsule separates for direct entry."], ["recovery", "Ocean recovery", "The final stage of the mission concept."]);
function returnExplorer() {
  const host = $("#homeLab");
  host.innerHTML = `<section class="lab orbitLab"><div class="diagram">
 <svg viewBox="-270 -234 540 468" role="img" aria-label="Animated diagram of the transfer from Mars to Earth">
 <defs><radialGradient id="sol"><stop stop-color="#fff5a2"/><stop offset=".22" stop-color="#ff9940"/><stop offset=".25" stop-color="#ff772a" stop-opacity=".5"/><stop offset="1" stop-color="#ff6000" stop-opacity="0"/></radialGradient></defs>
 <g fill="none" stroke="#525c6b"><circle r="134"/><circle r="204.173"/><path d="M-204.173 0 A169.0865 165.406 0 0 0 134 0" stroke="#ff9262" stroke-width="2" stroke-dasharray="6 4"/></g>
 <circle r="50" fill="url(#sol)"/><text y="36" font-family="Space" text-anchor="middle" fill="#deeaff">Sun</text>
 <circle id="earthNow" r="9" fill="#68b7ff"/><circle id="marsNow" r="8" fill="#fa8153"/>
 <g id="shipNow"><circle r="4" fill="white"/><circle r="14" stroke="white" fill="none"/></g></svg>
 <div class="legend"><span>Earth</span><span>Mars</span><span>DISEUS</span></div></div>
 <div class="spec"><h2>Mars to Earth</h2><p>Slide from departure to arrival. The return ellipse is rotated so Mars begins on the left. Planet sizes are enlarged.</p>
 <label class="control"><span>Return day<output id="flightDay"></output></span><input aria-label="Return day" id="homeSlider" type="range" min="0" max="1000" value="430"></label>
 <div class="row"><span>Distance from Sun</span><b id="homeDistance"></b></div><div class="row"><span>Solar orbit speed</span><b id="homeSpeed"></b></div>
 </div></section>
 <section class="lab calc wait"><div class="spec"><h2>Where to wait</h2><p>Changing the surface stay moves supplies between the ship and the surface. The departure window stays fixed.</p>
 <label class="control"><span>Surface days<output id="surfaceDays"></output></span><input aria-label="Surface days" id="stay" type="range" min="180" max="450" value="180"></label>
 <div class="presets"><button data-stay="180">180 days</button><button data-stay="365">365 days</button><button data-stay="450">450 days</button></div>
 <p>Extra surface supplies travel with advance cargo. This comparison assumes unchanged recycling rates. Short orbital stays may leave too little time for local operations.</p></div>
 <div class="answer" id="waitResults" aria-live="polite"></div></section>
 <p class="note">Two circular orbits and instantaneous velocity changes. The schedule shows elapsed days, independent of any proposed launch date.</p>`;
  const slider = $("#homeSlider"), stay = $("#stay");
  function move() {
    const f = slider.value / 1e3, pi = Math.PI, ratio = 1.523679, a = (1 + ratio) / 2, e = 1 - 1 / a, M = pi * (1 + f);
    let E = M;
    for (let k = 0; k < 8; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const d = a * (1 - e * Math.cos(E)), day = trip.leg * f, place = (id, x, y) => $(id).setAttribute("transform", "translate(" + 134 * x + " " + 134 * y + ")"), earth = 2 * pi + trip.nE * (day - trip.leg), mars = pi + trip.nM * day;
    place("#earthNow", Math.cos(earth), Math.sin(earth)), place("#marsNow", ratio * Math.cos(mars), ratio * Math.sin(mars)), place("#shipNow", a * (Math.cos(E) - e), a * Math.sqrt(1 - e * e) * Math.sin(E)), $("#flightDay").textContent = day.toFixed(1) + " days", $("#homeDistance").textContent = d.toFixed(3) + " AU", $("#homeSpeed").textContent = (trip.vE / 1e3 * Math.sqrt(2 / d - 1 / a)).toFixed(2) + " km/s";
  }
  function update() {
    const t = roundTrip(+stay.value);
    $("#surfaceDays").textContent = stay.value, $("#waitResults").innerHTML = "<small>Mars orbit and local flights</small><strong>" + t.orbit.toFixed(1) + " days</strong>" + [["Surface supplies", t.surface.sum.toFixed(0) + " kg"], ["Ship supplies", t.stores.toFixed(0) + " kg"], ["Extra surface cargo", t.surfaceExtra.toFixed(0) + " kg"], ["Total supplies", t.all.sum.toFixed(0) + " kg"], ["Trip duration", t.total.toFixed(1) + " days"]].map(([k, v]) => '<div class="row"><span>' + k + "</span><b>" + v + "</b></div>").join("");
  }
  slider.oninput = move, stay.oninput = update, all("[data-stay]").forEach((b) => b.onclick = () => {
    stay.value = b.dataset.stay, update();
  }), move(), update();
}

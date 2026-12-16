const listOfParts = [5, 6, 7, 8, 31];
function parts() {
  const id = listOfParts.includes(+key) ? +key : 5, groups = inventory[id].split(/^## /m).slice(1).map((section) => {
    const name = section.split(`
`)[0], rows = section.split(`
`).filter((l) => l.startsWith("|")).map((l) => l.slice(1, -1).split("|").map((v) => v.trim().replaceAll("**", "")));
    return { name, head: rows[0], items: rows.slice(2) };
  }).filter((g) => g.items.length && g.head[1] === "Part");
  main.innerHTML = '<article class="inner wrap">' + intro("Spacecraft", "Parts inventory", "Browse the assemblies and estimated quantities for each vehicle. These conceptual lists group components into families. Manufacturing drawings and supplier specifications are outside the study.") + tabs(listOfParts.map((x, i) => ["parts/" + x, ["Crew rocket", "Transfer ship", "Mars lander", "Surface systems", "Return systems"][i]]), "parts/" + id) + '<div class="filter">' + input("Find part", "Find a part or system…") + '</div><small id="count"></small><div id="groups"></div></article>';
  const q = $("main input");
  function draw() {
    const term = q.value.trim().toLowerCase();
    let count = 0;
    $("#groups").innerHTML = groups.map((g) => {
      const rows = g.items.filter((r) => (g.name + " " + r.join(" ")).toLowerCase().includes(term));
      return count += rows.length, rows.length ? "<section><h3>" + esc(g.name) + "</h3>" + table([g.head, ...rows]) + "</section>" : "";
    }).join("") || "<p>No parts match your search.</p>", $("#count").textContent = count + " entries";
  }
  q.oninput = draw, draw();
}
function program() {
  main.innerHTML = '<article class="inner wrap">' + intro("Mission review", "Cost and risk", "Six launches for the transfer ship, three for advance cargo and one for the crew. These are mass-based estimates. The costs below use the original comparison prices.") + metrics([["Development", "$125B"], ["Ten flights", "$41B"], ["Base operations", "$12.5B"], ["Partial budget", "$214.20B"]]) + '<div class="columns"><div><h2>What the round trip adds</h2><p>Four more flights add $19.68 billion with reserve to the earlier one-way estimate of $194.52 billion. The new subtotal includes a 20% reserve but leaves return development, hardware, testing, recovery and extra operations unpriced. Every additional $1 billion adds $1.2 billion with reserve. The $4.1 billion per flight is a comparison value. Actual contracts, vehicle availability and inflation could change the result. The subsystem spreadsheet overlaps several mass categories and uses separate illustrative costs.</p>' + A("math/cost", "Explore cost assumptions", "calculator", "button secondary") + "<h2>Risks on the return</h2>" + table([["Phase", "Evidence still needed"], ["Mars ascent and docking", "Cargo landing, stored propellant, orbital alignment and backup rendezvous"], ["Orbit and cruise", "Hydrogen retention for 713 days, debris protection, radiation shielding and recycling uptime"], ["Earth recovery", "Capsule separation, atmospheric heating, entry loads, parachutes and crew recovery"]]) + "<p>There are no validated risk scores for these phases. Scaling the same radiation example over 972 days gives 1.26 or 1.59 Sv depending on the assumed Mars orbit rate. These scenarios cannot predict a personal dose or establish safety.</p><h2>Original outbound risk scores</h2><p>The scores below combine chosen weights and judgments about severity. A score of 42.2 does not mean a 42.2% chance of failure. No measured probability of crew loss is available for this concept.</p>" + table([["Phase", "Index / 100", "Main uncertainties"], ["Launch and docking", "20.7", "Ascent loads, orbital debris and docking contact"], ["Cruise", "37.1", "Radiation, rotating structures, recycling and micrometeoroids"], ["Mars landing", "42.2", "Heating, terrain, deceleration and dust"]]) + '<p>The study scales a <a class="source" href="https://science.nasa.gov/resource/radiation-exposure-comparisons-with-mars-trip-calculation/">NASA radiation comparison</a> by time to estimate approximately 0.60 Sv for cruise and the surface stay. Actual exposures depend on shielding geometry and solar activity. This estimate cannot establish safety for an individual.</p>' + ("</div><aside><h3>Explore the mission</h3>" + navList(phaseLinks) + "</aside>") + "</div></article>";
}
const labs = [
  ["orbit", "Orbit", "Circular orbit", "Altitude changes how fast the taxi circles Earth. Compare the lower phasing orbit with the orbit of DISEUS.", [["Altitude", 200, 1e3, 400, 5, "km"]], 4, 3],
  ["wheel", "Gravity", "Artificial gravity", "The radius is fixed at 37.7 m. Compare the acceleration at the rim with standard Earth gravity.", [["Rotation", 0, 6, 3, 0.1, "rpm"]], 9, 7],
  ["stores", "Supplies", "Life support", "The study assumes 75% oxygen recovery, 85% water recovery and a 30% contingency. Choose a phase or the entire journey.", [["Crew", 1, 12, 6, 1, "people"], ["Duration", 1, 1100, 258.8657589, 1e-7, "days"]], 30, 5],
  ["power", "Solar", "Solar power", "The study assumes 30% efficient panels, 75% atmospheric transmission and a whole-day averaging factor of 0.25.", [["Continuous load", 10, 100, 50, 1, "kW"], ["Output after dust", 20, 100, 85, 1, "%"]], 9, 16],
  ["entry", "Landing", "Touchdown energy", "Change the mass in motion and see how energy scales with speed. The baseline uses only the payload mass.", [["Moving mass", 10, 90, 45, 1, "t"], ["Speed", 0, 5, 2, 0.1, "m/s"]], 9, 15],
  ["cost", "Cost", "Round-trip budget", "The original development and operations figures are fixed. Set extra costs for new hardware, testing and operations. Zero leaves these costs unpriced.", [["Launch count", 1, 16, 10, 1, "flights"], ["Cost per launch", 0.1, 10, 4.1, 0.1, "$B"], ["Reserve", 0, 50, 20, 1, "%"], ["Extra costs", 0, 200, 0, 1, "$B"]], 30, 10]
];
function mathPage() {
  const [slug, label, title, description, controls, id, section] = labs.find((l) => l[0] === key) || labs[0];
  main.innerHTML = '<article class="wrap inner">' + intro("Mission math", "Calculations", "Adjust the inputs to see how each result changes. The equation shows the values you selected.") + tabs(labs.map(([id2, n]) => ["math/" + id2, n]), "math/" + slug) + '<div class="lab calc"><div class="spec"><h2>' + title + "</h2><p>" + description + "</p>" + controls.map(([name, min, max, val, step, unit], i) => '<label class="control"><span>' + name + '<output></output></span><input type="range" min="' + min + '" max="' + max + '" step="' + (step < 1e-3 ? "any" : step) + '" value="' + val + '" aria-label="' + name + '"></label>').join("") + '<button class="subtle" id="reset">' + icon("rotate-ccw", 16) + 'Reset inputs</button></div><div class="answer" aria-live="polite"></div></div>' + buttons(A("return", "Explore the return orbit", "orbit", "more"), A("program", "Cost and risk", "waypoints", "more")) + "</article>", slug === "stores" && $("#reset").insertAdjacentHTML("beforebegin", '<div class="presets"><button data-days="180">Surface stay</button><button data-days="258.8657589">Cruise</button><button data-days="' + trip.orbit + '">Mars orbit</button><button data-days="' + trip.total + '">Round trip</button></div>');
  const controlsUI = all(".control input"), fmt = (x, n = 2) => x.toLocaleString("en-US", { maximumFractionDigits: n });
  function calculate() {
    const [a, b, c, d] = controlsUI.map((el, i) => {
      const unit = controls[i][5];
      return el.previousElementSibling.querySelector("output").textContent = fmt(+el.value, 3) + " " + unit, +el.value;
    });
    let rows, expr, steps;
    if (slug === "orbit") {
      const r = a + 6378.137, v = Math.sqrt(398600.4418 / r);
      expr = "v = √(μ / r)", steps = "√(398600.4418 / " + fmt(r, 3) + ")", rows = [["Circular speed", fmt(v, 4) + " km/s"], ["Period", fmt(2 * Math.PI * r / v / 60) + " min"], ["Orbit radius", fmt(r, 3) + " km"]];
    } else if (slug === "wheel") {
      const omega = 2 * Math.PI * a / 60, g = omega ** 2 * 37.7;
      expr = "a = ω² × r", steps = "(2π × " + a + " / 60)² × 37.7", rows = [["Acceleration", fmt(g, 3) + " m/s²"], ["Earth gravity", fmt(g / 9.80665 * 100) + "%"], ["Rim speed", fmt(omega * 37.7) + " m/s"]];
    } else if (slug === "stores") {
      const total = a * b * 1.3;
      expr = "Mass = crew × days × daily load × 1.3", steps = a + " × " + fmt(b, 5) + " × (0.21 + 0.62 + 0.75) × 1.30", rows = [["Total", fmt(total * 1.58) + " kg"], ["Oxygen", fmt(total * 0.21) + " kg"], ["Food", fmt(total * 0.62) + " kg"], ["Water", fmt(total * 0.75) + " kg"]];
    } else if (slug === "power") {
      const flux = 131.90269815227052 * b / 100 * 0.25;
      expr = "Area = load / mean output", steps = fmt(1e3 * a) + " W / " + fmt(flux, 4) + " W/m²", rows = [["Array area", fmt(1e3 * a / flux) + " m²"], ["Mean output", fmt(flux) + " W/m²"], ["Night storage", fmt(a * 24.6597 / 2 * 1.3 / 0.8) + " kWh"]];
    } else slug === "entry" ? (expr = "E = ½ × m × v²", steps = "0.5 × " + fmt(a * 1e3) + " × " + b + "²", rows = [["Kinetic energy", fmt(0.5 * a * b * b * 1e3) + " J"], ["Mass", fmt(a * 1e3) + " kg"]]) : (expr = "Budget = subtotal × (1 + reserve)", steps = "(125 + " + a + " × " + b + " + 12.5 + " + d + ") × " + fmt(1 + c / 100), rows = [[d ? "Scenario" : "Partial budget", "$" + fmt((137.5 + a * b + d) * (1 + c / 100), 3) + "B"], ["Launches", "$" + fmt(a * b) + "B"], ["Reserve", "$" + fmt((137.5 + a * b + d) * c / 100, 3) + "B"]]);
    $(".answer").innerHTML = "<small>" + rows[0][0] + "</small><strong>" + rows[0][1] + "</strong><code>" + expr + "<br>" + steps + "</code>" + rows.slice(1).map(([k, v]) => '<div class="row"><span>' + k + "</span><b>" + v + "</b></div>").join("");
  }
  all("[data-days]").forEach((b) => b.onclick = () => {
    controlsUI[1].value = b.dataset.days, calculate();
  }), controlsUI.forEach((el) => el.oninput = calculate), $("#reset").onclick = () => {
    controlsUI.forEach((el, i) => el.value = controls[i][3]), calculate();
  }, calculate();
}

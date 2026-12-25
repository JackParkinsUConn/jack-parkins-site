/* Interactive version of the NBA win percentage model from Jack's paper.
 * Coefficients: Table 4 (trimmed model, 2015-16 season, z-scored predictors), R^2 = 96.76%.
 * WinPct = 0.4999 + sum(coef_i * z_i), where z_i is the stat in standard deviations from league average.
 */
(() => {
  "use strict";
  const card = document.getElementById("nba-model");
  if (!card) return;

  const INTERCEPT = 0.4999;
  const STATS = [
    { group: "Offense" },
    { key: "3P%", label: "3-point percentage", coef: 0.02344 },
    { key: "PTS", label: "Points scored", coef: 0.11525 },
    { key: "AST", label: "Assists", coef: -0.00588 },
    { key: "TOV", label: "Turnovers", coef: -0.02458 },
    { group: "Defense and rebounding" },
    { key: "DPTS", label: "Points allowed", coef: -0.08924 },
    { key: "DFG", label: "Opponent FG%", coef: -0.02639 },
    { key: "OTO", label: "Opponent turnovers", coef: -0.00857 },
    { key: "STL", label: "Steals", coef: 0.00347 },
    { key: "DRB", label: "Defensive rebounds", coef: -0.03329 },
    { key: "TRB", label: "Total rebounds", coef: 0.01272 },
  ];
  const TERMS = STATS.filter((s) => s.key);

  // Actual 2015-16 win percentages (Table 5 of the paper).
  const TEAMS = [
    ["Golden State Warriors", 0.890], ["San Antonio Spurs", 0.817], ["Cleveland Cavaliers", 0.695],
    ["Toronto Raptors", 0.683], ["Oklahoma City Thunder", 0.671], ["Los Angeles Clippers", 0.646],
    ["Boston Celtics", 0.585], ["Charlotte Hornets", 0.585], ["Atlanta Hawks", 0.585], ["Miami Heat", 0.585],
    ["Indiana Pacers", 0.549], ["Portland Trail Blazers", 0.537], ["Detroit Pistons", 0.537],
    ["Dallas Mavericks", 0.512], ["Chicago Bulls", 0.512], ["Memphis Grizzlies", 0.512],
    ["Houston Rockets", 0.500], ["Washington Wizards", 0.500], ["Utah Jazz", 0.488], ["Orlando Magic", 0.427],
    ["Sacramento Kings", 0.402], ["Denver Nuggets", 0.402], ["Milwaukee Bucks", 0.402], ["New York Knicks", 0.390],
    ["New Orleans Pelicans", 0.366], ["Minnesota Timberwolves", 0.354], ["Phoenix Suns", 0.280],
    ["Brooklyn Nets", 0.256], ["Los Angeles Lakers", 0.207], ["Philadelphia 76ers", 0.122],
  ];

  // Hypothetical scenarios (values in standard deviations from league average).
  const PRESETS = [
    { name: "League Average", values: {} },
    { name: "Elite Offense", values: { "3P%": 2, PTS: 2.5, AST: 1, TOV: -0.5 } },
    { name: "Lockdown Defense", values: { DPTS: -2.5, DFG: -2, STL: 1, OTO: 1, DRB: 1, TRB: 1 } },
    { name: "Run and Gun", values: { PTS: 2.5, "3P%": 1.5, DPTS: 1.5, TOV: 1 } },
    { name: "Tank Mode", values: { PTS: -1.4, "3P%": -1.5, TOV: 1.5, DPTS: 1.4, DFG: 1 } },
    { name: "Max Everything", values: { "3P%": 3, PTS: 3, AST: -3, TOV: -3, DPTS: -3, DFG: -3, OTO: -3, STL: 3, DRB: -3, TRB: 3 } },
  ];

  const $ = (sel) => card.querySelector(sel);
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  };
  const fmtSD = (v) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)} SD`;
  const fmtPct = (p) => (p >= 1 ? "1.000" : p <= 0 ? ".000" : p.toFixed(3).replace(/^0/, ""));

  const values = Object.fromEntries(TERMS.map((t) => [t.key, 0]));
  const inputs = {};
  const readouts = {};
  let presetButtons = [];
  const clearPreset = () => presetButtons.forEach((b) => b.classList.remove("on"));

  const pctEl = $(".model-pct");
  const recordEl = $(".model-record");
  const gaugeEl = $(".model-gauge i");
  const compareEl = $(".model-compare");
  const eqEl = $(".model-eq");

  const render = () => {
    let raw = INTERCEPT;
    TERMS.forEach((t) => { raw += t.coef * values[t.key]; readouts[t.key].textContent = fmtSD(values[t.key]); });
    const p = Math.min(1, Math.max(0, raw));
    const wins = Math.round(p * 82);
    pctEl.textContent = fmtPct(p);
    recordEl.textContent = `${wins}-${82 - wins} over 82 games${raw > 1 ? " (capped: the model says better than perfect)" : raw < 0 ? " (capped: the model says worse than winless)" : ""}`;
    gaugeEl.style.width = `${(p * 100).toFixed(1)}%`;

    // Compare against the real 2015-16 season.
    const closest = TEAMS.reduce((best, team) => (Math.abs(team[1] - p) < Math.abs(best[1] - p) ? team : best));
    const better = TEAMS.filter((team) => team[1] < p).length;
    compareEl.textContent = "";
    compareEl.append("Closest 2015-16 team: ", make("b", null, closest[0]), ` (${fmtPct(closest[1])} actual).`);
    compareEl.append(make("br"), `Better than ${better} of 30 teams that season.`);

    // Live equation with each term's contribution.
    eqEl.textContent = `WinPct = ${INTERCEPT.toFixed(4)}`;
    TERMS.forEach((t) => {
      const contribution = t.coef * values[t.key];
      const sign = t.coef >= 0 ? "+" : "−";
      const z = values[t.key];
      const line = make("span", contribution > 0.0005 ? "pos" : contribution < -0.0005 ? "neg" : "zero");
      line.textContent = `\n  ${sign} ${Math.abs(t.coef).toFixed(5)} × ${t.key.padEnd(4)} (${z >= 0 ? "+" : "−"}${Math.abs(z).toFixed(1)})  ${contribution >= 0 ? "+" : "−"}${Math.abs(contribution).toFixed(3)}`;
      eqEl.appendChild(line);
    });
    eqEl.append(`\n  = ${raw.toFixed(3)}`);
  };

  // Build sliders.
  const sliderBox = $(".model-sliders");
  STATS.forEach((stat) => {
    if (stat.group) { sliderBox.appendChild(make("div", "model-group", stat.group)); return; }
    const row = make("div", "model-row");
    const id = `model-${stat.key.replace(/[^A-Za-z]/g, "")}`;
    const label = make("label");
    label.htmlFor = id;
    const readout = make("b", null, fmtSD(0));
    label.append(make("span", null, `${stat.label} (${stat.key})`), readout);
    const input = make("input");
    input.type = "range";
    input.id = id;
    input.min = "-3";
    input.max = "3";
    input.step = "0.1";
    input.value = "0";
    input.addEventListener("input", () => {
      values[stat.key] = Number(input.value);
      clearPreset();
      render();
    });
    row.append(label, input);
    sliderBox.appendChild(row);
    inputs[stat.key] = input;
    readouts[stat.key] = readout;
  });

  // Build scenario buttons.
  const presetBox = $(".model-presets");
  presetButtons = PRESETS.map((preset) => {
    const btn = make("button", null, preset.name);
    btn.type = "button";
    btn.addEventListener("click", () => {
      TERMS.forEach((t) => {
        values[t.key] = preset.values[t.key] ?? 0;
        inputs[t.key].value = String(values[t.key]);
      });
      presetButtons.forEach((b) => b.classList.toggle("on", b === btn));
      render();
    });
    presetBox.appendChild(btn);
    return btn;
  });
  presetButtons[0].classList.add("on");

  render();
})();

// Graph and slider for the radium page. The numbers come from data.js.
const STAYED = "#707070", MAROON = "#500000", INK = "#202020", GRID = "#d1d1d1";
const byId = id => document.getElementById(id);
const label = (x, y, words, anchor = "start", strong = false) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}"${strong ? ' class="strong"' : ""}>${words}</text>`;

// Graph: UK pocket watches next to Argonne's
function drawCompare() {
  const box = byId("compare"), W = box.clientWidth, narrow = W < 560;
  const left = narrow ? 8 : 150, right = W - 24, step = 84, top = 44, bottom = top + step * 3 - 20, H = bottom + 30;
  const x = v => left + (right - left) * v / 70;
  let s = "";
  for (const v of [0, 20, 40, 60]) {
    s += `<line x1="${x(v)}" x2="${x(v)}" y1="${top - 14}" y2="${bottom}" stroke="${GRID}"/>` + label(x(v), bottom + 22, v + "%", "middle");
  }
  const row = (i, name) => {
    const y = top + step * i + 22;
    s += narrow ? label(left, y - 34, name, "start", true) : label(0, y + 5, name, "start", true);
    return y;
  };
  const diamond = (v, y, fill) => `<path d="M${x(v)} ${y - 10}l10 10l-10 10l-10-10z" fill="${fill}" stroke="${MAROON}" stroke-width="2.5"/>`;

  let y = row(0, "UK, uncorrected");
  s += diamond(63, y, "#ffffff") + label(x(63), y - 16, "63%", "middle", true);
  y = row(1, "UK, corrected");
  s += `<path d="M${x(15)} ${y - 7}v14M${x(15)} ${y}H${x(47)}M${x(47)} ${y - 7}v14" stroke="${MAROON}" stroke-width="2.5" fill="none"/>`;
  s += diamond(39, y, MAROON) + label(x(39), y - 16, "39%", "middle", true) + label(x(31), y + 26, "rough range, 15% to 47%", "middle");
  y = row(2, "Argonne");
  s += DATA.argonnePocket.map(v => `<circle cx="${x(v)}" cy="${y}" r="6" fill="${INK}" fill-opacity="0.22" stroke="${INK}" stroke-opacity="0.6"/>`).join("");
  s += `<line x1="${x(17.5)}" x2="${x(17.5)}" y1="${y - 13}" y2="${y + 13}" stroke="${INK}" stroke-width="3"/>`;
  s += label(x(17.5), y - 18, narrow ? "17.5%" : "17.5% average", "middle", true) + label(x(35), y + 5, "each circle is one watch");
  box.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

// Slider: 20 radon atoms, sitting where a dial's markers would be
const TOTAL = 20;
function setUpAtoms() {
  let s = `<rect x="172" y="70" width="16" height="22" rx="4" fill="#a7a7a7"/><circle cx="180" cy="190" r="102" fill="#fff" stroke="#a7a7a7" stroke-width="7"/>`
    + `<path d="M180 190 138 160M180 190l44-50" stroke="#a7a7a7" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 0; i < TOTAL; i++) s += `<circle class="atom" cx="180" cy="190" r="8"/>`;
  byId("atoms").innerHTML = s;
}
function updateDemo() {
  const out = Number(byId("share").value), inside = TOTAL - out;
  const percent = v => Math.round(100 * v) + "%";
  document.querySelectorAll("#atoms .atom").forEach((atom, i) => {
    const spot = i * 9 % TOTAL;                       // which marker this atom sits on
    const gone = i < out;
    const angle = (spot * 18 - 90) * Math.PI / 180;
    const r = gone ? 132 + 13 * (i % 3) : 78;
    atom.style.transform = `translate(${(r * Math.cos(angle)).toFixed(1)}px, ${(r * Math.sin(angle)).toFixed(1)}px)`;
    atom.style.fill = gone ? MAROON : STAYED;
  });
  byId("share").setAttribute("aria-valuetext", `${out} of ${TOTAL} escaped`);
  byId("stayed").textContent = inside + " stayed";
  byId("escaped").textContent = out + " escaped";
  byId("s1").textContent = `${out} ÷ ${TOTAL}`;
  byId("v1").textContent = percent(out / TOTAL);
  byId("s2").textContent = `${out} ÷ ${inside}`;
  byId("v2").textContent = percent(out / inside);
  byId("s3").textContent = `${out} ÷ (${inside} + ${out})`;
  byId("v3").textContent = percent(out / (inside + out));
}

setUpAtoms();
updateDemo();
byId("share").addEventListener("input", updateDemo);
drawCompare();
window.addEventListener("resize", drawCompare);

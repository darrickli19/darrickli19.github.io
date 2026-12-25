// Graph for the attic page: sensor and model for all the days. The numbers come from data.js.
const SENSOR = "#707070", MAROON = "#500000", GRID = "#d1d1d1";
const label = (x, y, words, anchor = "start") => `<text x="${x}" y="${y}" text-anchor="${anchor}">${words}</text>`;
const dateName = day => day < 8 ? "June " + (23 + day) : "July " + (day - 7);

function drawDays() {
  const box = document.getElementById("days"), W = box.clientWidth;
  const rows = W < 700 ? 3 : 1, daysPerRow = rows === 1 ? 20 : 7;      // phones get one row per week
  const left = 34, wide = W - left - 6, tall = rows === 3 ? 150 : 260, step = tall + 52;
  let s = "";
  for (let row = 0; row < rows; row++) {
    const first = 2 + row * daysPerRow, y0 = 12 + row * step;
    const x = day => left + wide * (day - first) / daysPerRow, y = temp => y0 + tall * (102 - temp) / 30;
    for (const t of [80, 90, 100]) s += `<line x1="${left}" x2="${left + wide}" y1="${y(t)}" y2="${y(t)}" stroke="${GRID}"/>` + label(left - 6, y(t) + 5, t + "°", "end");
    for (let day = first; day < first + daysPerRow; day += rows === 3 ? 2 : 3) {
      const last = x(day) > W - 50;                            // keep the last date inside the graph
      s += label(last ? W : x(day), y0 + tall + 24, dateName(day), last ? "end" : "start");
    }
    const line = (column, color) => {
      let path = "", pen = "M";
      for (const p of POINTS) {
        if (p[0] < first || p[0] > first + daysPerRow) continue;
        if (p[column] === null) { pen = "M"; continue; }      // lift the pen where readings are missing
        path += pen + x(p[0]).toFixed(1) + " " + y(p[column]).toFixed(1);
        pen = "L";
      }
      return `<path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
    };
    s += line(1, SENSOR) + line(2, MAROON);
  }
  const H = rows * step;
  box.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

drawDays();
window.addEventListener("resize", drawDays);

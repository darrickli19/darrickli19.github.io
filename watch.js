// Draws the watch at the top of each page, modeled on a Jaeger-LeCoultre Memovox E855:
// two crowns, and a center disc whose arrow marks the alarm time.
// It shows the visitor's real time and date.
(function () {
  const svg = document.getElementById("watch");
  if (!svg) return;
  const ALARM_HOUR = 3;                       // where the arrow on the center disc points
  const INK = "#2f2c26", LIGHT = "#c3c7ca", DARK = "#3e4349", LUME = "#8a5a2c";

  // Everything is drawn at 12 o'clock, then turned to its place around the center.
  const turned = (angle, shape) => `<g transform="rotate(${angle} 200 200)">${shape}</g>`;
  // A shape split down the middle into a light and a dark half, like polished steel.
  const facet = (left, right) => `<path d="${left}" fill="${LIGHT}"/><path d="${right}" fill="${DARK}"/>`;
  const print = (y, size, spacing, words) => `<text x="200" y="${y}" text-anchor="middle" font-size="${size}" letter-spacing="${spacing}" fill="${INK}">${words}</text>`;

  let s = `<defs>
      <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".35" stop-color="#b9c0c7"/><stop offset=".6" stop-color="#7d858e"/><stop offset=".8" stop-color="#d9dde1"/><stop offset="1" stop-color="#6a727b"/></linearGradient>
      <linearGradient id="lug" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e6e9ec"/><stop offset="1" stop-color="#7a828b"/></linearGradient>
      <radialGradient id="dial" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#f1ecdb"/><stop offset=".6" stop-color="#ddd6bf"/><stop offset="1" stop-color="#b9b096"/></radialGradient>
      <linearGradient id="disc" x1="0" y1=".2" x2="1" y2=".8"><stop offset="0" stop-color="#bfb799"/><stop offset=".45" stop-color="#e9e3cd"/><stop offset=".62" stop-color="#d3cbb0"/><stop offset="1" stop-color="#b7ae90"/></linearGradient>
    </defs>`;

  // Lugs and two grooved crowns
  s += `<g fill="url(#lug)"><path d="M92 82 108 4h17l9 52zM308 82 292 4h-17l-9 52zM92 318l16 78h17l9-52zM308 318l-16 78h-17l-9-52z"/></g>`;
  let crown = `<rect x="183" y="4" width="34" height="24" rx="5" fill="#9aa2aa"/>`;
  for (let x = 188; x <= 212; x += 4) crown += `<path d="M${x} 5v20" stroke="#565e67" stroke-width="1.5"/>`;
  s += turned(65, crown) + turned(118, crown);

  // Case and dial
  s += `<circle cx="200" cy="200" r="177" fill="url(#steel)"/>
    <circle cx="200" cy="200" r="161" fill="#59616a"/><circle cx="200" cy="200" r="158" fill="#dfe2e4"/>
    <circle cx="200" cy="200" r="155" fill="url(#dial)"/>`;

  // Raised markers: slim ones at most hours, triple ones at 6 and 9.
  // The logo takes the place of 12 and the date takes the place of 3.
  const slim = facet("M197.3 57H200V95H197.3z", "M200 57h2.7V95H200z");
  const triple = [193.3, 198.3, 203.3].map(x => `<path d="M${x} 57h1.8v38h-1.8z" fill="${LIGHT}"/><path d="M${x + 1.8} 57h1.6v38h-1.6z" fill="${DARK}"/>`).join("");
  for (const h of [1, 2, 4, 5, 7, 8, 10, 11]) s += turned(h * 30, slim);
  s += turned(180, triple) + turned(270, triple);

  // Center disc, with the minute track and dots of aged lume around it
  s += `<circle cx="200" cy="200" r="86" fill="url(#disc)" stroke="#a88f55" stroke-width="1.2"/>`;
  for (let i = 0; i < 60; i++) if (i % 5) s += turned(i * 6, `<path d="M200 106v7" stroke="${INK}" stroke-width="0.9"/>`);
  for (let h = 0; h < 12; h++) s += turned(h * 30, `<circle cx="200" cy="109.5" r="3.2" fill="${LUME}"/>`);
  s += turned(ALARM_HOUR * 30, `<path d="M200 119l8 15h-16z" fill="none" stroke="${INK}" stroke-width="1.8"/>`);

  // Name, under a simplified version of the brand's mark
  s += `<path d="M190 72.500h20v-2.500h-6.500V61h4v-2.500h-7V70h-1V58.500h-7V61h4v9H190z" fill="${INK}"/>
    <g font-family="Georgia, 'Times New Roman', serif">${print(83, 7.2, 0.1, '<tspan font-size="9.5">J</tspan>AEGER-<tspan font-size="9.5">L</tspan>E<tspan font-size="9.5">C</tspan>OULTRE')}</g>
    <path d="M162 86.500h76" stroke="${INK}" stroke-width="0.7"/>
    <g font-family="Inter, Arial, sans-serif">${print(95.5, 6, 0.7, "AUTOMATIC")}</g>`;

  // Date window
  s += `<rect x="300" y="187" width="30" height="26" fill="#f6f4ec" stroke="#8d9299" stroke-width="2.5"/>
    <text id="date" x="315" y="207" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="20" fill="#1b1b1b"></text>`;

  // Hands, with a strip of lume in the hour and minute hands
  s += `<g id="hand-hour">${facet("M200 118 191.500 188 200 214z", "M200 118 208.500 188 200 214z")}<path d="M200 138l3 42h-6z" fill="${LUME}"/></g>
    <g id="hand-minute">${facet("M200 60 192.500 188 200 218z", "M200 60 207.500 188 200 218z")}<path d="M200 98l2.500 80h-5z" fill="${LUME}"/></g>
    <g id="hand-second"><path d="M200 200V52" stroke="#1d1e20" stroke-width="1.5"/><path d="M200 200v42" stroke="#1d1e20" stroke-width="4"/></g>
    <circle cx="200" cy="200" r="6.5" fill="#33373c"/><circle cx="200" cy="200" r="2.5" fill="#9aa2aa"/>`;
  svg.innerHTML = s;

  const turn = (name, angle) =>
    svg.querySelector("#hand-" + name).setAttribute("transform", `rotate(${angle.toFixed(2)} 200 200)`);
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  function setTime() {
    const now = new Date(), sec = now.getSeconds();
    const min = now.getMinutes() + sec / 60, hour = now.getHours() % 12 + min / 60;
    turn("hour", hour * 30);
    turn("minute", min * 6);
    turn("second", still.matches ? 0 : sec * 6);   // stays at 12 if the visitor turned motion off
    svg.querySelector("#date").textContent = now.getDate();
  }
  setTime();
  setInterval(setTime, 1000);
})();

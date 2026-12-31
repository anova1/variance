const COLORS = ["#7aa7ff", "#d8d2c4", "#c69bff"];
const NAMES = ["GROUP A", "GROUP B", "GROUP C"];
const MIN = -10, MAX = 110;
// 5% critical value of F with 2 and 27 degrees of freedom
const CRITICAL_F = 3.35;

let canvas, ctx, width = 0, height = 0, particles = [], animationId;
let target = null, shown = null;

const average = v => v.reduce((a, b) => a + b, 0) / v.length;

function resize() {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = rect.width;
  height = rect.height;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const xOf = value => 24 + ((Math.min(MAX, Math.max(MIN, value)) - MIN) / (MAX - MIN)) * (width - 48);

function text(string, x, y, color, size = 10, align = "left") {
  ctx.font = `${size}px ui-monospace, monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(string, x, y);
}

function dot(x, y, radius, color, alpha = 1) {
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.globalAlpha = 1;
}

function line(x1, y1, x2, y2, color, dash = []) {
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.setLineDash([]);
}

function draw(time) {
  animationId = requestAnimationFrame(draw);
  if (!target) return;
  // Ease the drawn values towards the data so changes glide
  shown.forEach((values, g) => values.forEach((v, i) => { values[i] = v + (target[g][i] - v) * 0.09; }));

  ctx.fillStyle = "#090a0e";
  ctx.fillRect(0, 0, width, height);

  const means = shown.map(average);
  const grand = average(means);
  const top = 58, axisY = height - 52, lane = (axisY - top) / 3;

  for (let v = 0; v <= 100; v += 20) {
    line(xOf(v), top, xOf(v), axisY, "rgba(160,170,195,0.07)");
    text(v, xOf(v), axisY + 14, "#656a78", 9, "center");
  }
  line(xOf(MIN), axisY, xOf(MAX), axisY, "rgba(160,170,195,0.25)");
  line(xOf(grand), top, xOf(grand), axisY, "rgba(232,233,239,0.45)", [3, 5]);
  text("GRAND MEAN", xOf(grand), top - 6, "#a4a7b4", 9, "center");

  particles.forEach(p => {
    const y = top + lane * (p.group + 0.5);
    const drift = Math.sin(time * p.speed + p.phase);
    dot(xOf(shown[p.group][p.obs]) + drift * 7, y + p.dy * lane * 0.34 + drift * 3, p.size, COLORS[p.group], 0.3);
  });

  means.forEach((mean, g) => {
    const y = top + lane * (g + 0.5);
    shown[g].forEach(v => dot(xOf(v), y, 3, COLORS[g], 0.95));
    line(xOf(mean), y - lane * 0.34, xOf(mean), y + lane * 0.34, COLORS[g]);
    text(`${NAMES[g]}  x̄ ${mean.toFixed(1)}`, 16, top + lane * g + 12, COLORS[g]);
  });

  const data = target, m = data.map(average), gm = average(m);
  const between = data.reduce((s, v, g) => s + v.length * (m[g] - gm) ** 2, 0) / 2;
  const within = data.reduce((s, v, g) => s + v.reduce((t, x) => t + (x - m[g]) ** 2, 0), 0) / 27;
  const f = between / within;
  const distinct = f > CRITICAL_F;
  text(distinct ? "SIGNAL: THE GROUPS DIFFER" : "NOISE: NO CLEAR DIFFERENCE", 16, 24, distinct ? "#c4b7ef" : "#a4a7b4", 13);
  text(`F = ${f.toFixed(2)}  ${distinct ? ">" : "≤"}  ${CRITICAL_F} (5% critical value)`, 16, 40, "#777c8b", 9);
}

export function initVisuals(element) {
  canvas = element;
  ctx = canvas.getContext("2d");
  particles = Array.from({ length: 180 }, (_, i) => ({
    group: i % 3,
    obs: Math.floor(i / 3) % 10,
    dy: Math.random() * 2 - 1,
    phase: Math.random() * Math.PI * 2,
    speed: 0.0004 + Math.random() * 0.0008,
    size: 0.8 + Math.random() * 1.4
  }));
  resize();
  window.addEventListener("resize", resize);
  animationId = requestAnimationFrame(draw);
}

export function updateVisuals(nextGroups) {
  target = nextGroups.map(group => [...group.values]);
  if (!shown) shown = target.map(values => [...values]);
}

export function destroyVisuals() {
  cancelAnimationFrame(animationId);
  window.removeEventListener("resize", resize);
}

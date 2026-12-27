// INVISIBLE INK: the launch page. Plain script, no build step.

const root = document.documentElement;
const cm = document.getElementById("cm");
const flood = document.querySelector(".flood");
const toggle = document.getElementById("toggle");
const mute = document.getElementById("mute");
const again = document.getElementById("again");
const reveal = document.getElementById("reveal");
const hero = document.querySelector(".hero");

const screen = document.querySelector(".screen");
const can = document.querySelector(".herocan");
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Found: violet floods out from the mouth of the can and the commercial starts muted
function awake(play) {
  const r = can.getBoundingClientRect();
  const cx = Math.max(0, Math.min(innerWidth, r.left + r.width / 2)), cy = Math.max(0, Math.min(innerHeight, r.top + r.height * 0.2));
  // Set the origin first, with no transition (otherwise the flood drifts from the centre of the screen to the can while it grows)
  flood.style.transition = "none";
  flood.style.setProperty("--fx", `${cx}px`);
  flood.style.setProperty("--fy", `${cy}px`);
  void flood.offsetWidth;
  flood.style.transition = "";
  root.dataset.awake = "1";
  draw();
  if (!reduced) { fizz(); if (play) { spray(r.left + r.width / 2, r.top + r.height * 0.12, r.height); ring = { x: cx, y: cy, max: Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)), t: 0 }; } }
  if (play) cm.play().catch(() => {});
}
// Add sound: play once from the start, with sound
function soundOn() {
  cm.muted = false; cm.loop = false; userPaused = false;
  root.classList.remove("muted");
  cm.currentTime = 0; cm.play().catch(() => {});
  // The video holds the output open from here on
  if (warm) setTimeout(() => warm.close().catch(() => {}), 4000);
  sync();
}
// Open the audio output on the first press anywhere on the page. A muted video does not hold the output open, so without this the sound starts about half a second after it is asked for
let warm = null;
function warmAudio() {
  if (warm || !cm.muted) return;
  try {
    warm = new (window.AudioContext || window.webkitAudioContext)();
    const tone = warm.createOscillator(), level = warm.createGain();
    level.gain.value = 0; tone.connect(level).connect(warm.destination); tone.start();
    warm.resume().catch(() => {});
  } catch { warm = null; }
}
for (const type of ["pointerdown", "touchend", "keydown"]) addEventListener(type, warmAudio, { capture: true, passive: true });
function sync() { again.textContent = root.classList.contains("muted") ? "190 BPM を 浴びる ↑" : "もう一度 ↑"; }
let userPaused = false;
document.getElementById("sound").addEventListener("click", soundOn);
again.addEventListener("click", () => {
  window.scrollTo({ top: 0 });
  if (root.classList.contains("muted")) return soundOn();
  userPaused = false; cm.currentTime = 0; cm.play().catch(() => {});
});
const playPause = () => { if (cm.paused) { userPaused = false; cm.play().catch(() => {}); } else { userPaused = true; cm.pause(); } };
cm.addEventListener("click", () => (root.classList.contains("muted") ? soundOn() : playPause()));
toggle.addEventListener("click", playPause);
cm.addEventListener("play", () => { root.classList.remove("paused"); toggle.setAttribute("aria-label", "止める"); });
cm.addEventListener("pause", () => { root.classList.add("paused"); toggle.setAttribute("aria-label", "再生する"); });
mute.addEventListener("click", () => { cm.muted = true; cm.loop = true; root.classList.add("muted"); sync(); });

// Pause the muted, looping commercial when it leaves the screen
new IntersectionObserver(([e]) => {
  if (!cm.muted || root.dataset.awake !== "1" || userPaused) return;
  if (e.isIntersecting) cm.play().catch(() => {}); else cm.pause();
}, { threshold: 0.15 }).observe(screen);

// Fizz: once, at the moment of being found, a spray blows from the mouth of the can and a white ring runs along the edge of the flood. Nothing is drawn on the ground (the poster stays flat)
const front = document.getElementById("burst").getContext("2d");
const R = Math.random;
let W = 0, H = 0, drops = [], last = 0, running = false, looping = false, ring = null;
function fit() {
  const d = Math.min(devicePixelRatio || 1, 1.5);
  W = innerWidth; H = innerHeight;
  front.canvas.width = W * d; front.canvas.height = H * d; front.setTransform(d, 0, 0, d, 0, 0);
}
function burst(dt) {
  if (drops.length || ring || front.dirty) {
    front.clearRect(0, 0, W, H); front.fillStyle = front.strokeStyle = "#fff"; front.dirty = drops.length > 0 || !!ring;
    // A big bubble popping: a white ring runs just inside the edge of the flood (the rim of the bubble) and fades before it reaches the edge of the screen
    if (ring) {
      ring.t += dt;
      const m = /circle\(([\d.]+)px/.exec(getComputedStyle(flood).clipPath), q = m ? parseFloat(m[1]) : ring.max;
      if (q >= ring.max || ring.t > 1) ring = null;
      else if (q > 12) {
        const k = q / ring.max;
        front.globalAlpha = 0.95 * (1 - k * k); front.lineWidth = 3 + 9 * (1 - k);
        front.beginPath(); front.arc(ring.x, ring.y, q - front.lineWidth / 2 - 1, 0, 7); front.stroke();
      }
    }
    for (let i = drops.length - 1; i >= 0; i--) {
      const d = drops[i];
      d.age += dt;
      if (d.age > d.life) { drops.splice(i, 1); continue; }
      d.vx *= 1 - 2.4 * dt; d.vy = d.vy * (1 - 2.4 * dt) + 700 * dt; d.x += d.vx * dt; d.y += d.vy * dt;
      front.globalAlpha = 0.9 * (1 - Math.pow(d.age / d.life, 2));
      front.beginPath(); front.arc(d.x, d.y, d.r, 0, 7); front.fill();
    }
  }
}
function frame(now) {
  const t = now / 1000, dt = Math.min(0.05, last ? t - last : 0.016);
  last = t; burst(dt);
  if (drops.length || ring || front.dirty) requestAnimationFrame(frame); else { looping = false; last = 0; }
}
function fizz() {
  if (running) return;
  running = true; fit();
  addEventListener("resize", fit);
}
// Spray: a fan blown upward from the mouth of the can. Its strength follows the size of the can
function spray(x, y, size) {
  const p = Math.max(500, Math.min(1500, size * 5));
  for (let k = 0; k < 150; k++) {
    const g = -Math.PI / 2 + (R() - 0.5) * 2.2, v = p * (0.25 + R());
    drops.push({ x: x + (R() - 0.5) * size * 0.1, y, vx: Math.cos(g) * v, vy: Math.sin(g) * v, r: R() < 0.06 ? 4 + R() * 5 : 1 + R() * 2.6, age: -R() * 0.06, life: 0.5 + R() * 0.7 });
  }
  if (!looping) { looping = true; requestAnimationFrame(frame); }
}

// The yellow line runs as far as the reader has read
let queued = false;
function draw() {
  queued = false;
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(1, (scrollY + innerHeight * 0.55) / (max + innerHeight * 0.55)) : 1;
  reveal.style.setProperty("--p", (p * 100).toFixed(2) + "%");
}
addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(draw); } }, { passive: true });
addEventListener("resize", draw);

// #awake starts on the found page without playing. #still stays invisible
// Opening: four tapes come in one per beat, hold long enough to read the last one, then leave together. Colour arrives when they leave. A press skips it
const intro = document.getElementById("intro");
if (location.hash === "#awake") { intro.remove(); awake(false); }
else if (location.hash === "#still") intro.remove();
else if (reduced) { intro.remove(); Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 300))]).then(() => awake(true)); }
else Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(() => {
  let done = false;
  const end = () => { if (done) return; done = true; intro.classList.add("out"); setTimeout(() => { intro.remove(); awake(true); }, 200); };
  intro.classList.add("go"); intro.addEventListener("click", end); setTimeout(end, 2050);
});
addEventListener("hashchange", () => { if (location.hash === "#awake") awake(false); });
draw(); sync();

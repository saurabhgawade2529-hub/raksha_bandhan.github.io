// Random ambient Raksha Bandhan music using the browser Web Audio API.
const musicBtn = document.getElementById("musicBtn");
const musicText = document.getElementById("musicText");
const musicBars = document.getElementById("musicBars");
const hint = document.getElementById("hint");
const petals = document.querySelector(".petals");

let audioCtx = null;
let master = null;
let timer = null;
let playing = false;
let step = 0;

const scales = [
  [261.63, 293.66, 329.63, 392.00, 440.00, 523.25],
  [293.66, 329.63, 349.23, 440.00, 493.88, 587.33],
  [220.00, 261.63, 293.66, 329.63, 392.00, 440.00]
];

const scale = scales[Math.floor(Math.random() * scales.length)];

function createAudio() {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  master = audioCtx.createGain();
  master.gain.value = 0.055;
  master.connect(audioCtx.destination);
}

function note(freq, duration = 0.55, when = audioCtx.currentTime) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = Math.random() > 0.7 ? "triangle" : "sine";
  osc.frequency.setValueAtTime(freq, when);

  gain.gain.setValueAtTime(0.0001, when);
  gain.gain.exponentialRampToValueAtTime(0.14, when + 0.035);
  gain.gain.exponentialRampToValueAtTime(0.0001, when + duration);

  osc.connect(gain);
  gain.connect(master);
  osc.start(when);
  osc.stop(when + duration + 0.03);
}

function playPattern() {
  if (!playing) return;

  const now = audioCtx.currentTime;
  const melody = [
    scale[(step + 1) % scale.length],
    scale[(step + 3) % scale.length],
    scale[(step + 4) % scale.length],
    scale[(step + 2) % scale.length]
  ];

  note(melody[0], .48, now);
  note(melody[1], .55, now + .32);

  if (step % 2 === 0) {
    note(scale[(step + 5) % scale.length] / 2, .85, now);
  }

  step++;
  timer = setTimeout(playPattern, 850 + Math.random() * 250);
}

async function toggleMusic() {
  if (!audioCtx) createAudio();

  if (audioCtx.state === "suspended") {
    await audioCtx.resume();
  }

  playing = !playing;

  if (playing) {
    musicText.textContent = "Music On";
    musicBars.classList.add("active");
    hint.style.opacity = "0";
    step = Math.floor(Math.random() * 6);
    playPattern();
  } else {
    musicText.textContent = "Play Music";
    musicBars.classList.remove("active");
    clearTimeout(timer);
  }
}

musicBtn.addEventListener("click", toggleMusic);

document.addEventListener("click", (event) => {
  if (event.target.closest("#musicBtn")) return;
  if (!playing) toggleMusic();
}, { once: true });

function createPetal() {
  const p = document.createElement("span");
  p.className = "petal";
  p.style.left = Math.random() * 100 + "%";
  p.style.setProperty("--x", (Math.random() * 180 - 90) + "px");
  p.style.animationDuration = (5 + Math.random() * 6) + "s";
  p.style.animationDelay = (Math.random() * 2) + "s";
  p.style.transform = `rotate(${Math.random() * 180}deg)`;
  petals.appendChild(p);
  setTimeout(() => p.remove(), 13000);
}

setInterval(createPetal, 700);
for (let i = 0; i < 10; i++) {
  setTimeout(createPetal, i * 300);
}

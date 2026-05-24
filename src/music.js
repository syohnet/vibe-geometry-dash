const FREQ = {
  f4: 349.23,
  c5: 523.25,
  g5: 783.99,
  a5: 880.0,
  d6: 1174.66,
  e6: 1318.51,
  g6: 1567.98,
};

const MELODY = [
  "c5", "g6", "c5", "g6", "c5", "g6", "c5", "g6",
  "g5", "d6", "g5", "d6", "g5", "d6", "g5", "d6",
  "a5", "e6", "a5", "e6", "a5", "e6", "a5", "e6",
  "f4", "c5", "f4", "c5", "f4", "c5", "f4", "c5",
];

const BPM = 160;

let audioCtx = null;
let masterGain = null;
let started = false;
let nextCycleAt = 0;
let schedulerId = null;

function eighthDuration() {
  return 60 / BPM / 2;
}

function playTone(freq, start, duration, volume = 0.12) {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "square";
  osc.frequency.value = freq;

  const attack = 0.008;
  const release = Math.min(0.04, duration * 0.25);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + attack);
  gain.gain.setValueAtTime(volume, start + duration - release);
  gain.gain.linearRampToValueAtTime(0, start + duration);

  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function scheduleMelody(start) {
  const step = eighthDuration();
  let t = start;

  for (const name of MELODY) {
    playTone(FREQ[name], t, step * 0.92);
    t += step;
  }

  return t;
}

function scheduleCycle(start) {
  return scheduleMelody(start);
}

function scheduler() {
  const lookahead = 0.12;
  while (nextCycleAt < audioCtx.currentTime + lookahead) {
    nextCycleAt = scheduleCycle(nextCycleAt);
  }
}

export function startBGM() {
  if (started) return;
  started = true;

  audioCtx = new AudioContext();
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.35;
  masterGain.connect(audioCtx.destination);

  nextCycleAt = audioCtx.currentTime + 0.05;
  scheduler();
  schedulerId = setInterval(scheduler, 25);
}

export function stopBGM() {
  if (!started) return;
  clearInterval(schedulerId);
  schedulerId = null;
  masterGain?.disconnect();
  audioCtx?.close();
  audioCtx = null;
  masterGain = null;
  started = false;
}

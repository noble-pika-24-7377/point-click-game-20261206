// The Lantern Keeper of Misty Hollow — tiny synthesized sounds (WebAudio, no files).
// Every sound is generated with oscillators, so the game needs no network request.

var LK = window.LK || (window.LK = {});

LK.audio = (function () {
  let ctx = null;
  let enabled = true;

  function ensure() {
    if (!ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
      } catch (e) { enabled = false; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  // A short tone: frequency, duration in seconds, waveform, volume.
  function tone(freq, dur, type, vol, when) {
    if (!enabled) return;
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (when || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  return {
    unlock() { ensure(); },
    click() { tone(660, 0.07, 'triangle', 0.08); },
    select() { tone(520, 0.09, 'sine', 0.10); tone(780, 0.10, 'sine', 0.08, 0.06); },
    pickup() { tone(523, 0.12, 'sine', 0.10); tone(659, 0.12, 'sine', 0.10, 0.09); tone(784, 0.18, 'sine', 0.10, 0.18); },
    door() { tone(180, 0.35, 'sawtooth', 0.05); tone(120, 0.4, 'triangle', 0.07, 0.1); },
    gull() { tone(1180, 0.12, 'square', 0.04); tone(940, 0.14, 'square', 0.04, 0.12); },
    light() {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'sine', 0.10, i * 0.11));
    },
    win() {
      [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.5, 'triangle', 0.09, i * 0.13));
    },
  };
})();

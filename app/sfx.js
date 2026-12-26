// Tactile Web Audio API sound effects engine (zero external audio files).
// Unlocked automatically on the first user click/keydown.
(function () {
  let ctx = null;
  let enabled = localStorage.getItem('dsa_vault_sound') !== 'off';

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, { type = 'sine', dur = 0.09, gain = 0.09, slideTo = null, delay = 0 } = {}) {
    const ac = ensureCtx();
    if (!ac) return;
    const t0 = ac.currentTime + delay;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + dur);
    }
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  const SFX = {
    isEnabled() {
      return enabled;
    },
    setEnabled(val) {
      enabled = Boolean(val);
      localStorage.setItem('dsa_vault_sound', enabled ? 'on' : 'off');
      if (enabled) SFX.tick();
      return enabled;
    },
    toggle() {
      return SFX.setEnabled(!enabled);
    },
    // Soft woody click when pointer/cursor moves to next step
    tick() {
      tone(520, { type: 'triangle', dur: 0.055, gain: 0.08, slideTo: 310 });
    },
    // Crisp upward blip for push / assign / connect
    step() {
      tone(440, { type: 'sine', dur: 0.075, gain: 0.085, slideTo: 587 });
    },
    // Bright harmonic chime for match / best update / valid lock
    chime() {
      tone(659.25, { type: 'sine', dur: 0.16, gain: 0.08 });
      tone(987.77, { type: 'sine', dur: 0.22, gain: 0.06, delay: 0.05 });
    },
    // Low muted thud for pruning / invalid / boundary violation
    error() {
      tone(190, { type: 'sawtooth', dur: 0.13, gain: 0.055, slideTo: 120 });
    },
    // Gentle UI button click
    ui() {
      tone(680, { type: 'sine', dur: 0.035, gain: 0.045, slideTo: 520 });
    },
    // Celebratory major triad when animation reaches Solved outro
    solved() {
      tone(523.25, { type: 'triangle', dur: 0.24, gain: 0.075, delay: 0.0 });
      tone(659.25, { type: 'triangle', dur: 0.24, gain: 0.07, delay: 0.08 });
      tone(783.99, { type: 'triangle', dur: 0.34, gain: 0.08, delay: 0.16 });
      tone(1046.5, { type: 'sine', dur: 0.45, gain: 0.065, delay: 0.24 });
    },
    unlock() {
      ensureCtx();
    },
  };

  window.SFX = SFX;
})();

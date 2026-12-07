// The Lantern Keeper of Misty Hollow — main: game state, the render loop,
// Mara's walk, and what each hotspot does when she reaches it.

var LK = window.LK || (window.LK = {});

LK.state = {
  scene: 'exterior',   // 'exterior' | 'interior'
  doorOpen: false,
  lampLit: false,
  won: false,
  started: false,
  clicks: 0,
  startTime: 0,
  mara: { x: 640, y: 560, targetX: 640, walking: false },
  fade: 0,              // 0 = clear, 1 = fully faded (for scene changes)
  fadeDir: 0,
  fadeAfter: null,
};

LK.main = (function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const bannerEl = document.getElementById('banner');
  const bannerText = document.getElementById('bannerText');
  const titleEl = document.getElementById('title');
  const WALK_SPEED = 260; // px per second

  function isStarted() { return LK.state.started; }
  function isWon() { return LK.state.won; }

  function start() {
    if (LK.state.started) return;
    LK.state.started = true;
    LK.state.startTime = Date.now();
    titleEl.style.display = 'none';
    LK.audio.unlock();
    LK.audio.pickup();
    LK.dialogue.show('intro', () => LK.dialogue.show('intro2'));
  }

  function restart() {
    LK.state.scene = 'exterior';
    LK.state.doorOpen = false;
    LK.state.lampLit = false;
    LK.state.won = false;
    LK.state.clicks = 0;
    LK.state.startTime = Date.now();
    LK.state.mara = { x: 640, y: 560, targetX: 640, walking: false };
    LK.state.fade = 0; LK.state.fadeDir = 0; LK.state.fadeAfter = null;
    bannerEl.style.display = 'none';
    LK.inventory.clear();
    LK.hotspots.resetFocus();
    LK.dialogue.show('intro', () => LK.dialogue.show('intro2'));
  }

  // Mara walks to (x) on the ground, then runs fn when she arrives.
  function walkTo(x, fn) {
    const m = LK.state.mara;
    m.targetX = Math.max(60, Math.min(1220, x));
    m.walking = true;
    m.arriveFn = fn;
  }

  function clickAt(x, y) {
    LK.state.clicks += 1;
    LK.audio.click();
    const h = LK.hotspots.findAt(x, y);
    if (h) { activateHotspot(h); return; }
    // Clicking Mara herself: she talks.
    const m = LK.state.mara;
    if (Math.abs(x - m.x) < 34 && y > m.y - 110 && y < m.y + 10) {
      LK.dialogue.show('mara');
      return;
    }
    // Otherwise she strolls to the clicked spot on the path.
    if (LK.state.scene === 'exterior') walkTo(x, null);
  }

  function activateHotspot(h) {
    LK.state.clicks += 1;
    // Walk over first, then act.
    const stopX = LK.state.scene === 'exterior' ? h.x - 70 : h.x;
    walkTo(stopX, () => doHotspot(h));
  }

  function doHotspot(h) {
    const selected = LK.inventory.getSelected();
    if (h.needs) {
      if (selected === h.needs) {
        LK.inventory.clear();
        LK.audio.door();
        if (h.id === 'door') LK.state.doorOpen = true;
        LK.dialogue.show(h.openLine, () => afterHotspot(h.after));
      } else if (selected) {
        LK.dialogue.show('wrongKey');
      } else {
        LK.dialogue.show(h.lockedLine);
      }
      return;
    }
    // Plain hotspot: play its lines in turn.
    const lines = h.lines || [];
    if (!lines.length) return;
    if (h.id === 'gull') LK.audio.gull();
    LK.dialogue.show(lines[0], () => {
      if (lines[1]) LK.dialogue.show(lines[1]);
    });
  }

  function afterHotspot(after) {
    if (after === 'enterTower') {
      fadeTo(() => {
        LK.state.scene = 'interior';
        LK.state.mara = { x: 470, y: 600, targetX: 470, walking: false };
        LK.hotspots.resetFocus();
        LK.hotspots.setHover(null);
        LK.ui.hideLabel();
        LK.dialogue.show('lampCold');
      });
    } else if (after === 'lightLamp') {
      LK.state.lampLit = true;
      LK.audio.light();
      setTimeout(() => {
        LK.state.won = true;
        LK.audio.win();
        const secs = Math.round((Date.now() - LK.state.startTime) / 1000);
        bannerText.textContent = 'Lit in ' + LK.state.clicks + ' clicks and ' + secs +
          ' seconds. Ships are safe tonight. Misty Hollow sleeps soundly.';
        bannerEl.style.display = 'flex';
        LK.dialogue.show('win');
      }, 1600);
    }
  }

  function fadeTo(fn) {
    LK.state.fadeDir = 1;
    LK.state.fadeAfter = fn;
  }

  // ---- render loop ----

  let lastT = 0;
  function loop(t) {
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016);
    lastT = t;
    update(dt, t);
    draw(t);
    requestAnimationFrame(loop);
  }

  function update(dt, t) {
    const s = LK.state;
    // Mara's walk.
    const m = s.mara;
    if (m.walking) {
      const dx = m.targetX - m.x;
      const step = WALK_SPEED * dt;
      if (Math.abs(dx) <= step) {
        m.x = m.targetX;
        m.walking = false;
        if (m.arriveFn) { const fn = m.arriveFn; m.arriveFn = null; fn(); }
      } else {
        m.x += Math.sign(dx) * step;
      }
    }
    // Fade in / out for scene changes.
    if (s.fadeDir === 1) {
      s.fade = Math.min(1, s.fade + dt * 2.2);
      if (s.fade >= 1) {
        s.fadeDir = -1;
        if (s.fadeAfter) { const fn = s.fadeAfter; s.fadeAfter = null; fn(); }
      }
    } else if (s.fadeDir === -1) {
      s.fade = Math.max(0, s.fade - dt * 2.2);
      if (s.fade <= 0) s.fadeDir = 0;
    }
  }

  function draw(t) {
    const s = LK.state;
    ctx.clearRect(0, 0, 1280, 720);
    if (s.scene === 'exterior') LK.scene.drawExterior(ctx, t, s);
    else LK.scene.drawInterior(ctx, t, s);
    if (s.started) {
      LK.character.drawMara(ctx, s.mara.x, s.mara.y, t, s.mara.walking);
      LK.hotspots.draw(ctx, t);
    }
    if (s.fade > 0) {
      ctx.fillStyle = 'rgba(8,6,16,' + s.fade.toFixed(2) + ')';
      ctx.fillRect(0, 0, 1280, 720);
    }
  }

  function boot() {
    LK.inventory.bind();
    LK.input.bind();
    LK.inventory.render();
    requestAnimationFrame(loop);
  }

  // A small hook for automated play-testing and screenshots: the real game
  // state and the hotspot positions, read-only.
  window.__game = {
    state: LK.state,
    hotspots: () => LK.hotspots.list(),
    mara: () => ({ x: LK.state.mara.x, y: LK.state.mara.y }),
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  return { isStarted, isWon, start, restart, clickAt, activateHotspot };
})();

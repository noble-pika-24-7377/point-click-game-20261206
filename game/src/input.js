// The Lantern Keeper of Misty Hollow — input: mouse clicks on the canvas,
// hover labels, and keyboard play (Tab, Enter, 1 / 2, R).

var LK = window.LK || (window.LK = {});

LK.ui = (function () {
  const labelEl = document.getElementById('hotspotLabel');
  function showLabel(h) {
    if (!h) { hideLabel(); return; }
    labelEl.textContent = h.label;
    labelEl.style.left = h.x + 'px';
    labelEl.style.top = (h.y - h.r * 0.62 - 18) + 'px';
    labelEl.style.display = 'block';
  }
  function hideLabel() { labelEl.style.display = 'none'; }
  return { showLabel, hideLabel };
})();

LK.input = (function () {
  const canvas = document.getElementById('game');
  const titleEl = document.getElementById('title');
  const dialogueEl = document.getElementById('dialogue');

  function canvasPos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function bind() {
    titleEl.addEventListener('click', () => LK.main.start());
    dialogueEl.addEventListener('click', () => LK.dialogue.advance());

    canvas.addEventListener('click', (e) => {
      if (!LK.main.isStarted() || LK.main.isWon()) return;
      LK.audio.unlock();
      const p = canvasPos(e);
      LK.main.clickAt(p.x, p.y);
    });

    canvas.addEventListener('mousemove', (e) => {
      if (!LK.main.isStarted()) return;
      const p = canvasPos(e);
      const h = LK.hotspots.findAt(p.x, p.y);
      LK.hotspots.setHover(h);
      LK.ui.showLabel(h);
      canvas.style.cursor = h ? 'pointer' : 'default';
    });

    canvas.addEventListener('mouseleave', () => {
      LK.hotspots.setHover(null);
      LK.ui.hideLabel();
    });

    document.addEventListener('keydown', (e) => {
      if (!LK.main.isStarted()) {
        if (e.key === 'Enter' || e.key === ' ') LK.main.start();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        LK.hotspots.cycle(e.shiftKey ? -1 : 1);
      } else if (e.key === 'Enter') {
        const h = LK.hotspots.current();
        if (h) LK.main.activateHotspot(h);
      } else if (e.key === ' ') {
        e.preventDefault();
        LK.dialogue.advance();
      } else if (e.key === '1') {
        LK.inventory.select('key');
      } else if (e.key === '2') {
        LK.inventory.select('lantern');
      } else if (e.key === 'r' || e.key === 'R') {
        LK.main.restart();
      } else if (e.key === 'Escape') {
        LK.inventory.clear();
        LK.ui.hideLabel();
      }
    });
  }

  return { bind };
})();

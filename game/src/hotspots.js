// The Lantern Keeper of Misty Hollow — hotspots: the glowing, clickable
// places in each scene, with hover rings, labels and keyboard focus.

var LK = window.LK || (window.LK = {});

LK.hotspots = (function () {
  let hoverId = null;      // hotspot id under the mouse, or null
  let focusIndex = 0;      // keyboard focus, an index into the current list
  let pulseT = 0;

  function list() {
    return LK.DATA.hotspots[LK.state.scene] || [];
  }

  function current() {
    const hs = list();
    if (!hs.length) return null;
    return hs[((focusIndex % hs.length) + hs.length) % hs.length];
  }

  function findAt(x, y) {
    for (const h of list()) {
      const dx = x - h.x, dy = y - h.y;
      if (dx * dx + dy * dy <= h.r * h.r) return h;
    }
    return null;
  }

  function setHover(h) { hoverId = h ? h.id : null; }
  function getHover() { return hoverId; }

  function cycle(dir) {
    const hs = list();
    if (!hs.length) return;
    focusIndex = ((focusIndex + dir) % hs.length + hs.length) % hs.length;
    const h = hs[focusIndex];
    LK.ui.showLabel(h);
  }

  function resetFocus() { focusIndex = 0; }

  // Draw the pulsing golden rings and labels for every hotspot.
  function draw(ctx, t) {
    pulseT = t;
    const hs = list();
    const focused = current();
    for (const h of hs) {
      const isHover = h.id === hoverId;
      const isFocus = focused && h.id === focused.id;
      const pulse = 1 + 0.12 * Math.sin(t * 0.004 + h.x);
      const r = h.r * 0.62 * pulse;
      ctx.save();
      ctx.strokeStyle = isHover || isFocus ? '#ffd76a' : 'rgba(255,215,106,0.75)';
      ctx.lineWidth = isHover || isFocus ? 3.5 : 2.5;
      ctx.setLineDash([10, 7]);
      ctx.lineDashOffset = -t * 0.02;
      ctx.beginPath(); ctx.arc(h.x, h.y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      // A small sparkle dot at the ring's edge.
      const a = t * 0.001 + h.x;
      const sx = h.x + Math.cos(a) * r, sy = h.y + Math.sin(a) * r;
      ctx.fillStyle = '#fff3c0';
      ctx.beginPath(); ctx.arc(sx, sy, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // The canvas tag marks the keyboard-focused hotspot; a hovered one gets
      // its label from the DOM element instead, so the two never double up.
      if (isFocus && !isHover) {
        drawTag(ctx, h.x, h.y - r - 14, h.label);
      }
    }
  }

  function drawTag(ctx, x, y, text) {
    ctx.save();
    ctx.font = 'bold 15px Georgia, serif';
    const w = ctx.measureText(text).width + 22;
    ctx.fillStyle = 'rgba(20,16,28,0.88)';
    ctx.strokeStyle = '#c9a35c';
    ctx.lineWidth = 1;
    roundRect(ctx, x - w / 2, y - 13, w, 26, 6);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffe9b8';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 1);
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  return { list, current, findAt, setHover, getHover, cycle, resetFocus, draw, drawTag };
})();

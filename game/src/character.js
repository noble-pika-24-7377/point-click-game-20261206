// The Lantern Keeper of Misty Hollow — Mara, the lighthouse keeper.
// Drawn as a small painted figure in a yellow raincoat, with an idle sway
// and a simple walk cycle when she moves to a hotspot.

var LK = window.LK || (window.LK = {});

LK.character = (function () {
  // Draw Mara standing at (x, y) — y is the ground under her boots.
  // t: animation clock in ms. walking: true while she moves.
  function drawMara(ctx, x, y, t, walking) {
    const bob = walking ? Math.abs(Math.sin(t * 0.012)) * 3 : Math.sin(t * 0.0016) * 1.5;
    const swing = walking ? Math.sin(t * 0.012) * 6 : 0;
    ctx.save();
    ctx.translate(x, y - bob);
    // Soft shadow.
    ctx.fillStyle = 'rgba(0,0,0,0.30)';
    ctx.beginPath(); ctx.ellipse(0, bob + 2, 26, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Boots.
    ctx.fillStyle = '#3a2c20';
    ctx.fillRect(-12 + swing * 0.4, -16, 9, 16);
    ctx.fillRect(3 - swing * 0.4, -16, 9, 16);
    // Yellow raincoat, flared at the hem.
    ctx.fillStyle = '#e8b93a';
    ctx.beginPath();
    ctx.moveTo(-8, -78); ctx.lineTo(8, -78);
    ctx.lineTo(16, -14); ctx.quadraticCurveTo(0, -8, -16, -14);
    ctx.closePath(); ctx.fill();
    // Coat shading + buttons.
    ctx.fillStyle = 'rgba(120,80,10,0.25)';
    ctx.beginPath(); ctx.moveTo(2, -78); ctx.lineTo(8, -78); ctx.lineTo(16, -14); ctx.quadraticCurveTo(8, -10, 2, -12); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a5a10';
    ctx.beginPath(); ctx.arc(0, -66, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -50, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -34, 2, 0, Math.PI * 2); ctx.fill();
    // Arms.
    ctx.strokeStyle = '#e8b93a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-8, -70); ctx.lineTo(-16, -44 + swing * 0.3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -70); ctx.lineTo(16, -44 - swing * 0.3); ctx.stroke();
    // Hood up, framing her face; auburn hair peeking out.
    ctx.fillStyle = '#e8b93a';
    ctx.beginPath(); ctx.arc(0, -88, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath(); ctx.arc(0, -86, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a4a28';
    ctx.beginPath(); ctx.arc(-3, -94, 8, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
    // Eyes and a small smile.
    ctx.fillStyle = '#2c2118';
    ctx.beginPath(); ctx.arc(-3.5, -87, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(3.5, -87, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#8a4a28'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(0, -82, 3, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();
  }

  return { drawMara };
})();

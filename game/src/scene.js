// The Lantern Keeper of Misty Hollow — painted scenes, drawn on canvas.
// Exterior: a dusk cliff with lighthouse, cottage, jetty and signpost.
// Interior: the lamp room, dark until the great lamp is lit.

var LK = window.LK || (window.LK = {});

LK.scene = (function () {
  const W = 1280, H = 720;

  function sky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, 430);
    g.addColorStop(0, '#232c52');
    g.addColorStop(0.45, '#5b4a78');
    g.addColorStop(0.8, '#c97a4e');
    g.addColorStop(1, '#e8a35c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 430);
    // Stars, fading in as dusk deepens.
    for (let i = 0; i < 46; i++) {
      const sx = (i * 173 + 41) % W;
      const sy = (i * 97 + 23) % 190;
      const tw = 0.35 + 0.3 * Math.sin(t * 0.001 + i * 1.7);
      ctx.fillStyle = 'rgba(255,255,240,' + tw.toFixed(2) + ')';
      ctx.fillRect(sx, sy, 2, 2);
    }
    // Low sun, half sunk at the horizon.
    const sg = ctx.createRadialGradient(1010, 392, 8, 1010, 392, 130);
    sg.addColorStop(0, 'rgba(255,214,140,0.95)');
    sg.addColorStop(0.4, 'rgba(255,170,90,0.55)');
    sg.addColorStop(1, 'rgba(255,150,70,0)');
    ctx.fillStyle = sg;
    ctx.beginPath(); ctx.arc(1010, 392, 130, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd98f';
    ctx.beginPath(); ctx.arc(1010, 392, 34, 0, Math.PI * 2); ctx.fill();
    // Slow clouds.
    ctx.fillStyle = 'rgba(70,52,96,0.55)';
    cloud(ctx, 180 + (t * 0.004 % 1400) - 100, 90, 1.2);
    cloud(ctx, 700 - (t * 0.003 % 900), 150, 0.9);
    cloud(ctx, 1050, 70, 0.7);
  }

  function cloud(ctx, x, y, s) {
    ctx.beginPath();
    ctx.ellipse(x, y, 90 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 55 * s, y + 8 * s, 70 * s, 16 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 60 * s, y + 9 * s, 60 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function sea(ctx, t) {
    const g = ctx.createLinearGradient(0, 400, 0, 570);
    g.addColorStop(0, '#4a6a8c');
    g.addColorStop(0.5, '#2e4a66');
    g.addColorStop(1, '#1d3247');
    ctx.fillStyle = g;
    ctx.fillRect(0, 400, W, 170);
    // Sun glitter on the water.
    ctx.fillStyle = 'rgba(255,190,110,0.35)';
    for (let i = 0; i < 9; i++) {
      const y = 414 + i * 15;
      const wob = Math.sin(t * 0.001 + i * 2.1) * 14;
      ctx.fillRect(960 + wob - i * 4, y, 110 - i * 7, 3);
    }
    // Wave strokes.
    ctx.strokeStyle = 'rgba(200,220,240,0.28)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 7; i++) {
      const y = 428 + i * 18;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 32) {
        const yy = y + Math.sin(x * 0.02 + i * 1.3 + t * 0.0006) * 3;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    // A distant ship with one warm light.
    ctx.fillStyle = '#1a2436';
    ctx.fillRect(180, 428, 74, 10);
    ctx.fillRect(212, 412, 5, 18);
    ctx.fillStyle = '#ffca6a';
    ctx.beginPath(); ctx.arc(216, 424, 3, 0, Math.PI * 2); ctx.fill();
    // Fog band over the water.
    ctx.fillStyle = 'rgba(220,210,200,0.14)';
    ctx.beginPath(); ctx.ellipse(420, 452, 320, 26, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(900, 470, 260, 20, 0, 0, Math.PI * 2); ctx.fill();
  }

  function cliff(ctx) {
    const g = ctx.createLinearGradient(0, 540, 0, H);
    g.addColorStop(0, '#4a3b30');
    g.addColorStop(0.5, '#332820');
    g.addColorStop(1, '#221a15');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 570);
    ctx.bezierCurveTo(220, 540, 420, 575, 640, 552);
    ctx.bezierCurveTo(860, 532, 1060, 565, 1280, 545);
    ctx.lineTo(1280, 720); ctx.lineTo(0, 720);
    ctx.closePath(); ctx.fill();
    // Rocky highlights.
    ctx.fillStyle = 'rgba(190,160,120,0.20)';
    ctx.beginPath(); ctx.ellipse(300, 600, 130, 14, -0.05, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(760, 588, 150, 12, 0.04, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(1150, 606, 110, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Grass tufts along the path.
    ctx.strokeStyle = '#5d6b3a';
    ctx.lineWidth = 2;
    for (let i = 0; i < 26; i++) {
      const gx = (i * 53 + 18) % 1260 + 8;
      const gy = 566 + ((i * 37) % 26);
      ctx.beginPath();
      ctx.moveTo(gx, gy); ctx.lineTo(gx - 3, gy - 9);
      ctx.moveTo(gx + 3, gy); ctx.lineTo(gx + 5, gy - 10);
      ctx.moveTo(gx + 6, gy); ctx.lineTo(gx + 8, gy - 7);
      ctx.stroke();
    }
    // Dirt path from cottage to lighthouse.
    ctx.fillStyle = 'rgba(196,164,120,0.35)';
    ctx.beginPath();
    ctx.moveTo(300, 560); ctx.quadraticCurveTo(620, 548, 900, 560);
    ctx.lineTo(900, 576); ctx.quadraticCurveTo(620, 566, 300, 578);
    ctx.closePath(); ctx.fill();
  }

  function lighthouse(ctx, t, doorOpen, lampLit) {
    // Tower: tapered, white with two red bands.
    ctx.fillStyle = '#e9e2d2';
    ctx.beginPath();
    ctx.moveTo(892, 560); ctx.lineTo(912, 218); ctx.lineTo(968, 218); ctx.lineTo(988, 560);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a63a2e';
    ctx.beginPath(); ctx.moveTo(902, 330); ctx.lineTo(978, 330); ctx.lineTo(982, 392); ctx.lineTo(898, 392); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#a63a2e';
    ctx.beginPath(); ctx.moveTo(907, 452); ctx.lineTo(973, 452); ctx.lineTo(976, 500); ctx.lineTo(904, 500); ctx.closePath(); ctx.fill();
    // Tower shading on the dusk side.
    ctx.fillStyle = 'rgba(60,50,90,0.18)';
    ctx.beginPath(); ctx.moveTo(940, 218); ctx.lineTo(968, 218); ctx.lineTo(988, 560); ctx.lineTo(940, 560); ctx.closePath(); ctx.fill();
    // Gallery + lamp room.
    ctx.fillStyle = '#2c2c34';
    ctx.fillRect(898, 196, 84, 24);
    const glow = lampLit ? 'rgba(255,214,120,0.95)' : '#3a3f52';
    const lg = ctx.createLinearGradient(908, 150, 972, 150);
    lg.addColorStop(0, '#20242e'); lg.addColorStop(0.5, glow); lg.addColorStop(1, '#20242e');
    ctx.fillStyle = lg;
    ctx.fillRect(908, 150, 64, 46);
    ctx.strokeStyle = '#1c1c22'; ctx.lineWidth = 3;
    ctx.strokeRect(908, 150, 64, 46);
    ctx.beginPath(); ctx.moveTo(924, 150); ctx.lineTo(924, 196); ctx.moveTo(956, 150); ctx.lineTo(956, 196); ctx.stroke();
    // Dome roof.
    ctx.fillStyle = '#2c2c34';
    ctx.beginPath(); ctx.moveTo(904, 150); ctx.quadraticCurveTo(940, 116, 976, 150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(940, 122, 4, 0, Math.PI * 2); ctx.fill();
    // Lit lamp beam sweeping the dusk.
    if (lampLit) {
      const a = Math.sin(t * 0.0004) * 0.5;
      ctx.save();
      ctx.translate(940, 172);
      ctx.rotate(a);
      const bg = ctx.createLinearGradient(0, 0, 420, 0);
      bg.addColorStop(0, 'rgba(255,220,130,0.55)');
      bg.addColorStop(1, 'rgba(255,220,130,0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(420, -46); ctx.lineTo(420, 46); ctx.lineTo(0, 6); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // Door at the base.
    ctx.fillStyle = '#5a3d24';
    ctx.beginPath();
    ctx.moveTo(916, 556); ctx.lineTo(916, 500);
    ctx.quadraticCurveTo(940, 478, 964, 500);
    ctx.lineTo(964, 556); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#3a2614'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(940, 482); ctx.lineTo(940, 556); ctx.stroke();
    if (!doorOpen) {
      ctx.fillStyle = '#e8b64c';
      ctx.beginPath(); ctx.arc(952, 524, 4, 0, Math.PI * 2); ctx.fill();
    } else {
      // Open door: dark doorway with warm stair light.
      ctx.fillStyle = '#120c08';
      ctx.beginPath();
      ctx.moveTo(920, 556); ctx.lineTo(920, 500);
      ctx.quadraticCurveTo(940, 480, 960, 500);
      ctx.lineTo(960, 556); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,190,100,0.5)';
      ctx.beginPath(); ctx.moveTo(928, 556); ctx.lineTo(928, 512); ctx.lineTo(952, 512); ctx.lineTo(952, 556); ctx.closePath(); ctx.fill();
    }
    // Small tower windows.
    ctx.fillStyle = '#ffca6a';
    ctx.fillRect(928, 258, 12, 16);
    ctx.fillRect(928, 356, 12, 16);
  }

  function cottage(ctx, t) {
    // Stone cottage with a slate roof and lit windows.
    ctx.fillStyle = '#8a7a64';
    ctx.fillRect(84, 470, 220, 92);
    ctx.fillStyle = '#4a3b34';
    ctx.beginPath(); ctx.moveTo(66, 474); ctx.lineTo(194, 408); ctx.lineTo(322, 474); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#5d4a42';
    ctx.fillRect(258, 420, 22, 52);
    // Chimney smoke.
    ctx.fillStyle = 'rgba(220,215,205,0.35)';
    const sy = 400 - ((t * 0.02) % 40);
    ctx.beginPath(); ctx.arc(272, sy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(282, sy - 16, 9, 0, Math.PI * 2); ctx.fill();
    // Lit windows with cross frames.
    ctx.fillStyle = '#ffca6a';
    ctx.fillRect(112, 492, 34, 40);
    ctx.fillRect(238, 492, 34, 40);
    ctx.strokeStyle = '#4a3b34'; ctx.lineWidth = 3;
    ctx.strokeRect(112, 492, 34, 40); ctx.strokeRect(238, 492, 34, 40);
    ctx.beginPath();
    ctx.moveTo(129, 492); ctx.lineTo(129, 532); ctx.moveTo(112, 512); ctx.lineTo(146, 512);
    ctx.moveTo(255, 492); ctx.lineTo(255, 532); ctx.moveTo(238, 512); ctx.lineTo(272, 512);
    ctx.stroke();
    // Door.
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(176, 496, 34, 66);
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(202, 530, 3, 0, Math.PI * 2); ctx.fill();
    // Warm light spilling from the windows onto the ground.
    ctx.fillStyle = 'rgba(255,200,100,0.12)';
    ctx.beginPath(); ctx.ellipse(129, 566, 46, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(255, 566, 46, 8, 0, 0, Math.PI * 2); ctx.fill();
  }

  function signpost(ctx, t) {
    ctx.fillStyle = '#5a3d24';
    ctx.fillRect(560, 420, 10, 140);
    ctx.fillStyle = '#7a5a34';
    ctx.beginPath(); ctx.moveTo(500, 428); ctx.lineTo(566, 428); ctx.lineTo(578, 440); ctx.lineTo(566, 452); ctx.lineTo(500, 452); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(570, 458); ctx.lineTo(636, 458); ctx.lineTo(624, 470); ctx.lineTo(612, 482); ctx.lineTo(570, 482); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2c2118';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('MISTY HOLLOW', 538, 445);
    ctx.fillText('THE LIGHT', 600, 476);
    // Seagull perched on top, bobbing gently.
    const bob = Math.sin(t * 0.002) * 2;
    const gx = 565, gy = 412 + bob;
    ctx.fillStyle = '#f2f2ee';
    ctx.beginPath(); ctx.ellipse(gx, gy, 16, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(gx + 13, gy - 8, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c8ccd2';
    ctx.beginPath(); ctx.ellipse(gx - 4, gy - 2, 18, 6, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e08a2e';
    ctx.beginPath(); ctx.moveTo(gx + 19, gy - 9); ctx.lineTo(gx + 27, gy - 6); ctx.lineTo(gx + 19, gy - 5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1c1c22';
    ctx.beginPath(); ctx.arc(gx + 15, gy - 10, 1.6, 0, Math.PI * 2); ctx.fill();
    // Thin legs on the post.
    ctx.strokeStyle = '#e08a2e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(gx - 4, gy + 8); ctx.lineTo(gx - 4, gy + 14); ctx.moveTo(gx + 4, gy + 8); ctx.lineTo(gx + 4, gy + 14); ctx.stroke();
  }

  function jetty(ctx) {
    ctx.fillStyle = '#6b4c2e';
    for (let i = 0; i < 5; i++) {
      ctx.save();
      ctx.translate(52 + i * 30, 606 + i * 4);
      ctx.rotate(0.06 * i);
      ctx.fillRect(-14, -5, 30, 10);
      ctx.restore();
    }
    ctx.fillStyle = '#4a3b30';
    ctx.fillRect(40, 596, 8, 34);
    ctx.fillRect(196, 610, 8, 30);
    // Rope coil on the jetty.
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(150, 622, 12, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(150, 622, 7, 0, Math.PI * 2); ctx.stroke();
  }

  function drawExterior(ctx, t, state) {
    sky(ctx, t);
    sea(ctx, t);
    cliff(ctx);
    jetty(ctx);
    cottage(ctx, t);
    signpost(ctx, t);
    lighthouse(ctx, t, state.doorOpen, state.lampLit);
  }

  // ---- Lamp room interior ----

  function drawInterior(ctx, t, state) {
    // Dark room.
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#141824');
    g.addColorStop(1, '#0a0c14');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    // Wooden floor.
    ctx.fillStyle = '#3a2c20';
    ctx.fillRect(0, 580, W, 140);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 2;
    for (let y = 600; y < 720; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    // Round window onto the night sea.
    ctx.fillStyle = '#0e1626';
    ctx.beginPath(); ctx.arc(1060, 300, 92, 0, Math.PI * 2); ctx.fill();
    const wg = ctx.createLinearGradient(980, 220, 1140, 380);
    wg.addColorStop(0, '#1d2c4a'); wg.addColorStop(1, '#0a1220');
    ctx.fillStyle = wg;
    ctx.beginPath(); ctx.arc(1060, 300, 84, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8e4d2';
    ctx.beginPath(); ctx.arc(1030, 268, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2e4a66';
    ctx.fillRect(984, 330, 152, 46);
    ctx.strokeStyle = 'rgba(200,220,240,0.3)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(990, 344); ctx.quadraticCurveTo(1060, 338, 1130, 346); ctx.stroke();
    ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(1060, 300, 88, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(1060, 212); ctx.lineTo(1060, 388); ctx.moveTo(972, 300); ctx.lineTo(1148, 300); ctx.stroke();
    // Brass gears on the wall.
    drawGear(ctx, 240, 420, 62, t * 0.0002);
    drawGear(ctx, 330, 470, 40, -t * 0.00035);
    // The great lamp, centre stage.
    const lit = state.lampLit;
    if (lit) {
      const lg = ctx.createRadialGradient(640, 330, 20, 640, 330, 420);
      lg.addColorStop(0, 'rgba(255,214,120,0.55)');
      lg.addColorStop(1, 'rgba(255,214,120,0)');
      ctx.fillStyle = lg;
      ctx.beginPath(); ctx.arc(640, 330, 420, 0, Math.PI * 2); ctx.fill();
      // Rotating beam out of the window.
      ctx.save();
      ctx.translate(640, 330);
      ctx.rotate(Math.sin(t * 0.0004) * 0.35 - 0.5);
      const bg = ctx.createLinearGradient(0, 0, 520, 0);
      bg.addColorStop(0, 'rgba(255,220,130,0.5)');
      bg.addColorStop(1, 'rgba(255,220,130,0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(520, -70); ctx.lineTo(520, 70); ctx.lineTo(0, 10); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // Lamp pedestal and glass.
    ctx.fillStyle = '#6b5a2e';
    ctx.fillRect(600, 470, 80, 110);
    ctx.fillStyle = '#8a7648';
    ctx.fillRect(588, 458, 104, 16);
    const glass = lit ? '#ffe9a8' : '#2c3242';
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.moveTo(580, 458); ctx.lineTo(596, 250); ctx.lineTo(684, 250); ctx.lineTo(700, 458);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(580, 458); ctx.lineTo(596, 250); ctx.lineTo(684, 250); ctx.lineTo(700, 458);
    ctx.closePath(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(640, 250); ctx.lineTo(640, 458); ctx.stroke();
    // Flame.
    if (lit) {
      const fl = 26 + Math.sin(t * 0.006) * 4;
      ctx.fillStyle = '#ffca5a';
      ctx.beginPath();
      ctx.ellipse(640, 400, 16, fl, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff3c0';
      ctx.beginPath(); ctx.ellipse(640, 406, 8, fl * 0.55, 0, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = '#1a1e2a';
      ctx.beginPath(); ctx.ellipse(640, 404, 12, 18, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Brass cap.
    ctx.fillStyle = '#8a7648';
    ctx.beginPath(); ctx.moveTo(592, 250); ctx.lineTo(688, 250); ctx.lineTo(672, 218); ctx.lineTo(608, 218); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(640, 210, 6, 0, Math.PI * 2); ctx.fill();
    // Oil can and rope on the floor.
    ctx.fillStyle = '#7a6a3a';
    ctx.fillRect(420, 540, 34, 40);
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(452, 548, 10, 0, Math.PI * 2); ctx.fill();
    // Stairs down, left.
    ctx.fillStyle = '#241a12';
    for (let i = 0; i < 4; i++) {
      ctx.fillRect(60 + i * 26, 520 - i * 18, 90 - i * 26, 16);
    }
  }

  function drawGear(ctx, x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = '#8a7648';
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-6, -r - 8, 12, 14);
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c2c34';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  return { drawExterior, drawInterior };
})();

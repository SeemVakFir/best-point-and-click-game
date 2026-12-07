// Painting for "Last Kopi at Warung Senja": every pixel of the warung scene is
// drawn here on a 2D canvas — dusk sky, street, warung, characters, inventory
// strip, dialogue box, title and ending screens. One clear job: draw the state.

import { CANVAS_HEIGHT, CANVAS_WIDTH, HOTSPOTS, ITEM_DEFS, PALETTE } from './config.js';
import { hasItem } from './state.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSky(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, CANVAS_WIDTH, 360);
  // Low sun with a soft glow.
  const glow = ctx.createRadialGradient(1050, 300, 10, 1050, 300, 150);
  glow.addColorStop(0, 'rgba(255, 217, 138, 0.95)');
  glow.addColorStop(0.4, 'rgba(242, 166, 90, 0.45)');
  glow.addColorStop(1, 'rgba(242, 166, 90, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(880, 130, 340, 340);
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath();
  ctx.arc(1050, 300, 42, 0, Math.PI * 2);
  ctx.fill();
  // Distant rooftops and a mosque dome silhouette.
  ctx.fillStyle = '#4a2440';
  ctx.fillRect(0, 300, 220, 60);
  ctx.fillRect(240, 318, 180, 42);
  ctx.beginPath();
  ctx.arc(700, 330, 34, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(666, 330, 68, 30);
  ctx.fillRect(1180, 312, 100, 48);
  // A few early stars.
  ctx.fillStyle = 'rgba(247, 232, 200, 0.8)';
  for (const [x, y] of [[80, 60], [300, 40], [520, 80], [760, 50], [1120, 90], [640, 30]]) {
    ctx.fillRect(x, y, 3, 3);
  }
}

function drawStreet(ctx) {
  ctx.fillStyle = PALETTE.street;
  ctx.fillRect(0, 360, CANVAS_WIDTH, 360);
  // Wet road sheen.
  ctx.fillStyle = 'rgba(242, 166, 90, 0.12)';
  ctx.fillRect(0, 470, CANVAS_WIDTH, 8);
  ctx.fillRect(0, 560, CANVAS_WIDTH, 5);
  // Parked ojek (motorbike) silhouette, far left.
  ctx.strokeStyle = '#120c12';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(120, 560, 26, 0, Math.PI * 2);
  ctx.arc(260, 560, 26, 0, Math.PI * 2);
  ctx.moveTo(120, 560);
  ctx.lineTo(180, 500);
  ctx.lineTo(260, 560);
  ctx.moveTo(180, 500);
  ctx.lineTo(230, 500);
  ctx.stroke();
  ctx.fillStyle = '#120c12';
  ctx.fillRect(150, 470, 90, 10);
}

function drawWarung(ctx, state) {
  // Back wall.
  ctx.fillStyle = PALETTE.wall;
  ctx.fillRect(340, 150, 640, 270);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  for (let x = 340; x < 980; x += 46) ctx.fillRect(x, 150, 3, 270);
  // Roof: wide terracotta trapezoid with a sagging ridge.
  ctx.fillStyle = '#8a3b2a';
  ctx.beginPath();
  ctx.moveTo(300, 150);
  ctx.lineTo(1020, 150);
  ctx.lineTo(980, 62);
  ctx.lineTo(340, 62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6e2d20';
  ctx.fillRect(330, 62, 660, 12);
  // Wooden posts.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(330, 150, 22, 270);
  ctx.fillRect(958, 150, 22, 270);
  // Hand-painted signboard.
  ctx.fillStyle = '#f7e8c8';
  roundRect(ctx, 560, 84, 320, 66, 8);
  ctx.fill();
  ctx.fillStyle = '#8a3b2a';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('WARUNG SENJA', 720, 116);
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillStyle = '#6b4226';
  ctx.fillText('kopi tubruk • sejak 1987 • tutup malam ini', 720, 138);
  // String lights under the roof.
  ctx.strokeStyle = '#3a2416';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(340, 150);
  ctx.quadraticCurveTo(660, 210, 980, 150);
  ctx.stroke();
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const x = 340 + (980 - 340) * t;
    const y = 150 + Math.sin(t * Math.PI) * 42;
    ctx.fillStyle = i % 2 ? '#ffd24a' : '#ff9d5c';
    ctx.beginPath();
    ctx.arc(x, y + 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Hanging bulb over the counter, glowing when the stove is lit.
  const lit = state.stoveLit;
  ctx.strokeStyle = '#241610';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(720, 150);
  ctx.lineTo(720, 210);
  ctx.stroke();
  const bulbGlow = ctx.createRadialGradient(720, 226, 4, 720, 226, lit ? 130 : 60);
  bulbGlow.addColorStop(0, lit ? 'rgba(255, 202, 106, 0.9)' : 'rgba(255, 202, 106, 0.35)');
  bulbGlow.addColorStop(1, 'rgba(255, 202, 106, 0)');
  ctx.fillStyle = bulbGlow;
  ctx.fillRect(590, 96, 260, 260);
  ctx.fillStyle = PALETTE.bulbGlow;
  ctx.beginPath();
  ctx.arc(720, 226, 11, 0, Math.PI * 2);
  ctx.fill();
  // Counter.
  ctx.fillStyle = PALETTE.counterTop;
  ctx.fillRect(360, 420, 620, 26);
  ctx.fillStyle = PALETTE.wood;
  ctx.fillRect(368, 446, 604, 120);
  ctx.fillStyle = PALETTE.woodDark;
  for (let x = 400; x < 960; x += 72) ctx.fillRect(x, 446, 5, 120);
  // Chalk menu on the wall.
  ctx.fillStyle = '#2e2018';
  roundRect(ctx, 380, 180, 130, 110, 6);
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('KOPI TUBRUK  5rb', 392, 205);
  ctx.fillText('TEH MANIS   3rb', 392, 228);
  ctx.fillText('GORENGAN   2rb', 392, 251);
  ctx.fillText('KENANGAN  gratis', 392, 274);
}

function drawStoveAndKettle(ctx, state) {
  // Gas stove body.
  ctx.fillStyle = '#2b2b30';
  roundRect(ctx, 372, 400, 168, 66, 8);
  ctx.fill();
  ctx.fillStyle = '#3d3d44';
  ctx.fillRect(386, 372, 140, 28);
  // Flame when lit, flickering with the sparkle clock.
  if (state.stoveLit) {
    const f = Math.sin(state.sparkle * 0.3) * 4;
    ctx.fillStyle = '#ff9d2e';
    ctx.beginPath();
    ctx.moveTo(406, 400);
    ctx.quadraticCurveTo(426, 372 + f, 446, 400);
    ctx.quadraticCurveTo(466, 372 - f, 486, 400);
    ctx.quadraticCurveTo(506, 372 + f, 526, 400);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd24a';
    ctx.beginPath();
    ctx.moveTo(426, 400);
    ctx.quadraticCurveTo(456, 380, 486, 400);
    ctx.closePath();
    ctx.fill();
  }
  // Kettle on top, steaming when the water boiled.
  ctx.fillStyle = '#8f9aa5';
  ctx.beginPath();
  ctx.moveTo(412, 372);
  ctx.lineTo(422, 306);
  ctx.lineTo(490, 306);
  ctx.lineTo(500, 372);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#6e7880';
  ctx.fillRect(438, 296, 36, 12);
  ctx.strokeStyle = '#8f9aa5';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(500, 330);
  ctx.quadraticCurveTo(524, 320, 516, 300);
  ctx.stroke();
  if (state.waterBoiled) {
    ctx.strokeStyle = 'rgba(247, 232, 200, 0.75)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      const x = 446 + i * 12;
      const wob = Math.sin(state.sparkle * 0.15 + i) * 5;
      ctx.beginPath();
      ctx.moveTo(x, 296);
      ctx.quadraticCurveTo(x + wob, 272, x - wob, 248);
      ctx.stroke();
    }
  }
}

function drawCounterItems(ctx, state) {
  // Sugar jar (empty until Mochi gives up the cubes — the jar itself stays empty).
  ctx.fillStyle = 'rgba(247, 232, 200, 0.9)';
  roundRect(ctx, 600, 396, 76, 72, 8);
  ctx.fill();
  ctx.fillStyle = '#6b4226';
  ctx.fillRect(608, 388, 60, 12);
  ctx.fillStyle = '#241610';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('GULA', 638, 440);
  // Tin cup, dark kopi inside once filled.
  ctx.fillStyle = '#c8ccd2';
  ctx.beginPath();
  ctx.moveTo(700, 404);
  ctx.lineTo(772, 404);
  ctx.lineTo(766, 468);
  ctx.lineTo(706, 468);
  ctx.closePath();
  ctx.fill();
  if (state.cupFilled) {
    ctx.fillStyle = '#2a1508';
    ctx.beginPath();
    ctx.ellipse(736, 408, 32, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    if (state.sugarAdded) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(726, 402, 8, 8);
      ctx.fillRect(742, 404, 8, 8);
    }
  }
  // Mochi the cat, loafing on the counter.
  const bob = Math.sin(state.sparkle * 0.08) * 2;
  ctx.fillStyle = '#e07830';
  ctx.beginPath();
  ctx.ellipse(905, 446 + bob, 48, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(872, 414 + bob, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(856, 400 + bob);
  ctx.lineTo(862, 382 + bob);
  ctx.lineTo(872, 398 + bob);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(880, 398 + bob);
  ctx.lineTo(890, 380 + bob);
  ctx.lineTo(894, 400 + bob);
  ctx.closePath();
  ctx.fill();
  // Tail curled around the loaf.
  ctx.strokeStyle = '#e07830';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(948, 448 + bob, 20, -0.6, 1.4);
  ctx.stroke();
  // Eyes: half-closed, judging.
  ctx.fillStyle = '#241610';
  ctx.fillRect(862, 410 + bob, 6, 2);
  ctx.fillRect(876, 410 + bob, 6, 2);
  ctx.strokeStyle = '#241610';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(866, 424 + bob);
  ctx.quadraticCurveTo(872, 428 + bob, 878, 424 + bob);
  ctx.stroke();
}

function drawPakTono(ctx) {
  // Behind the counter: shoulders, batik shirt, head, cap, moustache.
  ctx.fillStyle = '#7a4a8a';
  ctx.beginPath();
  ctx.moveTo(480, 420);
  ctx.quadraticCurveTo(490, 330, 555, 322);
  ctx.quadraticCurveTo(620, 330, 630, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.beginPath();
  ctx.moveTo(540, 330);
  ctx.lineTo(570, 330);
  ctx.lineTo(562, 420);
  ctx.lineTo(548, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#d9a066';
  ctx.beginPath();
  ctx.arc(555, 268, 40, 0, Math.PI * 2);
  ctx.fill();
  // Cap.
  ctx.fillStyle = '#3a2c1c';
  ctx.beginPath();
  ctx.arc(555, 248, 40, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(515, 244, 80, 10);
  // Moustache and smile lines.
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath();
  ctx.ellipse(555, 288, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#241610';
  ctx.fillRect(540, 262, 7, 3);
  ctx.fillRect(563, 262, 7, 3);
  // One hand resting on the counter, holding a rag.
  ctx.fillStyle = '#d9a066';
  ctx.beginPath();
  ctx.arc(620, 414, 14, 0, Math.PI * 2);
  ctx.fill();
}

function drawBuRatna(ctx) {
  // Seated at the right table: kebaya, bun, glasses, waiting patiently.
  ctx.fillStyle = '#2e6f6a';
  ctx.beginPath();
  ctx.moveTo(1010, 520);
  ctx.quadraticCurveTo(1010, 360, 1085, 350);
  ctx.quadraticCurveTo(1160, 360, 1160, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#f2c14e';
  ctx.beginPath();
  ctx.moveTo(1085, 350);
  ctx.lineTo(1085, 520);
  ctx.lineTo(1100, 520);
  ctx.lineTo(1100, 350);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8b88a';
  ctx.beginPath();
  ctx.arc(1085, 300, 38, 0, Math.PI * 2);
  ctx.fill();
  // Grey bun.
  ctx.fillStyle = '#cfcfcf';
  ctx.beginPath();
  ctx.arc(1085, 258, 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(1085, 288, 40, Math.PI, 0);
  ctx.fill();
  // Glasses.
  ctx.strokeStyle = '#241610';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(1070, 298, 11, 0, Math.PI * 2);
  ctx.arc(1100, 298, 11, 0, Math.PI * 2);
  ctx.moveTo(1081, 298);
  ctx.lineTo(1089, 298);
  ctx.stroke();
  // Her table with a small vase.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(990, 520, 190, 12);
  ctx.fillRect(1078, 532, 14, 60);
  ctx.fillStyle = '#7a4a8a';
  ctx.beginPath();
  ctx.moveTo(1020, 520);
  ctx.lineTo(1026, 496);
  ctx.lineTo(1038, 496);
  ctx.lineTo(1044, 520);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e07830';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(1032, 496);
  ctx.lineTo(1032, 478);
  ctx.stroke();
  ctx.fillStyle = '#ff9d5c';
  ctx.beginPath();
  ctx.arc(1032, 474, 6, 0, Math.PI * 2);
  ctx.fill();
}

function drawRani(ctx) {
  // The player: ojek driver in a green jacket, standing left, holding her helmet.
  ctx.fillStyle = '#1f7a4d';
  ctx.beginPath();
  ctx.moveTo(190, 620);
  ctx.quadraticCurveTo(185, 470, 240, 460);
  ctx.quadraticCurveTo(295, 470, 290, 620);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#241610';
  ctx.fillRect(238, 470, 8, 150);
  ctx.fillStyle = '#2b2b30';
  ctx.fillRect(180, 620, 40, 60);
  ctx.fillRect(258, 620, 40, 60);
  ctx.fillStyle = '#c98a4b';
  ctx.beginPath();
  ctx.arc(240, 420, 34, 0, Math.PI * 2);
  ctx.fill();
  // Ponytail.
  ctx.fillStyle = '#241610';
  ctx.beginPath();
  ctx.arc(240, 392, 34, Math.PI, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(270, 392);
  ctx.quadraticCurveTo(300, 420, 292, 470);
  ctx.quadraticCurveTo(276, 430, 272, 400);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#241610';
  ctx.fillRect(226, 414, 6, 3);
  ctx.fillRect(248, 414, 6, 3);
  // Helmet under her arm.
  ctx.fillStyle = '#1f7a4d';
  ctx.beginPath();
  ctx.arc(306, 540, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.fillRect(296, 516, 20, 6);
}

function drawRadioAndBus(ctx, state) {
  // Old radio on a side crate, left.
  ctx.fillStyle = PALETTE.woodDark;
  ctx.fillRect(150, 438, 110, 60);
  ctx.fillStyle = '#5a3a22';
  roundRect(ctx, 156, 372, 98, 66, 6);
  ctx.fill();
  ctx.fillStyle = '#f7e8c8';
  ctx.beginPath();
  ctx.arc(178, 396, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2b30';
  ctx.fillRect(200, 386, 44, 8);
  ctx.fillRect(200, 400, 44, 8);
  if (state.radioOn) {
    ctx.strokeStyle = '#ffd24a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(178, 396, 20 + Math.sin(state.sparkle * 0.2) * 3, 0, Math.PI * 2);
    ctx.stroke();
  }
  // Bus stop sign, far left on the street.
  ctx.fillStyle = '#3a3a3a';
  ctx.fillRect(96, 300, 8, 220);
  ctx.fillStyle = '#1f5fa8';
  ctx.beginPath();
  ctx.arc(100, 280, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BUS', 100, 288);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('9 PM', 100, 330);
}

// A four-point glint over each hotspot so they read as usable at a glance.
function drawHotspotGlints(ctx, state) {
  const t = state.sparkle;
  for (const h of HOTSPOTS) {
    let cx;
    let cy;
    if (h.shape === 'circle') {
      cx = h.cx;
      cy = h.cy - h.r - 8;
    } else {
      cx = h.x + h.w / 2;
      cy = h.y - 10;
    }
    const s = 5 + Math.sin(t * 0.12 + cx) * 2;
    ctx.fillStyle = 'rgba(255, 210, 74, 0.9)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - s);
    ctx.lineTo(cx + 2, cy - 2);
    ctx.lineTo(cx + s, cy);
    ctx.lineTo(cx + 2, cy + 2);
    ctx.lineTo(cx, cy + s);
    ctx.lineTo(cx - 2, cy + 2);
    ctx.lineTo(cx - s, cy);
    ctx.lineTo(cx - 2, cy - 2);
    ctx.closePath();
    ctx.fill();
  }
}

function drawHover(ctx, state) {
  if (!state.hover || state.hover.startsWith('inventory:')) return;
  const h = HOTSPOTS.find((x) => x.id === state.hover);
  if (!h) return;
  ctx.strokeStyle = 'rgba(255, 210, 74, 0.95)';
  ctx.lineWidth = 3;
  if (h.shape === 'circle') {
    ctx.beginPath();
    ctx.arc(h.cx, h.cy, h.r + 6, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    roundRect(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 10);
    ctx.stroke();
  }
  // Cursor label.
  const label = `${h.verb} ${h.label}`;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  const x = Math.min(Math.max(state.mouseX + 14, 8), CANVAS_WIDTH - w - 8);
  const y = Math.min(state.mouseY + 18, CANVAS_HEIGHT - 34);
  ctx.fillStyle = 'rgba(20, 12, 18, 0.9)';
  roundRect(ctx, x, y, w, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#ffd24a';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 10, y + 18);
}

function drawInventory(ctx, state) {
  ctx.fillStyle = 'rgba(16, 10, 16, 0.92)';
  ctx.fillRect(0, 640, CANVAS_WIDTH, 80);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 24, 664);
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillStyle = '#8a7a66';
  ctx.fillText('click an item, then click where to use it', 24, 700);
  state.inventory.forEach((id, i) => {
    const x = 300 + i * 120;
    const y = 650;
    const selected = state.selectedItem === id;
    ctx.fillStyle = selected ? '#ffd24a' : '#2e2018';
    roundRect(ctx, x, y, 108, 60, 8);
    ctx.fill();
    if (selected) {
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      roundRect(ctx, x, y, 108, 60, 8);
      ctx.stroke();
    }
    drawItemIcon(ctx, id, x + 54, y + 24);
    ctx.fillStyle = selected ? '#241610' : '#f7e8c8';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(ITEM_DEFS[id].label, x + 54, y + 50);
  });
  // Objective reminder on the right.
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.textAlign = 'right';
  const goal = state.served
    ? 'Served! The last kopi is done.'
    : !state.stoveLit ? 'Goal: light the stove'
      : !state.waterBoiled ? 'Goal: boil the kettle'
        : !state.cupFilled ? 'Goal: fill the cup'
          : !state.sugarAdded ? 'Goal: sweeten the kopi'
            : 'Goal: serve Bu Ratna';
  ctx.fillText(goal, CANVAS_WIDTH - 24, 682);
  ctx.fillStyle = '#8a7a66';
  ctx.font = '12px Georgia, serif';
  ctx.fillText(`clicks: ${state.clicks}`, CANVAS_WIDTH - 24, 702);
}

export function drawItemIcon(ctx, id, cx, cy) {
  ctx.save();
  ctx.translate(cx, cy);
  switch (id) {
    case 'matches':
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(-14, -10, 28, 16);
      ctx.fillStyle = '#f7e8c8';
      ctx.fillRect(-14, -10, 28, 5);
      ctx.fillStyle = '#8a5a33';
      ctx.fillRect(-10, 6, 3, 8);
      ctx.fillRect(-2, 6, 3, 8);
      ctx.fillRect(6, 6, 3, 8);
      break;
    case 'ticket':
      ctx.fillStyle = '#f7e8c8';
      ctx.fillRect(-16, -9, 32, 18);
      ctx.fillStyle = '#1f5fa8';
      ctx.fillRect(-16, -9, 32, 5);
      ctx.fillStyle = '#241610';
      ctx.fillRect(-10, 0, 20, 2);
      ctx.fillRect(-10, 5, 12, 2);
      break;
    case 'sugar':
      ctx.fillStyle = '#fff';
      ctx.fillRect(-14, -8, 12, 12);
      ctx.fillRect(2, -8, 12, 12);
      ctx.fillRect(-6, 4, 12, 12);
      ctx.strokeStyle = '#c9c9c9';
      ctx.lineWidth = 1;
      ctx.strokeRect(-14, -8, 12, 12);
      ctx.strokeRect(2, -8, 12, 12);
      ctx.strokeRect(-6, 4, 12, 12);
      break;
    case 'coin':
      ctx.fillStyle = '#ffd24a';
      ctx.beginPath();
      ctx.arc(0, 0, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#a87e1f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 9, 0, Math.PI * 2);
      ctx.stroke();
      break;
    case 'kopi':
      ctx.fillStyle = '#c8ccd2';
      ctx.fillRect(-12, -10, 24, 20);
      ctx.fillStyle = '#2a1508';
      ctx.fillRect(-12, -10, 24, 5);
      break;
    default:
      break;
  }
  ctx.restore();
}

function drawDialogue(ctx, state) {
  if (!state.dialogue) return;
  const { speaker, text } = state.dialogue;
  ctx.fillStyle = 'rgba(20, 12, 18, 0.88)';
  roundRect(ctx, 140, 500, 1000, 126, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2;
  roundRect(ctx, 140, 500, 1000, 126, 12);
  ctx.stroke();
  ctx.fillStyle = '#ffd24a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, 164, 530);
  ctx.fillStyle = '#f7e8c8';
  ctx.font = '17px Georgia, serif';
  wrapText(ctx, text, 164, 556, 952, 24);
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(22, 12, 24, 0.72)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = '#ffd24a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('LAST KOPI AT', CANVAS_WIDTH / 2, 250);
  ctx.fillText('WARUNG SENJA', CANVAS_WIDTH / 2, 316);
  ctx.fillStyle = '#f7e8c8';
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('A point-and-click farewell in one Jakarta warung', CANVAS_WIDTH / 2, 360);
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Bu Ratna wants her usual kopi tubruk before the 9pm bus.', CANVAS_WIDTH / 2, 410);
  ctx.fillText('The stove is cold, the sugar is gone, and the cat knows something.', CANVAS_WIDTH / 2, 436);
  const pulse = 0.6 + Math.sin(state.sparkle * 0.1) * 0.4;
  ctx.fillStyle = `rgba(255, 210, 74, ${pulse})`;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— CLICK TO START —', CANVAS_WIDTH / 2, 510);
  ctx.fillStyle = '#c9a86a';
  ctx.font = '14px Georgia, serif';
  ctx.fillText('Click objects to use them. Click an inventory item first to use it on something.', CANVAS_WIDTH / 2, 556);
}

function drawEnding(ctx, state) {
  ctx.fillStyle = 'rgba(22, 12, 24, 0.82)';
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = '#ffd24a';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LAST KOPI IS SERVED', CANVAS_WIDTH / 2, 220);
  ctx.fillStyle = '#f7e8c8';
  ctx.font = '19px Georgia, serif';
  wrapTextCentered(ctx, state.endLine, CANVAS_WIDTH / 2, 280, 860, 28);
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 17px Georgia, serif';
  ctx.fillText(`Finished in ${state.elapsedSec}s with ${state.clicks} clicks. Mochi kept the sugar.`, CANVAS_WIDTH / 2, 470);
  ctx.fillStyle = '#ffd24a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— THE END —  Press R to play again', CANVAS_WIDTH / 2, 530);
}

function wrapTextCentered(ctx, text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, cx, cy);
}

// The one entry point the game loop calls every frame.
export function drawScene(ctx, state) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawSky(ctx);
  drawStreet(ctx);
  drawWarung(ctx, state);
  drawRadioAndBus(ctx, state);
  drawPakTono(ctx);
  drawRani(ctx);
  drawBuRatna(ctx);
  drawStoveAndKettle(ctx, state);
  drawCounterItems(ctx, state);
  drawHotspotGlints(ctx, state);
  if (state.phase === 'play') {
    drawHover(ctx, state);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
  } else if (state.phase === 'title') {
    drawInventory(ctx, state);
    drawTitle(ctx, state);
  } else if (state.phase === 'end') {
    drawInventory(ctx, state);
    drawEnding(ctx, state);
  }
  void hasItem;
}

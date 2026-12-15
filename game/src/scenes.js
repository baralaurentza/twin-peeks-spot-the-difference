// The six Twin Peeks scenes. Each scene draws itself twice from the
// same code: variant "a" is the original picture, variant "b" carries
// the listed differences. Difference coordinates live beside the art
// so a click can be judged against the exact spot that changed.
import {
  W, H, circle, ellipse, rect, line, path, text, cloud, sun, tree, pine,
  flower, bird, butterfly, balloon, star, scatter, svgDoc, vgrad,
} from './art.js';

// True when this panel is the changed twin and the change applies.
const changed = (v, id, list) => v === 'b' && list.includes(id);

/* ---------------- 1. Sunny Park (5 differences, gentle) ---------------- */
function drawPark(v) {
  const ids = ['kite', 'duck', 'apple', 'umbrella', 'book'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('park-sky', '#7ec8f7', '#dff4ff');
  s += rect(0, 0, W, H, 'url(#park-sky)');
  s += sun(84, 78, 34);
  s += cloud(250, 64, 1) + cloud(470, 48, 0.8) + cloud(580, 118, 0.65, '#ffffff', 0.85);
  s += bird(330, 110, 0.8) + bird(392, 86, 0.62, '#ff8787', '#ffe3e3') + bird(180, 140, 0.55, '#63e6be', '#e6fcf5', -1);
  // Kite with a bow tail — difference: its colour.
  const kiteCol = c('kite') ? '#9775fa' : '#ff5252';
  s += path('M 512 42 L 548 86 L 512 138 L 476 86 Z', kiteCol);
  s += path('M 512 42 L 548 86 L 512 86 Z', '#ffffff', 'opacity="0.35"');
  s += line(512, 138, 470, 226, '#5b4a68', 2);
  s += path('M 492 178 l -14 -6 l 4 14 Z', '#ffd93c') + path('M 480 206 l -14 -6 l 4 14 Z', '#2ec4b6');
  // Rolling hills and lawn.
  s += ellipse(120, 330, 300, 110, '#8ce99a') + ellipse(560, 340, 320, 120, '#69db7c');
  s += rect(0, 348, W, 132, '#51cf66');
  s += path('M 250 480 C 300 420 330 392 322 348 L 392 348 C 392 398 420 438 470 480 Z', '#f1d9a7');
  s += scatter(11, 40, 8, 360, 624, 112, 2, 4, '#40b357', 0.7);
  // Apple tree — difference: one apple vanishes.
  s += tree(112, 372, 1.25);
  const apples = [[78, 252], [122, 232], [150, 272], [96, 292], [140, 306]];
  apples.forEach(([x, y], i) => {
    if (i === 2 && c('apple')) return;
    s += circle(x, y, 9, '#e03131') + ellipse(x - 3, y - 3, 3, 2, '#ffc9c9');
  });
  s += tree(560, 366, 1.05) + pine(468, 360, 0.9) + tree(238, 356, 0.8);
  // Pond with a duck — difference: the duck swims away.
  s += ellipse(150, 428, 118, 42, '#4dabf7') + ellipse(150, 422, 100, 34, '#74c0fc');
  s += path('M 70 424 q 18 -8 36 0 M 196 442 q 18 -8 36 0', 'none', 'stroke="#e7f5ff" stroke-width="4" fill="none" stroke-linecap="round"');
  if (!c('duck')) {
    s += ellipse(168, 414, 24, 15, '#ffffff') + circle(188, 400, 11, '#ffffff') +
      path('M 198 400 L 214 405 L 198 410 Z', '#ffb703') + circle(191, 397, 2.4, '#212529') +
      ellipse(162, 410, 12, 7, '#e9ecef');
  }
  s += flower(44, 462, '#ff6b9d') + flower(282, 452, '#ffd43b', '#e8590c') +
    flower(596, 458, '#b197fc') + flower(520, 438, '#ff8787', '#fff3bf', 0.85);
  // Bench with a book — difference: the book is gone.
  s += rect(330, 398, 116, 12, '#a9713c', 5) + rect(330, 372, 116, 10, '#b9834c', 5) +
    rect(330, 386, 116, 8, '#b9834c', 4) +
    rect(340, 410, 10, 34, '#5b4a68') + rect(426, 410, 10, 34, '#5b4a68');
  if (!c('book')) {
    s += rect(392, 380, 34, 20, '#e03131', 3) + rect(396, 383, 26, 14, '#fff5f5', 2) +
      line(409, 383, 409, 397, '#e03131', 2.5);
  }
  // Ice-cream cart — difference: umbrella colour.
  const umb = c('umbrella') ? '#2ec4b6' : '#ff6b9d';
  s += rect(508, 396, 96, 52, '#fff5f5', 8) + rect(508, 396, 96, 16, '#ffd6e0', 8) +
    circle(532, 456, 13, '#343a40') + circle(532, 456, 6, '#ced4da') +
    circle(582, 456, 13, '#343a40') + circle(582, 456, 6, '#ced4da') +
    line(556, 396, 556, 330, '#7a4a21', 5);
  s += path(`M 492 338 Q 556 282 620 338 Q 588 322 556 338 Q 524 322 492 338 Z`, umb);
  s += path('M 524 322 Q 556 296 588 322 Q 572 314 556 324 Q 540 314 524 322 Z', '#ffffff', 'opacity="0.55"');
  s += circle(532, 388, 10, '#ffa8c5') + path('M 524 394 L 540 394 L 532 410 Z', '#e0a458') +
    circle(576, 388, 10, '#a5d8ff') + path('M 568 394 L 584 394 L 576 410 Z', '#e0a458');
  // Picnic blanket, basket and a spotted dog.
  s += path('M 236 452 L 322 452 L 340 478 L 220 478 Z', '#ff8787') +
    path('M 250 452 L 262 478 M 286 452 L 294 478', 'none', 'stroke="#ffe3e3" stroke-width="6"');
  s += rect(262, 428, 40, 26, '#c98a4b', 5) + path('M 266 428 Q 282 408 298 428', 'none', 'stroke="#a9713c" stroke-width="5" fill="none"');
  s += ellipse(356, 458, 26, 15, '#f1e3d3') + circle(382, 446, 13, '#f1e3d3') +
    ellipse(376, 436, 6, 11, '#b08968') + circle(366, 454, 7, '#b08968') +
    path('M 332 450 Q 318 438 322 428', 'none', 'stroke="#f1e3d3" stroke-width="7" fill="none" stroke-linecap="round"') +
    circle(386, 443, 2.4, '#212529') + circle(394, 450, 3.4, '#212529');
  s += butterfly(430, 300, 0.9, '#ffa8c5', '#ffe3ec') + butterfly(60, 180, 0.75, '#74c0fc', '#e7f5ff');
  return svgDoc(s, 'Sunny park scene');
}

/* ---------------- 2. Cosy Kitchen (6 differences) ---------------- */
function drawKitchen(v) {
  const ids = ['clock', 'curtain', 'kettle', 'banana', 'magnet', 'cat'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('kitchen-wall', '#ffe8cc', '#ffd8a8');
  s += rect(0, 0, W, H, 'url(#kitchen-wall)');
  s += rect(0, 392, W, 88, '#b07a45');
  for (let i = 0; i < 8; i++) s += line(i * 86, 392, i * 86 - 30, 480, '#96653a', 4);
  s += ellipse(320, 448, 210, 30, '#e8590c', 'opacity="0.28"');
  // Window with curtains — difference: curtain colour.
  const curt = c('curtain') ? '#4dabf7' : '#ff8787';
  s += rect(66, 52, 196, 196, '#a5d8ff', 10) + rect(66, 52, 196, 196, 'none', 10, 'stroke="#8a5a33" stroke-width="10" fill="none"');
  s += sun(120, 104, 20) + cloud(196, 96, 0.55) + ellipse(110, 238, 90, 34, '#69db7c') + ellipse(230, 244, 80, 30, '#51cf66');
  s += line(164, 52, 164, 248, '#8a5a33', 7) + line(66, 150, 262, 150, '#8a5a33', 7);
  s += path(`M 52 40 L 104 40 L 92 208 Q 66 226 52 208 Z`, curt);
  s += path(`M 276 40 L 224 40 L 236 208 Q 262 226 276 208 Z`, curt);
  s += rect(44, 30, 240, 12, '#8a5a33', 6);
  // Wall clock — difference: the time jumps.
  s += circle(368, 96, 46, '#fff5f5') + circle(368, 96, 46, 'none', 'stroke="#5b4a68" stroke-width="8" fill="none"');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    s += circle(368 + Math.cos(a) * 36, 96 + Math.sin(a) * 36, i % 3 === 0 ? 4 : 2.2, '#5b4a68');
  }
  if (c('clock')) {
    s += line(368, 96, 368, 66, '#212529', 6) + line(368, 96, 392, 112, '#212529', 5);
  } else {
    s += line(368, 96, 344, 76, '#212529', 6) + line(368, 96, 396, 96, '#212529', 5);
  }
  s += circle(368, 96, 5, '#e03131');
  // Shelf with jars and a plant.
  s += rect(452, 128, 156, 12, '#8a5a33', 5);
  s += rect(466, 84, 34, 44, '#ffd43b', 6) + rect(466, 76, 34, 12, '#e8590c', 4);
  s += rect(512, 92, 30, 36, '#ff8787', 6) + rect(512, 84, 30, 12, '#c92a2a', 4);
  s += path('M 562 128 L 570 98 L 598 98 L 606 128 Z', '#e07a5f') +
    ellipse(584, 84, 10, 20, '#37b96e') + ellipse(566, 90, 9, 16, '#2d9d5f') + ellipse(602, 90, 9, 16, '#51cf66');
  // Fridge with magnets — difference: the star magnet vanishes.
  s += rect(516, 196, 104, 212, '#dbe4ea', 14) + line(516, 262, 620, 262, '#aebac4', 5) +
    rect(528, 222, 8, 30, '#8a97a3', 4) + rect(528, 278, 8, 40, '#8a97a3', 4);
  s += circle(566, 222, 9, '#ff6b6b') + circle(596, 240, 9, '#2ec4b6') + circle(560, 300, 9, '#ffd93c');
  if (!c('magnet')) s += star(594, 318, 15, '#9775fa');
  s += rect(548, 336, 52, 38, '#fff5f5', 3) + line(556, 348, 592, 348, '#adb5bd', 4) + line(556, 360, 584, 360, '#adb5bd', 4);
  // Counter, stove and kettle — difference: kettle colour.
  s += rect(40, 308, 452, 22, '#8a5a33', 6) + rect(52, 330, 428, 78, '#f4e3cf');
  [76, 196, 316].forEach((x) => {
    s += rect(x, 342, 104, 56, '#e8d5bd', 8) + circle(x + 52, 352, 5, '#8a5a33');
  });
  s += rect(330, 330, 150, 78, '#495057', 8) + rect(352, 346, 106, 46, '#212529', 6) +
    rect(362, 354, 86, 30, '#3d2b1f', 4);
  s += circle(356, 300, 17, '#343a40') + circle(414, 300, 13, '#343a40');
  const kettle = c('kettle') ? '#9775fa' : '#e03131';
  s += path('M 382 308 L 388 268 Q 405 256 422 268 L 428 308 Z', kettle) +
    path('M 388 274 Q 405 252 422 274', 'none', 'stroke="#343a40" stroke-width="6" fill="none"') +
    path('M 428 282 L 448 270 L 450 286 L 430 294 Z', kettle) + circle(405, 262, 6, '#343a40');
  s += path('M 452 252 q 8 -12 0 -22 q -8 -10 0 -20', 'none', 'stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.85"');
  // Fruit bowl — difference: a banana goes missing.
  s += path('M 96 306 Q 160 344 224 306 L 214 292 L 106 292 Z', '#4dabf7');
  s += circle(128, 284, 17, '#ff922b') + circle(162, 276, 18, '#e03131') + circle(194, 284, 16, '#ffd43b');
  s += ellipse(162, 256, 6, 10, '#37b96e');
  if (!c('banana')) {
    s += path('M 116 272 Q 150 238 196 252 Q 158 262 128 284 Q 118 280 116 272 Z', '#ffe066');
  }
  // Hanging pans and a checked towel.
  s += line(300, 180, 452, 180, '#8a5a33', 6);
  s += line(330, 180, 330, 206, '#868e96', 5) + circle(330, 232, 27, '#868e96') + circle(330, 232, 19, '#adb5bd');
  s += line(402, 180, 402, 200, '#868e96', 5) + rect(378, 200, 48, 40, '#e8590c', 8);
  s += rect(238, 330, 44, 62, '#fff5f5', 4);
  for (let i = 0; i < 3; i++) s += line(238, 346 + i * 16, 282, 346 + i * 16, '#ff8787', 5);
  // Sleeping cat on the rug — difference: its coat colour.
  const cat = c('cat') ? '#868e96' : '#ffa94d';
  s += ellipse(300, 442, 58, 24, cat) + circle(352, 430, 24, cat) +
    path('M 336 414 L 332 394 L 350 406 Z', cat) + path('M 362 412 L 368 392 L 376 410 Z', cat) +
    path('M 246 446 Q 214 440 212 420', 'none', `stroke="${cat}" stroke-width="11" fill="none" stroke-linecap="round"`) +
    path('M 338 430 q 6 5 12 0 M 358 430 q 6 5 12 0', 'none', 'stroke="#5b4a68" stroke-width="3.4" fill="none" stroke-linecap="round"') +
    ellipse(352, 440, 5, 3.6, '#ff8fab');
  s += text(430, 408, 'z', 22, '#9775fa') + text(448, 388, 'z', 30, '#9775fa');
  // Pendant lamp.
  s += line(150, 0, 150, 26, '#5b4a68', 4) + path('M 112 62 L 150 24 L 188 62 Z', '#2ec4b6') +
    circle(150, 68, 10, '#ffe873');
  return svgDoc(s, 'Cosy kitchen scene');
}

/* ---------------- 3. Seaside Day (6 differences) ---------------- */
function drawBeach(v) {
  const ids = ['sail', 'crab', 'umbrella', 'coconuts', 'starfish', 'bucket'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('beach-sky', '#66c7f4', '#e3f6ff');
  s += rect(0, 0, W, H, 'url(#beach-sky)');
  s += sun(566, 74, 36);
  s += cloud(140, 66, 0.95) + cloud(360, 48, 0.7);
  s += bird(240, 108, 0.7, '#ffffff', '#e7f5ff') + bird(300, 84, 0.55, '#ffffff', '#e7f5ff', -1) +
    bird(452, 130, 0.6, '#ffe3e3', '#fff5f5');
  // Lighthouse on the headland.
  s += path('M 0 300 L 96 252 L 150 300 L 150 340 L 0 340 Z', '#8a97a3');
  s += path('M 52 252 L 60 150 L 92 150 L 100 252 Z', '#fff5f5');
  s += path('M 56 214 L 96 214 L 98 238 L 54 238 Z', '#e03131') +
    path('M 59 172 L 93 172 L 95 196 L 57 196 Z', '#e03131');
  s += rect(56, 126, 40, 26, '#343a40', 4) + circle(76, 139, 9, '#ffe873') +
    path('M 50 126 L 76 104 L 102 126 Z', '#e03131') + rect(68, 224, 16, 28, '#5b4a68', 6);
  // Sea with wave caps.
  s += rect(0, 252, W, 118, '#1c9bb8') + rect(0, 252, W, 16, '#3fc1d8');
  s += scatter(23, 26, 10, 282, 620, 74, 3, 6, '#a5e8f5', 0.75);
  s += path('M 170 300 q 22 -12 44 0 M 420 330 q 22 -12 44 0 M 250 348 q 22 -12 44 0', 'none',
    'stroke="#e3fafc" stroke-width="5" fill="none" stroke-linecap="round"');
  // Sailboat — difference: sail colour.
  const sail = c('sail') ? '#ffd43b' : '#ff6b9d';
  s += line(322, 196, 322, 292, '#7a4a21', 6);
  s += path(`M 330 204 L 330 282 L 388 282 Z`, sail);
  s += path('M 314 216 L 314 282 L 268 282 Z', '#ffffff');
  s += path('M 322 196 L 352 206 L 322 216 Z', '#e03131');
  s += path('M 252 292 L 404 292 L 378 322 L 278 322 Z', '#e8590c') +
    rect(252, 292, 152, 9, '#c24e02');
  s += circle(306, 276, 10, '#ffd9b3') + path('M 294 292 Q 306 282 318 292 Z', '#2ec4b6');
  // Sand.
  s += path('M 0 370 Q 320 342 640 370 L 640 480 L 0 480 Z', '#ffe3a3');
  s += scatter(31, 34, 8, 392, 624, 78, 2, 4.5, '#f2c879', 0.9);
  s += path('M 0 372 Q 320 344 640 372 L 640 388 Q 320 360 0 388 Z', '#ffffff', 'opacity="0.75"');
  // Palm — difference: a coconut drops off.
  s += path('M 92 452 Q 104 372 138 316', 'none', 'stroke="#a9713c" stroke-width="17" fill="none" stroke-linecap="round"');
  const fronds = [[138, 316, 52, 262], [138, 316, 96, 246], [138, 316, 168, 244], [138, 316, 214, 272], [138, 316, 196, 316]];
  fronds.forEach(([x1, y1, x2, y2]) => {
    s += path(`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${Math.min(y1, y2) - 34} ${x2} ${y2 + 26}`, 'none',
      'stroke="#2d9d5f" stroke-width="13" fill="none" stroke-linecap="round"');
  });
  s += circle(126, 326, 13, '#8a5a33') + circle(152, 330, 13, '#7a4a21');
  if (!c('coconuts')) s += circle(139, 344, 12, '#96653a');
  // Beach umbrella and towel — difference: umbrella colour.
  const umb = c('umbrella') ? '#9775fa' : '#ff5252';
  s += line(452, 452, 428, 348, '#8a5a33', 6);
  s += path(`M 340 362 Q 428 288 516 362 Q 472 340 428 362 Q 384 340 340 362 Z`, umb);
  s += path('M 384 340 Q 428 306 472 340 Q 450 330 428 344 Q 406 330 384 340 Z', '#ffffff', 'opacity="0.6"');
  s += path('M 380 452 L 500 452 L 522 478 L 362 478 Z', '#4dabf7') +
    path('M 402 452 L 412 478 M 448 452 L 456 478', 'none', 'stroke="#dbeafe" stroke-width="9"');
  s += circle(468, 438, 17, '#ffd43b') + path('M 451 438 A 17 17 0 0 1 485 438 Z', '#ff6b6b');
  // Bucket and spade — difference: bucket colour.
  const bucket = c('bucket') ? '#2ec4b6' : '#ff922b';
  s += path(`M 268 430 L 316 430 L 308 472 L 276 472 Z`, bucket) +
    path('M 272 430 Q 292 406 312 430', 'none', 'stroke="#868e96" stroke-width="5" fill="none"') +
    ellipse(292, 430, 24, 7, '#ffe3a3');
  s += line(330, 472, 348, 438, '#e03131', 7) + path('M 340 424 L 362 432 L 350 450 L 336 440 Z', '#e03131');
  // Crab — difference: it scuttles away.
  if (!c('crab')) {
    s += ellipse(178, 438, 30, 20, '#ff6b6b') + circle(164, 420, 6, '#212529') + circle(192, 420, 6, '#212529') +
      line(166, 428, 164, 420, '#e03131', 4) + line(190, 428, 192, 420, '#e03131', 4) +
      circle(138, 424, 14, '#ff8787') + circle(218, 424, 14, '#ff8787') +
      path('M 132 414 L 122 402 M 224 414 L 234 402', 'none', 'stroke="#e03131" stroke-width="7" fill="none" stroke-linecap="round"');
    [-1, 1].forEach((dir) => {
      for (let i = 0; i < 3; i++) {
        s += line(178 + dir * 26, 446 + i * 4, 178 + dir * (48 + i * 4), 458 + i * 5, '#e03131', 5);
      }
    });
    s += path('M 166 442 Q 178 450 190 442', 'none', 'stroke="#7a1f1f" stroke-width="3.5" fill="none" stroke-linecap="round"');
  }
  // Starfish — difference: an extra one appears.
  s += star(566, 452, 21, '#ffa94d') + scatter(41, 7, 552, 438, 28, 26, 2, 3, '#e8590c');
  if (c('starfish')) s += star(96, 470, 16, '#ff8fab') + scatter(43, 5, 86, 460, 20, 18, 1.6, 2.6, '#d6336c');
  s += ellipse(596, 408, 20, 13, '#ffd6e0') + path('M 580 408 q 16 -14 32 0', 'none', 'stroke="#ff8fab" stroke-width="4" fill="none"');
  s += butterfly(548, 300, 0.8, '#ffd43b', '#fff3bf');
  return svgDoc(s, 'Seaside scene');
}

/* ---------------- 4. Deep Space (7 differences) ---------------- */
function drawSpace(v) {
  const ids = ['ring', 'flag', 'bigstar', 'window', 'antenna', 'crater', 'comet'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('space-sky', '#12082e', '#2b1055');
  s += rect(0, 0, W, H, 'url(#space-sky)');
  s += scatter(53, 130, 4, 4, 632, 430, 0.8, 2.4, '#ffffff', 0.9);
  s += scatter(59, 40, 4, 4, 632, 400, 1, 2, '#a5d8ff', 0.8);
  s += star(96, 70, 10, '#ffe873') + star(540, 52, 8, '#ffe873') + star(430, 150, 7, '#ffffff');
  // A big sparkle star — difference: it winks out.
  if (!c('bigstar')) s += star(196, 120, 17, '#fff3bf') + circle(196, 120, 4, '#ffffff');
  // Ringed planet — difference: ring colour.
  const ring = c('ring') ? '#63e6be' : '#ffa8c5';
  s += circle(120, 300, 74, '#9775fa') + circle(96, 272, 20, '#b197fc') + circle(150, 330, 26, '#845ef7') +
    circle(132, 286, 12, '#b197fc', 'opacity="0.8"');
  s += ellipse(120, 312, 128, 30, 'none', `stroke="${ring}" stroke-width="15" fill="none" transform="rotate(-14 120 312)"`);
  s += ellipse(120, 312, 128, 30, 'none', 'stroke="#ffffff" stroke-width="4" fill="none" opacity="0.5" transform="rotate(-14 120 312)"');
  // Moon with craters — difference: one crater fills in.
  s += circle(528, 330, 88, '#e9ecef') + circle(496, 292, 20, '#ced4da') + circle(566, 372, 26, '#ced4da') +
    circle(540, 316, 13, '#dee2e6');
  if (!c('crater')) s += circle(492, 368, 15, '#ced4da');
  s += path('M 440 480 Q 528 404 640 448 L 640 480 Z', '#c8cfd6');
  // Comet — difference: its tail changes colour.
  const tail = c('comet') ? '#ff8787' : '#63e6be';
  s += path(`M 318 66 L 420 18 L 336 92 Z`, tail, 'opacity="0.55"') +
    path(`M 324 80 L 398 44 L 338 100 Z`, tail, 'opacity="0.8"') +
    circle(322, 84, 17, '#e6fcf5') + circle(316, 78, 7, '#ffffff');
  // Rocket — difference: window colour.
  const win = c('window') ? '#ffd43b' : '#74c0fc';
  s += `<g transform="translate(356 268) rotate(24)">` +
    path('M 0 -118 C 34 -78 42 -30 42 34 L -42 34 C -42 -30 -34 -78 0 -118 Z', '#f1f3f5') +
    path('M 0 -118 C 18 -96 28 -72 34 -44 L -34 -44 C -28 -72 -18 -96 0 -118 Z', '#e03131') +
    circle(0, -8, 21, win) + circle(0, -8, 21, 'none', 'stroke="#868e96" stroke-width="6" fill="none"') +
    circle(-7, -15, 6, '#ffffff', 'opacity="0.8"') +
    path('M -42 6 L -78 66 L -42 56 Z', '#e03131') + path('M 42 6 L 78 66 L 42 56 Z', '#e03131') +
    rect(-42, 34, 84, 16, '#868e96', 6) +
    path('M -22 52 Q 0 118 22 52 Q 0 68 -22 52 Z', '#ff922b') +
    path('M -11 52 Q 0 92 11 52 Q 0 62 -11 52 Z', '#ffd43b') +
    `</g>`;
  // Astronaut with a flag — difference: flag colour.
  const flag = c('flag') ? '#2ec4b6' : '#ff6b6b';
  s += line(512, 420, 512, 330, '#ced4da', 6) +
    path(`M 512 330 L 566 342 L 512 358 Z`, flag) + star(530, 344, 8, '#ffffff');
  s += `<g transform="translate(462 392)">` +
    rect(-24, -34, 48, 62, '#f1f3f5', 16) + circle(0, -52, 27, '#f1f3f5') +
    ellipse(0, -50, 19, 16, '#364fc7') + ellipse(-6, -56, 7, 5, '#a5d8ff') +
    rect(-14, -22, 28, 24, '#dee2e6', 6) + circle(-7, -14, 4.5, '#e03131') + circle(7, -14, 4.5, '#2ec4b6') +
    path('M -24 -24 Q -48 -34 -52 -58', 'none', 'stroke="#f1f3f5" stroke-width="15" fill="none" stroke-linecap="round"') +
    path('M 24 -20 Q 44 -8 50 8', 'none', 'stroke="#f1f3f5" stroke-width="15" fill="none" stroke-linecap="round"') +
    rect(-22, 26, 17, 34, '#e9ecef', 8) + rect(6, 26, 17, 34, '#e9ecef', 8) +
    `</g>`;
  // Friendly alien in a saucer — difference: antenna bobble colour.
  const bobble = c('antenna') ? '#ffd43b' : '#ff6b9d';
  s += ellipse(150, 128, 66, 20, '#adb5bd') + ellipse(150, 120, 66, 18, '#ced4da') +
    path('M 108 116 A 44 36 0 0 1 192 116 Z', '#a5d8ff', 'opacity="0.85"') +
    ellipse(150, 96, 19, 23, '#69db7c') + ellipse(141, 94, 5.5, 8, '#1b4332') + ellipse(159, 94, 5.5, 8, '#1b4332') +
    path('M 140 110 Q 150 117 160 110', 'none', 'stroke="#1b4332" stroke-width="3.4" fill="none" stroke-linecap="round"') +
    line(150, 74, 150, 56, '#69db7c', 4) + circle(150, 50, 8, bobble);
  [104, 132, 160, 188].forEach((x, i) => {
    s += circle(x, 128, 6, ['#ffd43b', '#ff6b6b', '#2ec4b6', '#ffd43b'][i]);
  });
  // Satellite.
  s += `<g transform="translate(566 168) rotate(-18)">` +
    rect(-16, -22, 32, 44, '#ced4da', 7) + circle(0, 0, 9, '#74c0fc') +
    rect(-86, -15, 58, 30, '#364fc7', 5) + rect(28, -15, 58, 30, '#364fc7', 5) +
    line(-67, -15, -67, 15, '#748ffc', 4) + line(-48, -15, -48, 15, '#748ffc', 4) +
    line(47, -15, 47, 15, '#748ffc', 4) + line(66, -15, 66, 15, '#748ffc', 4) +
    line(0, 22, 0, 40, '#adb5bd', 5) + circle(0, 46, 6, '#ff6b6b') +
    `</g>`;
  // Small planets and a crescent.
  s += circle(262, 392, 30, '#ff922b') + path('M 234 382 Q 262 394 290 380', 'none', 'stroke="#e8590c" stroke-width="7" fill="none"') +
    circle(250, 406, 8, '#e8590c', 'opacity="0.7"');
  s += path('M 610 70 A 30 30 0 1 0 610 128 A 38 38 0 1 1 610 70 Z', '#ffe873');
  s += balloon(70, 440, 0.42, '#2ec4b6', '#ffd93c');
  return svgDoc(s, 'Deep space scene');
}

/* ---------------- 5. Night Market (7 differences) ---------------- */
function drawMarket(v) {
  const ids = ['lantern', 'sign', 'awning', 'bulb', 'skewer', 'banner', 'cat'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('market-sky', '#1b1035', '#3d1d5e');
  s += rect(0, 0, W, H, 'url(#market-sky)');
  s += scatter(67, 70, 4, 4, 632, 220, 0.8, 2.2, '#ffffff', 0.85);
  s += path('M 576 36 A 34 34 0 1 0 576 104 A 42 42 0 1 1 576 36 Z', '#ffe873');
  s += star(90, 54, 9, '#ffe873') + star(300, 40, 7, '#ffffff');
  // Rooftop silhouettes.
  s += path('M 0 210 L 70 160 L 150 210 L 230 152 L 320 210 L 410 158 L 500 210 L 570 166 L 640 210 L 640 480 L 0 480 Z', '#241243');
  s += scatter(71, 16, 20, 196, 600, 60, 4, 7, '#ffd43b', 0.9);
  // String lights — difference: one bulb changes colour.
  const wire = (y, sag) => `M -10 ${y} Q 320 ${y + sag} 650 ${y}`;
  s += path(wire(96, 74), 'none', 'stroke="#0f0a24" stroke-width="4" fill="none"');
  s += path(wire(150, 64), 'none', 'stroke="#0f0a24" stroke-width="4" fill="none"');
  const bulbCols = ['#ffd43b', '#ff6b9d', '#2ec4b6', '#ff922b', '#74c0fc'];
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = 24 + t * 592;
    const y = 96 + Math.sin(t * Math.PI) * 37 + 12;
    let col = bulbCols[i % 5];
    if (i === 5 && c('bulb')) col = '#ff5252';
    s += line(x, y - 12, x, y, '#0f0a24', 3) + circle(x, y + 7, 9, col) +
      circle(x, y + 7, 15, col, 'opacity="0.25"');
  }
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const x = 56 + t * 528;
    const y = 150 + Math.sin(t * Math.PI) * 32 + 12;
    s += line(x, y - 12, x, y, '#0f0a24', 3) + circle(x, y + 7, 8, bulbCols[(i + 2) % 5]) +
      circle(x, y + 7, 14, bulbCols[(i + 2) % 5], 'opacity="0.22"');
  }
  // Paper lanterns — difference: the middle lantern changes colour.
  const lantern = (x, y, col) =>
    line(x, y - 44, x, y - 26, '#0f0a24', 3) +
    ellipse(x, y, 27, 31, col) +
    path(`M ${x - 27} ${y} Q ${x} ${y + 12} ${x + 27} ${y}`, 'none', 'stroke="#00000033" stroke-width="3" fill="none"') +
    path(`M ${x - 20} ${y - 20} Q ${x} ${y - 8} ${x + 20} ${y - 20}`, 'none', 'stroke="#00000033" stroke-width="3" fill="none"') +
    rect(x - 9, y - 36, 18, 9, '#ffd43b', 3) + rect(x - 9, y + 28, 18, 9, '#ffd43b', 3) +
    line(x, y + 37, x, y + 56, '#ffd43b', 4) +
    circle(x, y, 40, col, 'opacity="0.18"');
  s += lantern(96, 238, '#ff6b6b');
  s += lantern(320, 224, c('lantern') ? '#2ec4b6' : '#ffd43b');
  s += lantern(544, 238, '#9775fa');
  // Left stall: skewers — difference: one skewer is eaten.
  s += rect(36, 330, 196, 118, '#5b3a24') + rect(28, 318, 212, 20, '#7a4a21', 6);
  const awn = c('awning') ? '#2ec4b6' : '#ff6b6b';
  s += path(`M 22 322 L 52 262 L 216 262 L 246 322 Q 218 306 190 322 Q 162 306 134 322 Q 106 306 78 322 Q 50 306 22 322 Z`, awn);
  s += path('M 78 268 L 96 268 L 88 318 Q 74 310 62 318 Z', '#ffffff', 'opacity="0.55"') +
    path('M 140 268 L 158 268 L 150 318 Q 136 310 124 318 Z', '#ffffff', 'opacity="0.55"');
  s += rect(56, 356, 156, 52, '#343a40', 8) + scatter(73, 14, 64, 392, 140, 8, 3, 5, '#ff922b', 0.95);
  const skewer = (x) => line(x, 392, x - 6, 338, '#e8d5bd', 4) +
    circle(x - 2, 378, 10, '#e8590c') + circle(x - 4, 360, 10, '#ffa94d') + circle(x - 6, 343, 9, '#69db7c');
  s += skewer(92) + skewer(128);
  if (!c('skewer')) s += skewer(164);
  s += skewer(196);
  // Right stall: jars of sweets and a sign — difference: sign word.
  s += rect(408, 330, 196, 118, '#4a2c4f') + rect(400, 318, 212, 20, '#63386b', 6);
  s += path('M 394 322 L 424 262 L 588 262 L 618 322 Q 590 306 562 322 Q 534 306 506 322 Q 478 306 450 322 Q 422 306 394 322 Z', '#4dabf7');
  s += path('M 450 268 L 468 268 L 460 318 Q 446 310 434 318 Z', '#ffffff', 'opacity="0.55"') +
    path('M 512 268 L 530 268 L 522 318 Q 508 310 496 318 Z', '#ffffff', 'opacity="0.55"');
  const jar = (x, col) => rect(x, 356, 44, 56, '#e7f5ff', 9) +
    scatter(x, 9, x + 6, 376, 32, 30, 4, 7, col) + rect(x - 2, 346, 48, 13, '#e03131', 5);
  s += jar(428, '#ff6b9d') + jar(486, '#ffd43b') + jar(544, '#63e6be');
  s += rect(452, 272, 108, 40, '#2b1055', 9) + rect(452, 272, 108, 40, 'none', 9, 'stroke="#ffd43b" stroke-width="3.5" fill="none"');
  s += text(506, 300, c('sign') ? 'YUM!' : 'OPEN', 25, '#ffd43b');
  // Bunting banner — difference: one flag changes colour.
  s += path('M 236 286 Q 320 322 404 286', 'none', 'stroke="#0f0a24" stroke-width="3.5" fill="none"');
  const flagCols = ['#ff6b6b', '#ffd43b', '#2ec4b6', '#ff6b9d', '#74c0fc', '#ffa94d'];
  for (let i = 0; i < 6; i++) {
    const x = 252 + i * 27;
    const y = 296 + Math.sin((i / 5) * Math.PI) * 12;
    let col = flagCols[i];
    if (i === 2 && c('banner')) col = '#9775fa';
    s += path(`M ${x} ${y} L ${x + 22} ${y - 3} L ${x + 11} ${y + 26} Z`, col);
  }
  // Ground, crates, and a cat — difference: the cat slips away.
  s += rect(0, 448, W, 32, '#170b30');
  s += rect(262, 404, 52, 44, '#7a4a21', 5) + line(262, 426, 314, 426, '#5b3a24', 5) +
    circle(276, 398, 12, '#ff922b') + circle(298, 398, 12, '#ffa94d') + circle(287, 386, 12, '#ff922b');
  s += rect(330, 416, 44, 32, '#63386b', 5) + circle(342, 410, 10, '#ff6b9d') + circle(362, 410, 10, '#ffd43b');
  if (!c('cat')) {
    s += ellipse(150, 452, 34, 16, '#343a40') + circle(182, 440, 17, '#343a40') +
      path('M 170 428 L 166 410 L 182 420 Z', '#343a40') + path('M 190 426 L 196 408 L 202 424 Z', '#343a40') +
      circle(177, 438, 3, '#ffd43b') + circle(190, 438, 3, '#ffd43b') +
      path('M 118 456 Q 92 450 90 430', 'none', 'stroke="#343a40" stroke-width="9" fill="none" stroke-linecap="round"');
  }
  s += butterfly(320, 372, 0.75, '#ffd43b', '#fff3bf');
  return svgDoc(s, 'Night market scene');
}

/* ---------------- 6. Firefly Forest (7 differences, tricky) ---------------- */
function drawForest(v) {
  const ids = ['owl', 'mushroom', 'berries', 'antler', 'frog', 'web', 'firefly'];
  const c = (id) => changed(v, id, ids);
  let s = vgrad('forest-sky', '#0d2b3e', '#175263');
  s += rect(0, 0, W, H, 'url(#forest-sky)');
  s += scatter(83, 60, 4, 4, 632, 200, 0.8, 2, '#ffffff', 0.8);
  s += circle(556, 72, 38, '#f8f0d8') + circle(542, 60, 8, '#e8dfc4') + circle(568, 86, 6, '#e8dfc4');
  s += ellipse(140, 300, 320, 130, '#14532d') + ellipse(540, 310, 300, 120, '#166534');
  // Back row of pines.
  s += pine(52, 330, 1.5) + pine(150, 322, 1.2) + pine(452, 326, 1.35) + pine(596, 334, 1.55) + pine(340, 318, 1.05);
  s += rect(0, 356, W, 124, '#1b6a43');
  s += path('M 268 480 C 300 428 316 398 310 360 L 366 360 C 366 404 392 442 434 480 Z', '#d9c39a');
  s += scatter(89, 36, 8, 372, 624, 100, 2, 4, '#14532d', 0.8);
  // Great oak with an owl — difference: the owl's eyes close.
  s += path('M 96 420 Q 104 320 92 250 L 128 250 Q 122 330 132 420 Z', '#6e4525');
  s += path('M 108 286 Q 64 258 44 214 M 116 272 Q 160 240 196 244', 'none',
    'stroke="#6e4525" stroke-width="15" fill="none" stroke-linecap="round"');
  s += circle(112, 196, 84, '#1d7a4c') + circle(46, 232, 52, '#25855c') + circle(182, 226, 56, '#25855c') +
    circle(84, 148, 50, '#2f9e6e') + circle(158, 156, 46, '#2f9e6e');
  s += scatter(97, 22, 40, 130, 160, 130, 3, 6, '#40c057', 0.8);
  // Owl on the branch.
  s += ellipse(196, 216, 24, 30, '#a9713c') + ellipse(196, 226, 15, 20, '#e8d5bd') +
    path('M 176 194 L 172 176 L 190 188 Z', '#8a5a33') + path('M 216 194 L 220 176 L 202 188 Z', '#8a5a33') +
    circle(186, 206, 10, '#fff5f5') + circle(206, 206, 10, '#fff5f5');
  if (c('owl')) {
    s += path('M 178 206 q 8 6 16 0 M 198 206 q 8 6 16 0', 'none',
      'stroke="#5b3a24" stroke-width="3.6" fill="none" stroke-linecap="round"');
  } else {
    s += circle(186, 206, 4.6, '#212529') + circle(206, 206, 4.6, '#212529');
  }
  s += path('M 191 216 L 201 216 L 196 224 Z', '#ffb703') +
    line(186, 246, 186, 254, '#ffb703', 4) + line(206, 246, 206, 254, '#ffb703', 4);
  // Spider web between branches — difference: the spider is gone.
  s += `<g stroke="#e7f5ff" stroke-width="2.2" opacity="0.85">` +
    line(268, 150, 330, 210, '#e7f5ff', 2.2) + line(330, 150, 268, 210, '#e7f5ff', 2.2) +
    line(299, 142, 299, 218, '#e7f5ff', 2.2) + line(262, 180, 336, 180, '#e7f5ff', 2.2) +
    `<circle cx="299" cy="180" r="16" fill="none"/><circle cx="299" cy="180" r="29" fill="none"/></g>`;
  if (!c('web')) {
    s += circle(299, 180, 9, '#343a40') + circle(299, 168, 6, '#495057') +
      path('M 292 176 L 278 164 M 292 184 L 278 194 M 306 176 L 320 164 M 306 184 L 320 194', 'none',
        'stroke="#343a40" stroke-width="3.4" fill="none" stroke-linecap="round"');
  }
  // Deer — difference: an antler point is missing.
  s += ellipse(474, 368, 58, 36, '#b08968') + ellipse(486, 378, 38, 24, '#c9a37e') +
    path('M 518 348 Q 540 316 552 292 L 578 302 Q 562 340 540 368 Z', '#b08968') +
    ellipse(570, 296, 24, 17, '#b08968') + ellipse(588, 304, 11, 8, '#e8d5bd') +
    circle(596, 300, 4.4, '#212529') + circle(566, 290, 4, '#212529') +
    ellipse(548, 282, 13, 7, '#a9713c');
  s += path('M 556 278 Q 548 244 528 228 M 546 252 L 528 244 M 538 238 L 522 236', 'none',
    'stroke="#e8d5bd" stroke-width="6" fill="none" stroke-linecap="round"');
  if (!c('antler')) {
    s += path('M 574 276 Q 576 240 594 222 M 578 248 L 596 238', 'none',
      'stroke="#e8d5bd" stroke-width="6" fill="none" stroke-linecap="round"');
  } else {
    s += path('M 574 276 Q 576 240 594 222', 'none',
      'stroke="#e8d5bd" stroke-width="6" fill="none" stroke-linecap="round"');
  }
  s += rect(438, 396, 13, 58, '#a9713c', 6) + rect(466, 400, 13, 54, '#a9713c', 6) +
    rect(500, 398, 13, 56, '#a9713c', 6) + rect(524, 394, 13, 58, '#a9713c', 6) +
    circle(452, 356, 6, '#e8d5bd') + circle(484, 348, 5, '#e8d5bd') + circle(506, 366, 5.5, '#e8d5bd');
  // Berry bush — difference: the berries are picked.
  s += circle(238, 420, 42, '#1d7a4c') + circle(282, 430, 36, '#25855c') + circle(202, 434, 32, '#2f9e6e');
  if (!c('berries')) {
    s += scatter(101, 14, 206, 392, 104, 62, 4.5, 6.5, '#e03131');
  }
  // Mushrooms — difference: spots on the big cap.
  const mushroom = (x, y, s2, spots) => {
    let out = rect(x - 9 * s2, y - 26 * s2, 18 * s2, 28 * s2, '#f1e3d3', 7 * s2) +
      path(`M ${x - 34 * s2} ${y - 22 * s2} A ${34 * s2} ${30 * s2} 0 0 1 ${x + 34 * s2} ${y - 22 * s2} Z`, '#e03131');
    if (spots) {
      out += circle(x - 16 * s2, y - 38 * s2, 6 * s2, '#fff5f5') + circle(x + 8 * s2, y - 46 * s2, 7 * s2, '#fff5f5') +
        circle(x + 20 * s2, y - 32 * s2, 5 * s2, '#fff5f5');
    }
    return out;
  };
  s += mushroom(88, 466, 1.15, !c('mushroom')) + mushroom(140, 472, 0.8, true) + mushroom(566, 468, 0.95, true);
  // Pond with a frog — difference: the frog hops off.
  s += ellipse(352, 452, 92, 26, '#2b8a9e') + ellipse(352, 447, 76, 20, '#3aa7bd');
  s += ellipse(318, 446, 24, 9, '#37b96e') + flower(318, 446, '#ff8fab', '#ffd93c', 0.7);
  if (!c('frog')) {
    s += ellipse(392, 440, 21, 14, '#51cf66') + circle(380, 428, 8, '#51cf66') + circle(404, 428, 8, '#51cf66') +
      circle(380, 427, 3.4, '#212529') + circle(404, 427, 3.4, '#212529') +
      path('M 380 444 Q 392 451 404 444', 'none', 'stroke="#1b6a43" stroke-width="3.2" fill="none" stroke-linecap="round"') +
      ellipse(392, 447, 12, 7, '#d3f9d8');
  }
  // Fireflies — difference: one extra light joins.
  const flies = [[250, 300], [420, 260], [120, 330], [520, 180], [330, 330], [60, 120], [600, 300]];
  flies.forEach(([x, y]) => {
    s += circle(x, y, 11, '#ffe873', 'opacity="0.28"') + circle(x, y, 4.4, '#fff3bf');
  });
  if (c('firefly')) s += circle(462, 120, 11, '#ffe873', 'opacity="0.28"') + circle(462, 120, 4.4, '#fff3bf');
  s += flower(180, 468, '#b197fc', '#ffe873', 0.9) + flower(616, 440, '#ff8fab', '#fff3bf', 0.85) +
    butterfly(262, 196, 0.8, '#63e6be', '#e6fcf5');
  return svgDoc(s, 'Firefly forest scene');
}

/* ---------------- level catalogue ---------------- */
export const LEVELS = [
  {
    id: 'park', name: 'Sunny Park', tagline: 'A gentle warm-up on the green',
    seconds: 150, draw: drawPark,
    diffs: [
      { id: 'kite', x: 512, y: 90, r: 52, label: 'The kite changed colour' },
      { id: 'duck', x: 182, y: 406, r: 48, label: 'The duck swam away' },
      { id: 'apple', x: 150, y: 272, r: 40, label: 'An apple vanished' },
      { id: 'umbrella', x: 556, y: 318, r: 56, label: 'The cart umbrella changed colour' },
      { id: 'book', x: 409, y: 390, r: 42, label: 'The bench book is gone' },
    ],
  },
  {
    id: 'kitchen', name: 'Cosy Kitchen', tagline: 'Something is cooking — and changing',
    seconds: 160, draw: drawKitchen,
    diffs: [
      { id: 'clock', x: 368, y: 96, r: 52, label: 'The clock jumped in time' },
      { id: 'curtain', x: 78, y: 124, r: 54, label: 'The curtains changed colour' },
      { id: 'kettle', x: 410, y: 282, r: 46, label: 'The kettle changed colour' },
      { id: 'banana', x: 156, y: 258, r: 48, label: 'A banana went missing' },
      { id: 'magnet', x: 594, y: 318, r: 40, label: 'The star magnet vanished' },
      { id: 'cat', x: 320, y: 436, r: 56, label: 'The cat changed its coat' },
    ],
  },
  {
    id: 'beach', name: 'Seaside Day', tagline: 'Salt air, sand, and sneaky swaps',
    seconds: 165, draw: drawBeach,
    diffs: [
      { id: 'sail', x: 358, y: 242, r: 54, label: 'The sail changed colour' },
      { id: 'crab', x: 178, y: 434, r: 56, label: 'The crab scuttled away' },
      { id: 'umbrella', x: 428, y: 330, r: 60, label: 'The beach umbrella changed colour' },
      { id: 'coconuts', x: 139, y: 344, r: 42, label: 'A coconut dropped off' },
      { id: 'starfish', x: 96, y: 470, r: 38, label: 'An extra starfish appeared' },
      { id: 'bucket', x: 292, y: 448, r: 44, label: 'The bucket changed colour' },
    ],
  },
  {
    id: 'space', name: 'Deep Space', tagline: 'Seven changes among the stars',
    seconds: 180, draw: drawSpace,
    diffs: [
      { id: 'ring', x: 120, y: 312, r: 66, label: 'The planet ring changed colour' },
      { id: 'flag', x: 536, y: 344, r: 46, label: 'The flag changed colour' },
      { id: 'bigstar', x: 196, y: 120, r: 42, label: 'A bright star winked out' },
      { id: 'window', x: 356, y: 268, r: 48, label: 'The rocket window changed colour' },
      { id: 'antenna', x: 150, y: 50, r: 40, label: 'The antenna bobble changed colour' },
      { id: 'crater', x: 492, y: 368, r: 44, label: 'A moon crater filled in' },
      { id: 'comet', x: 360, y: 58, r: 56, label: 'The comet tail changed colour' },
    ],
  },
  {
    id: 'market', name: 'Night Market', tagline: 'Lantern light hides the changes',
    seconds: 185, draw: drawMarket,
    diffs: [
      { id: 'lantern', x: 320, y: 224, r: 54, label: 'The middle lantern changed colour' },
      { id: 'sign', x: 506, y: 292, r: 52, label: 'The stall sign changed its word' },
      { id: 'awning', x: 134, y: 292, r: 62, label: 'The stall awning changed colour' },
      { id: 'bulb', x: 320, y: 145, r: 40, label: 'One string-light bulb changed colour' },
      { id: 'skewer', x: 160, y: 364, r: 44, label: 'A skewer was eaten' },
      { id: 'banner', x: 317, y: 318, r: 40, label: 'A bunting flag changed colour' },
      { id: 'cat', x: 152, y: 442, r: 52, label: 'The market cat slipped away' },
    ],
  },
  {
    id: 'forest', name: 'Firefly Forest', tagline: 'The trickiest hunt, by moonlight',
    seconds: 200, draw: drawForest,
    diffs: [
      { id: 'owl', x: 196, y: 206, r: 42, label: 'The owl closed its eyes' },
      { id: 'mushroom', x: 88, y: 428, r: 48, label: 'The toadstool lost its spots' },
      { id: 'berries', x: 244, y: 420, r: 58, label: 'The berries were picked' },
      { id: 'antler', x: 584, y: 242, r: 48, label: 'An antler point is missing' },
      { id: 'frog', x: 392, y: 438, r: 44, label: 'The frog hopped off' },
      { id: 'web', x: 299, y: 178, r: 46, label: 'The spider left its web' },
      { id: 'firefly', x: 462, y: 120, r: 40, label: 'An extra firefly joined' },
    ],
  },
];

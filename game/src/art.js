// Shared drawing helpers for the six hand-built SVG scenes.
// Every scene is drawn from these primitives at a 640x480 viewBox,
// so both twin panels render the same code with small changes.

export const W = 640;
export const H = 480;

// Round coordinates so the generated markup stays tidy.
const n = (v) => Math.round(v * 10) / 10;

export function circle(cx, cy, r, fill, extra = '') {
  return `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
}

export function ellipse(cx, cy, rx, ry, fill, extra = '') {
  return `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="${fill}" ${extra}/>`;
}

export function rect(x, y, w, h, fill, rx = 0, extra = '') {
  return `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(rx)}" fill="${fill}" ${extra}/>`;
}

export function line(x1, y1, x2, y2, stroke, width = 3, extra = '') {
  return `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
}

export function path(d, fill, extra = '') {
  return `<path d="${d}" fill="${fill}" ${extra}/>`;
}

export function text(x, y, str, size, fill, extra = '') {
  return `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" font-family="Avenir Next, Segoe UI, sans-serif" font-weight="800" text-anchor="middle" ${extra}>${str}</text>`;
}

// A puffy cartoon cloud made of overlapping circles.
export function cloud(cx, cy, s = 1, fill = '#ffffff', opacity = 0.95) {
  return `<g opacity="${opacity}" fill="${fill}">` +
    ellipse(cx, cy, 46 * s, 20 * s, fill) +
    circle(cx - 30 * s, cy + 4 * s, 20 * s, fill) +
    circle(cx + 4 * s, cy - 14 * s, 26 * s, fill) +
    circle(cx + 34 * s, cy + 3 * s, 19 * s, fill) +
    `</g>`;
}

// Sun with triangular rays.
export function sun(cx, cy, r = 34, fill = '#ffd93c', ray = '#ffb703') {
  let rays = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const x1 = cx + Math.cos(a) * (r + 6);
    const y1 = cy + Math.sin(a) * (r + 6);
    const x2 = cx + Math.cos(a) * (r + 22);
    const y2 = cy + Math.sin(a) * (r + 22);
    rays += line(x1, y1, x2, y2, ray, 6);
  }
  return rays + circle(cx, cy, r, fill) + circle(cx, cy, r * 0.78, '#ffe873');
}

// Leafy round tree: trunk plus layered canopy blobs.
export function tree(cx, groundY, s = 1, greens = ['#2d9d5f', '#37b96e', '#4cc97e']) {
  const trunkH = 74 * s;
  return rect(cx - 7 * s, groundY - trunkH, 14 * s, trunkH, '#8a5a33', 6 * s) +
    circle(cx, groundY - trunkH - 34 * s, 46 * s, greens[0]) +
    circle(cx - 36 * s, groundY - trunkH - 12 * s, 32 * s, greens[1]) +
    circle(cx + 36 * s, groundY - trunkH - 12 * s, 32 * s, greens[1]) +
    circle(cx - 14 * s, groundY - trunkH - 52 * s, 28 * s, greens[2]) +
    circle(cx + 18 * s, groundY - trunkH - 48 * s, 24 * s, greens[2]);
}

// Pine tree: stacked triangles.
export function pine(cx, groundY, s = 1, greens = ['#1d6a4a', '#25855c', '#2f9e6e']) {
  let out = rect(cx - 6 * s, groundY - 26 * s, 12 * s, 26 * s, '#6e4525', 4 * s);
  const tiers = [[64, 0], [50, 44], [36, 84]];
  tiers.forEach(([half, lift], i) => {
    const baseY = groundY - 18 * s - lift * s;
    out += path(`M ${cx - half * s} ${baseY} L ${cx} ${baseY - 62 * s} L ${cx + half * s} ${baseY} Z`, greens[i]);
  });
  return out;
}

// Five-petal flower on a stem.
export function flower(cx, groundY, petal = '#ff6b9d', centre = '#ffd93c', s = 1) {
  let petals = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    petals += circle(cx + Math.cos(a) * 9 * s, groundY - 30 * s + Math.sin(a) * 9 * s, 8 * s, petal);
  }
  return line(cx, groundY, cx, groundY - 24 * s, '#2d9d5f', 3.5 * s) +
    ellipse(cx + 8 * s, groundY - 12 * s, 8 * s, 4 * s, '#37b96e') +
    petals + circle(cx, groundY - 30 * s, 6.5 * s, centre);
}

// Simple smiling bird: body, wing, beak, tail.
export function bird(cx, cy, s = 1, body = '#4dabf7', belly = '#dbeafe', flip = 1) {
  return `<g transform="translate(${cx} ${cy}) scale(${flip * s} ${s})">` +
    path('M -16 2 L -34 -8 L -30 8 Z', body) +
    ellipse(0, 0, 20, 15, body) +
    ellipse(4, 5, 12, 9, belly) +
    circle(15, -9, 10, body) +
    path('M 24 -10 L 36 -6 L 24 -2 Z', '#ffb703') +
    circle(17, -11, 2.6, '#1b1b2f') +
    ellipse(-3, -2, 11, 6, body, 'opacity="0.75"') +
    `</g>`;
}

// Butterfly with two wing pairs and antennae.
export function butterfly(cx, cy, s = 1, wing = '#b197fc', spot = '#e5dbff') {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">` +
    ellipse(-13, -8, 14, 10, wing) + ellipse(13, -8, 14, 10, wing) +
    ellipse(-10, 9, 10, 8, wing, 'opacity="0.8"') + ellipse(10, 9, 10, 8, wing, 'opacity="0.8"') +
    circle(-14, -9, 4, spot) + circle(14, -9, 4, spot) +
    ellipse(0, 0, 4, 15, '#343a40') + circle(0, -16, 5, '#343a40') +
    path('M -2 -20 Q -12 -30 -16 -28', 'none', 'stroke="#343a40" stroke-width="2.4" fill="none"') +
    path('M 2 -20 Q 12 -30 16 -28', 'none', 'stroke="#343a40" stroke-width="2.4" fill="none"') +
    `</g>`;
}

// Striped hot-air balloon.
export function balloon(cx, cy, s = 1, a = '#ff6b6b', b = '#ffd93c') {
  return `<g transform="translate(${cx} ${cy}) scale(${s})">` +
    path('M 0 -52 C 34 -52 46 -26 46 -4 C 46 24 22 40 12 52 L -12 52 C -22 40 -46 24 -46 -4 C -46 -26 -34 -52 0 -52 Z', a) +
    path('M 0 -52 C 14 -52 20 -26 20 -4 C 20 24 10 40 6 52 L -6 52 C -10 40 -20 24 -20 -4 C -20 -26 -14 -52 0 -52 Z', b) +
    line(-12, 52, -10, 70, '#7a4a21', 3) + line(12, 52, 10, 70, '#7a4a21', 3) +
    rect(-14, 70, 28, 20, '#a9713c', 4) +
    `</g>`;
}

// Five-point star.
export function star(cx, cy, r, fill = '#ffd93c', extra = '') {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    d += `${i === 0 ? 'M' : 'L'} ${n(cx + Math.cos(a) * rad)} ${n(cy + Math.sin(a) * rad)} `;
  }
  return path(d + 'Z', fill, extra);
}

// Deterministic pseudo-random generator so starfields and sprinkles
// land in exactly the same place in both panels.
export function seeded(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

// Scatter small dots (stars, sprinkles, pebbles) inside a box.
export function scatter(seed, count, x, y, w, h, rMin, rMax, fill, opacity = 1) {
  const rnd = seeded(seed);
  let out = '';
  for (let i = 0; i < count; i++) {
    out += circle(x + rnd() * w, y + rnd() * h, rMin + rnd() * (rMax - rMin), fill, `opacity="${opacity}"`);
  }
  return out;
}

// Wrap scene markup in a full SVG document fragment.
export function svgDoc(inner, label) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid meet">${inner}</svg>`;
}

// A two-stop vertical gradient definition with a unique id per scene.
export function vgrad(id, top, bottom) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/>` +
    `</linearGradient></defs>`;
}

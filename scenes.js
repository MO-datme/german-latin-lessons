/* Pictures. scene(['place', ['thing', x, ...], ...]) returns an SVG string.
 * People:  ['anna', x, size, mood]        mood: laugh, odd, shock (default: smile)
 * Objects: ['ring', x, y, size]
 * Painted art: site/art/list.js says which pictures exist (see docs/ART.md). A scene switches from the
 * drawings below to the paintings only when every picture it needs is there, so styles never mix.
 */
{
const PEOPLE = {
  anna: { f: 1, h: '#7a3b1d', s: '#f0b48c', c: '#ffc531', d: '#e0a416' },
  max: { h: '#23201f', s: '#c98a5e', c: '#e8503a', d: '#c03a27' },
  w1: { f: 1, h: '#23201f', s: '#8f5a3c', c: '#7ec8c0', d: '#5fa9a1' },
  w2: { f: 1, h: '#e6c068', s: '#f5c9a8', c: '#f08fa8', d: '#d6708b' },
  m1: { h: '#a9693a', s: '#f0b48c', c: '#7ec8c0', d: '#5fa9a1' },
  m2: { h: '#d9d5cc', s: '#f5c9a8', c: '#ffc531', d: '#e0a416' },
  iulia: { f: 1, h: '#33211b', s: '#d99c70', c: '#f6ead2', d: '#dcc9a3', r: '#2f7f86' },
  marcus: { h: '#5b3420', s: '#e3aa80', c: '#f6ead2', d: '#dcc9a3', r: '#e0a02a' },
  pater: { h: '#8d8478', s: '#cf9468', c: '#fff8e8', d: '#ddd0b4', r: '#8c1f2f', b: 1 },
  g1: { f: 1, h: '#7a3b1d', s: '#f0b48c', c: '#efc25a', d: '#d3a437', r: '#fff' },
  g2: { f: 1, h: '#1d1a1a', s: '#a56a47', c: '#8fc1b5', d: '#6fa498', r: '#fff' },
  b1: { h: '#1d1a1a', s: '#a56a47', c: '#efc25a', d: '#d3a437', r: '#fff' },
  b2: { h: '#a9693a', s: '#f0b48c', c: '#8fc1b5', d: '#6fa498', r: '#fff' },
  weber: { f: 1, h: '#b9b3a8', s: '#efc0a0', c: '#2f5d50', d: '#234a3f', g: 1 },
  papa: { h: '#6d6a68', s: '#bd7f55', c: '#3f6ea8', d: '#315a8c', g: 1 },
  mater: { f: 1, h: '#3a2219', s: '#d99c70', c: '#8c1f2f', d: '#6f1523', r: '#e9b44a' },
  nuntius: { h: '#4a2b1c', s: '#b97f55', c: '#6b7f4a', d: '#56683a', r: '#4a3a24', b: 1 },
  miles: { h: '#4a2b1c', s: '#d99c70', c: '#b5382a', d: '#8f2419', k: 1 },
  shadow: { h: '#2a1613', s: '#2a1613', c: '#2a1613', d: '#2a1613', r: '#2a1613', dark: 1 }
};
const face = (p, m) => {
  if (p.dark) return '<circle cx="-13" cy="-62" r="5" fill="#fff"/><circle cx="15" cy="-62" r="5" fill="#fff"/>';
  const brow = (l, r) => `<path d="${l}${r}" stroke="${p.h}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const eyes = r => `<circle cx="-15" cy="-62" r="${r}" fill="#2a1a16"/><circle cx="15" cy="-62" r="${r}" fill="#2a1a16"/>`;
  const line = d => `<path d="${d}" stroke="#6e1f1c" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  if (m === 'laugh') return `<path d="M-24-62Q-16-71-8-62M8-62Q16-71 24-62" stroke="#2a1a16" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-17-46H17Q14-23 0-23T-17-46Z" fill="#6e1f1c"/><path d="M-13-46H13L11-40H-11Z" fill="#fff"/>`;
  if (m === 'shock') return `<circle cx="-15" cy="-62" r="8" fill="#fff"/><circle cx="15" cy="-62" r="8" fill="#fff"/>${eyes(4)}<ellipse cy="-34" rx="7" ry="9" fill="#6e1f1c"/>${brow('M-23-82Q-16-88-9-82', 'M9-82Q16-88 23-82')}`;
  if (m === 'sleep') return line('M-8-36Q0-32 8-36') + '<path d="M-23-62Q-15-55-7-62M7-62Q15-55 23-62" stroke="#2a1a16" stroke-width="4" fill="none" stroke-linecap="round"/>';
  if (m === 'cry') return eyes(4.5) + line('M-12-34Q0-44 12-34') + brow('M-24-76Q-16-84-9-82', 'M9-82Q16-84 24-76') + '<path d="M-19-52q-7 11 0 14 7-3 0-14ZM19-52q-7 11 0 14 7-3 0-14Z" fill="#6cc3ee"/>';
  if (m === 'odd') return eyes(4.5) + line('M-9-36Q0-42 10-34') + brow('M-23-76Q-16-80-9-76', 'M8-78L24-82');
  return eyes(4.5) + line('M-12-40Q0-28 12-40') + brow('M-23-76Q-16-80-9-76', 'M9-76Q16-80 23-76');
};
const person = (p, x, z, m, y = 206) => `<g transform="translate(${x} ${y}) scale(${z})">
${p.f ? `<path d="M-43-72C-52-150 52-150 43-72C46-38 50-18 40-8L-40-8C-50-18-46-38-43-72Z" fill="${p.h}"/>` : ''}
<path d="M-66 92C-66 22-44 4 0 4S66 22 66 92Z" fill="${p.c}"/><path d="M22 7C52 14 66 32 66 92H34C38 50 34 24 22 7Z" fill="${p.d}"/>
${p.r ? `<path d="M-46 22L-28 9L52 92H18Z" fill="${p.r}"/>` : '<path d="M-20 5L0 26L20 5Z" fill="#fff"/>'}
<path d="M-13-26H13V6Q0 20-13 6Z" fill="${p.s}"/><path d="M-13-20Q4-10 13-20V-8Q0-4-13-10Z" fill="#0002"/>
<ellipse cx="-37" cy="-62" rx="7" ry="10" fill="${p.s}"/><ellipse cx="37" cy="-62" rx="7" ry="10" fill="${p.s}"/>
<path d="M-36-76C-36-116 36-116 36-76V-54C36-28 18-15 0-15S-36-28-36-54Z" fill="${p.s}"/>
${p.b ? `<path d="M-36-56C-36-24-18-6 0-6S36-24 36-56C28-46 18-48 0-48S-28-46-36-56Z" fill="${p.h}"/>` : ''}
${p.f ? `<path d="M-40-66C-46-134 46-134 40-66C34-84 20-94 2-96C-10-84-28-78-40-66Z" fill="${p.h}"/>` : `<path d="M-39-72C-46-128-14-130 0-126C32-132 46-112 39-72C35-82 33-90 28-94C10-86-14-88-28-94C-33-90-36-82-39-72Z" fill="${p.h}"/>`}
${face(p, m)}${p.g ? '<path d="M-28-72h24v19h-24ZM4-72h24v19H4ZM-4-64H4" fill="#ffffff33" stroke="#2a1a16" stroke-width="3"/>' : ''}
${p.k ? '<path d="M-44-70C-48-134 48-134 44-70L34-84Q0-96-34-84Z" fill="#c9ced8"/><path d="M14-117C36-108 47-92 44-70L34-84Q28-88 20-90Z" fill="#9aa1b0"/><path d="M-43-72h9v40l-8-8ZM43-72h-9v40l8-8Z" fill="#9aa1b0"/><path d="M-26-116Q0-164 30-112Q0-128-26-116Z" fill="#c0233a"/>' : ''}</g>`;

/* ---------- Places. Each one is wider and taller than the 400x280 view. ---------- */
const sky = (c, y = 0) => `<rect x="-900" y="-900" width="2200" height="${1200 + y}" fill="${c}"/>`;
const floor = (y, c) => `<rect x="-900" y="${y}" width="2200" height="400" fill="${c}"/>`;
const each = (a, b, step, f) => { let s = ''; for (let i = a; i <= b; i += step) s += f(i); return s; };
const house = (x, w, h, c, r) => `<path d="M${x} 270V${270 - h}L${x + w / 2} ${225 - h}L${x + w} ${270 - h}V270Z" fill="${c}"/><path d="M${x - 8} ${274 - h}L${x + w / 2} ${221 - h}L${x + w + 8} ${274 - h}" stroke="${r}" stroke-width="10" fill="none"/>` +
  [0, 1].map(i => [0, 1].map(j => `<rect x="${x + w * .18 + i * w * .38}" y="${290 - h + j * 52}" width="${w * .24}" height="32" fill="#2b4b86"/><rect x="${x + w * .18 + i * w * .38}" y="${290 - h + j * 52}" width="${w * .24}" height="10" fill="#ffffff55"/>`).join('')).join('');
const arch = (x, y, w, h, c) => `<path d="M${x} ${y}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z" fill="${c}"/>`;
const gate = (stone, shade, hole, light) => `
<path d="M20 262V22H130V52H270V42H380V262Z" fill="${stone}"/><path d="M104 22h26v240h-26ZM354 42h26v220h-26Z" fill="${shade}"/>
${[92, 156].map(y => `<path d="M14 ${y}h372v8H14Z" fill="${light}"/><path d="M14 ${y + 8}h372v4H14Z" fill="${shade}"/>`).join('')}
<path d="M14 18h122v8H14ZM264 38h122v8H264ZM130 50h140v6H130Z" fill="${light}"/>
${[34, 62, 90, 142, 174, 206, 238, 282, 310, 338].map(x => arch(x, 88, 18, 28, hole) + arch(x, 150, 18, 36, hole)).join('')}
${arch(142, 262, 46, 80, hole)}${arch(212, 262, 46, 80, hole)}`;
const TRAIN = '<path d="M-150 0V-84Q-150-104-128-104H128Q176-100 182-44V0Z" fill="#c0233a"/><path d="M-150-26H182V-14H-150Z" fill="#fff"/>' + [-138, -96, -54, -12, 30, 72].map(x => `<rect x="${x}" y="-84" width="32" height="34" rx="5" fill="#ffe9a8"/>`).join('') + '<path d="M118-86H138Q164-84 170-52H118Z" fill="#9fd4f2"/><path d="M-150-4H182V6H-150Z" fill="#23263a"/>' + [-120, -70, 60, 130].map(x => `<circle cx="${x}" cy="6" r="10" fill="#23263a"/>`).join('');
const PLACES = {
  street: () => sky('#8cc4f2') + '<circle cx="330" cy="46" r="24" fill="#fff3b8"/>' + each(-10, 12, 1, i => house(-5 + i * 125, 112, [128, 150, 118][(i + 12) % 3], ['#f7dfb2', '#f2a68b', '#fff4dc'][(i + 12) % 3], ['#9c3f2c', '#5b3a2e', '#9c3f2c'][(i + 12) % 3])) + floor(256, '#4a5a78'),
  gate: () => sky('#a9d3f0') + '<path d="M-900 262V200Q-300 150 200 205T1300 190V262Z" fill="#7fae7a"/>' + gate('#5d5650', '#46403c', '#241f1d', '#78706a') + floor(260, '#c9bda6'),
  night: () => sky('#16224d') + each(-6, 10, 1, i => `<circle cx="${i * 97 + 20}" cy="${(i * i * 37) % 130 - 40}" r="1.8" fill="#dfe6ff"/><circle cx="${i * 97 + 66}" cy="${(i * i * 53) % 150 - 170}" r="1.4" fill="#dfe6ff"/>`) + gate('#8d86a0', '#6d6684', '#131a3a', '#a9a2b9') + floor(260, '#3a3f63'),
  atrium: () => sky('#7d1d13') + '<rect x="-900" width="2200" height="300" fill="#b5382a"/><rect x="-900" width="2200" height="26" fill="#e9b44a"/><rect x="-900" y="26" width="2200" height="8" fill="#2c1d1b"/>' + each(-4, 5, 1, i => `<rect x="${80 + i * 200}" y="58" width="150" height="150" fill="none" stroke="#e9b44a" stroke-width="5"/><rect x="${90 + i * 200}" y="68" width="130" height="130" fill="#8f2419"/>`) + each(-4, 5, 1, i => `<rect x="${51 + i * 200}" y="34" width="30" height="236" fill="#f3e6cb"/><rect x="${69 + i * 200}" y="34" width="12" height="236" fill="#d8c39a"/><rect x="${43 + i * 200}" y="34" width="46" height="13" fill="#fff6e2"/>`) + floor(238, '#2c1d1b'),
  study: () => sky('#3b1220') + '<rect x="-900" y="60" width="2200" height="8" fill="#c98f35"/><rect x="-900" y="68" width="2200" height="200" fill="#5a1b2b"/><circle cx="340" cy="120" r="120" fill="#ffb84722"/><circle cx="340" cy="120" r="64" fill="#ffb84733"/><path d="M340 128V250" stroke="#8a6a2f" stroke-width="7"/><path d="M314 122h52l-10 16h-32Z" fill="#c98f35"/><path d="M340 88c14 18 9 32 0 33s-14-15 0-33Z" fill="#ffd35c"/>' + floor(248, '#24101a'),
  cellar: () => sky('#4d4a55') + each(-14, 6, 1, r => each(-9, 12, 1, c => `<rect x="${c * 92 + (r & 1) * 46}" y="${r * 40 + 6}" width="86" height="34" rx="5" fill="${(r * 7 + c * 3 + 200) % 5 ? '#5e5a68' : '#6a6675'}"/>`)) + floor(246, '#2f2c36'),
  dark: () => sky('#15131c') + each(0, 5, 1, r => each(-3, 8, 1, c => `<rect x="${c * 92 + (r & 1) * 46}" y="${r * 40 + 6}" width="86" height="34" rx="5" fill="#1c1925"/>`)) + floor(246, '#0e0c13'),
  museum: () => sky('#e9e4da') + '<rect x="-900" y="30" width="2200" height="5" fill="#cfc7b8"/>' + each(-4, 6, 1, i => `<rect x="${i * 210 + 20}" y="66" width="74" height="96" fill="#b98d4f"/><rect x="${i * 210 + 27}" y="73" width="60" height="82" fill="${['#7f9db5', '#a8785c', '#8a9a72'][(i + 6) % 3]}"/><path d="M${i * 210 + 27} 155v-30l22-20 18 16 20-24v58Z" fill="#00000026"/>`) + '<rect x="-900" y="214" width="2200" height="12" fill="#d5cdbe"/>' + floor(226, '#a98a63'),
  office: () => sky('#dfe8ee') + each(-3, 4, 1, i => `<rect x="${i * 260 + 30}" y="40" width="120" height="110" fill="#fff"/><rect x="${i * 260 + 36}" y="46" width="108" height="98" fill="#9fd0ea"/><path d="M${i * 260 + 36} 144v-26q26-34 54-14 26-24 54 6v34Z" fill="#d9a06b"/><path d="M${i * 260 + 90} 46v98" stroke="#fff" stroke-width="6"/>`) + each(-3, 4, 1, i => `<rect x="${i * 260 + 182}" y="60" width="74" height="9" fill="#8a5a33"/>${[0, 1, 2, 3, 4].map(j => `<rect x="${i * 260 + 186 + j * 13}" y="${22 + j % 3 * 4}" width="11" height="${38 - j % 3 * 4}" fill="${['#b5382a', '#2f5d50', '#e0a02a', '#3f4f7a', '#7a3b1d'][j]}"/>`).join('')}`) + floor(240, '#7a5234'),
  station: () => sky('#1b2140') + '<path d="M-900 40H1300V52H-900Z" fill="#39406a"/>' + each(-4, 6, 1, i => `<rect x="${i * 180 + 14}" y="52" width="12" height="190" fill="#39406a"/><path d="M${i * 180 + 90} 52v16" stroke="#59618f" stroke-width="4"/><path d="M${i * 180 + 72} 68h36l8 10h-52Z" fill="#59618f"/><path d="M${i * 180 + 66} 78h48l44 164h-136Z" fill="#ffe08a14"/>`) + '<rect x="172" y="90" width="56" height="30" rx="4" fill="#1f56b8"/><text x="200" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#fff">11</text>' + floor(242, '#59607c') + '<rect x="-900" y="242" width="2200" height="6" fill="#f2f0e4"/>',
  sea: () => sky('#f5c98c') + '<circle cx="300" cy="96" r="34" fill="#fff0c4"/>' + '<path d="M-900 130H1300V600H-900Z" fill="#2f8f9e"/>' + each(0, 5, 1, r => `<path d="M-900 ${142 + r * r * 5 + r * 10}${'q30-9 60 0t60 0'.repeat(19)}" stroke="#7cc9cf" stroke-width="${2 + r * .6}" fill="none" opacity="${.5 + r * .08}"/>`) + '<path d="M-900 262Q-300 236 200 256T1300 250V700H-900Z" fill="#e9cf9c"/>',
  road: () => sky('#9fd4ef') + '<circle cx="70" cy="56" r="22" fill="#fff3b8"/><path d="M-900 170L-300 90 -120 150 40 60 170 140 290 70 460 160 800 80 1300 170V300H-900Z" fill="#8fa3b8"/><path d="M40 60l-34 26 22 4 16-6 18 8 14-6ZM290 70l-30 24 22-2 14 6 26-4Z" fill="#fff"/><path d="M-900 176Q-300 130 200 168T1300 160V700H-900Z" fill="#8fb36a"/><path d="M196 166h12L330 300H60Z" fill="#d9cdb4"/><path d="M196 166h6L160 300H60Z" fill="#c4b696"/>' + [[180, 190], [214, 208], [168, 224], [226, 244], [150, 258]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${6 + i * 3}" ry="${2 + i}" fill="#a99a7a"/>`).join('') + [[20, 200, 1], [360, 196, .9], [-50, 230, 1.5], [430, 236, 1.6]].map(([x, y, z]) => `<g transform="translate(${x} ${y}) scale(${z})"><path d="M0 0Q-14-40 0-66Q14-40 0 0Z" fill="#41663a"/><path d="M0 0Q14-40 0-66Z" fill="#33522e"/></g>`).join(''),
  veil2: () => '<rect x="-900" y="-900" width="1100" height="1300" fill="#1b2140"/><rect x="200" y="-900" width="1100" height="1300" fill="#9fd4ef"/><path d="M200 140L290 70 460 160 800 80 1300 170V300H200Z" fill="#8fa3b8"/><path d="M200 168Q700 190 1300 160V400H200Z" fill="#8fb36a"/>' + `<g transform="translate(20 240) scale(1.1)">${TRAIN}</g>` + '<path d="M-900 240H200V400H-900Z" fill="#59607c"/><path d="M196-900h8V400h-8Z" fill="#ffe08a"/>',
  veil: () => '<rect x="-900" y="-900" width="1100" height="1300" fill="#8cc4f2"/><rect x="200" y="-900" width="1100" height="1300" fill="#b5382a"/>' + gate('#5d5650', '#46403c', '#241f1d', '#78706a') + '<path d="M200-900H1300V400H200Z" fill="#b5382a55"/>' + floor(260, '#3a2f35') + '<path d="M196-900h8V400h-8Z" fill="#ffe08a"/>'
};

/* ---------- Objects ---------- */
const at = (x, y, z, s) => `<g transform="translate(${x} ${y}) scale(${z})">${s}</g>`;
const chestBody = '<path d="M-62-46H62V0H-62Z" fill="#8a5328"/><path d="M34-46H62V0H34Z" fill="#6f411e"/><path d="M-62-46h12V0h-12ZM50-46h12V0H50Z" fill="#d1a14a"/>';
const dog = '<path d="M26-8C52-20 58-44 50-56" stroke="#8a5a33" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-20 0V-44C-20-70 26-62 32-28L36 0Z" fill="#a86f40"/><path d="M8 0c0-22 30-22 30 0Z" fill="#8a5a33"/><path d="M-22 0h16v-30h-16Z" fill="#a86f40"/><path d="M-2 0H12V-22H-2Z" fill="#8a5a33"/><path d="M-50-66C-50-96-6-98-2-70C0-48-14-40-26-42L-46-44C-58-46-58-60-50-66Z" fill="#b97d4b"/><path d="M-10-88C10-90 10-62 0-52C-10-58-14-74-10-88Z" fill="#8a5a33"/><circle cx="-30" cy="-72" r="3.6" fill="#21140d"/><ellipse cx="-53" cy="-60" rx="6" ry="5" fill="#21140d"/><path d="M-50-50Q-40-44-32-50" stroke="#21140d" stroke-width="2.5" fill="none"/>';
const ring = '<ellipse rx="22" ry="20" cy="12" fill="none" stroke="#b9801c" stroke-width="9"/><ellipse rx="22" ry="20" cy="11" fill="none" stroke="#ffd35c" stroke-width="6"/><path d="M-12-14L0-26L12-14L6-4H-6Z" fill="#c0233a"/><path d="M-12-14L0-26V-14Z" fill="#f0677a"/><path d="M-9-3H9V4H-9Z" fill="#e0a92e"/>';
const paper = '<path d="M-40-46H40V46H-40Z" fill="#f4e3b9"/><path d="M40 46L24 46L40 28Z" fill="#cdb581"/><path d="M-40-2H40" stroke="#dcc791" stroke-width="2"/>';
const small = (who, x, y, z) => person(PEOPLE[who], x, z, '', y);
const frame = in_ => '<path d="M-66-118H66V0H-66Z" fill="#c98f35"/><path d="M-66-118H66L58-110H-58Z" fill="#e9b44a"/><rect x="-56" y="-108" width="112" height="98" fill="#8f2419"/><path d="M-56-32H56V-10H-56Z" fill="#5a1712"/><svg x="-56" y="-108" width="112" height="98" viewBox="-56 -108 112 98" style="overflow:hidden">' + in_ + '</svg><path d="M-56-108l20 26-8 14 16 22M40-108l-10 22 12 12" stroke="#00000040" stroke-width="1.5" fill="none"/><path d="M-66-10H66V0H-66Z" fill="#a8742a"/><path d="M-66-118h10V0h-10ZM56-118H66V0H56Z" fill="#b9801c"/>';
const phone = (p, m) => `<rect x="-30" y="-56" width="60" height="112" rx="10" fill="#1b1d22"/><rect x="-25" y="-48" width="50" height="94" rx="4" fill="#cfe6f5"/>${person(p, 0, .36, m, 14)}<rect x="-30" y="46" width="60" height="10" rx="5" fill="#1b1d22"/>`;
const horse = '<path d="M-48-30V8h12v-34M30-30V8H42V-34" fill="#5f3a20"/><path d="M-36-30V10h12v-34M18-30V10H30V-34Z" fill="#8a5a33"/><path d="M-52-62Q-10-78 34-66L44-28Q0-14-46-26Q-58-44-52-62Z" fill="#8a5a33"/><path d="M-50-60Q-70-52-64-14" stroke="#33211b" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M16-60L44-112L64-104L48-46Z" fill="#8a5a33"/><path d="M40-114L48-128L56-114L86-92Q90-80 78-78L52-88Z" fill="#8a5a33"/><path d="M44-120Q22-104 14-64L26-62Q34-92 52-110Z" fill="#33211b"/><circle cx="60" cy="-102" r="3" fill="#1b1110"/><path d="M-14-72Q4-76 20-70L16-46H-10Z" fill="#b5382a"/>';
const THINGS = {
  frame: frame(small('mater', 0, -40, .52)),
  frameKid: frame(small('mater', -18, -40, .52) + small('iulia', 30, -32, .34)),
  cloth: '<path d="M-70-122Q0-134 70-122L78 0H-78Z" fill="#7d8a99"/><path d="M-40-126L-52 0H-34L-24-128ZM10-129L14 0H34L30-127ZM56-124L62 0H78L70-122Z" fill="#6a7786"/>',
  gem: '<path d="M-30-10L0-42L30-10L0 34Z" fill="#c0233a"/><path d="M-30-10L0-42V34Z" fill="#e2475d"/><path d="M-30-10H30L12-22H-12Z" fill="#f79aa8"/>',
phone: phone({ f: 1, h: '#6a3a24', s: '#f0b48c', c: '#7a5fb0', d: '#624b92' }, 'laugh'), phonePapa: phone(PEOPLE.papa, ''),
  train: TRAIN, horse,
  ship: '<path d="M-48 6H48L34 30H-34Z" fill="#8a5a33"/><path d="M-3-48H3V8H-3Z" fill="#5f3a20"/><path d="M-32-40H32Q24-18 34 0H-34Q-24-18-32-40Z" fill="#f6ead2"/><path d="M0-40H32Q24-18 34 0H0Z" fill="#dcc9a3"/>',
  bars: arch(-58, 0, 46, 80, '#0c1130') + arch(12, 0, 46, 80, '#0c1130') + [-58, 12].map(x => [8, 20, 32].map(d => `<path d="M${x + d} 0V-72" stroke="#6b5a45" stroke-width="5"/>`).join('') + `<path d="M${x + 1}-22H${x + 45}M${x + 1}-48H${x + 45}" stroke="#6b5a45" stroke-width="5"/>`).join(''),
  light: arch(-58, 0, 46, 80, '#ffe9a8') + arch(12, 0, 46, 80, '#ffe9a8') + '<path d="M-58 0H-12L10 40H-110ZM12 0H58L110 40H-10Z" fill="#ffe9a855"/>',
  dogRun: `<g transform="rotate(-8)">${'<path d="M36-34C60-40 70-56 66-66" stroke="#8a5a33" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-24-30L-52-6l10 7 32-22ZM20-24L46-2l-10 8-30-22Z" fill="#8a5a33"/><path d="M-30-26L-66-20l4 11 40-4ZM26-28L62-16l-5 11-38-10Z" fill="#a86f40"/><ellipse cy="-36" rx="44" ry="20" fill="#a86f40"/><path d="M-68-70C-66-98-26-98-24-72C-22-52-36-44-46-46L-64-48C-76-50-76-64-68-70Z" fill="#b97d4b"/><path d="M-30-88C-8-86-2-74-6-62C-18-62-30-74-30-88Z" fill="#8a5a33"/><circle cx="-48" cy="-76" r="3.6" fill="#21140d"/><ellipse cx="-71" cy="-64" rx="6" ry="5" fill="#21140d"/><path d="M-66-54Q-56-44-48-52L-54-46Z" fill="#c0233a"/>'}</g>`,
  ring, dog,
  dogRing: dog + at(-46, -40, .55, ring),
  glow: '<radialGradient id="glow"><stop stop-color="#ffd970" stop-opacity=".6"/><stop offset=".55" stop-color="#ffd35c" stop-opacity=".22"/><stop offset="1" stop-color="#ffd35c" stop-opacity="0"/></radialGradient><circle r="125" fill="url(#glow)"/>',
  letter: paper + [-30, -18, -6, 10, 22].map((y, i) => `<path d="M-28 ${y}H${[26, 18, 28, 22, 8][i]}" stroke="#7a5f35" stroke-width="3.5" stroke-linecap="round"/>`).join(''),
  letterName: paper + '<text y="-6" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="21" font-weight="700" fill="#4b2f14" data-say="Iūlia" data-g="la" style="cursor:pointer">IVLIA</text>' + [12, 24].map(y => `<path d="M-28 ${y}H26" stroke="#b59a63" stroke-width="3" stroke-linecap="round"/>`).join(''),
  key: '<circle cx="-26" r="15" fill="none" stroke="#d9a441" stroke-width="8"/><path d="M-11-4H42V4H-11Z" fill="#d9a441"/><path d="M24 4h7v14h-7ZM35 4h7v10h-7Z" fill="#b9801c"/>',
  door: '<path d="M-46 0V-84A46 46 0 0 1 46-84V0Z" fill="#37333d"/><path d="M-38 0V-82A38 38 0 0 1 38-82V0Z" fill="#7d4a26"/><path d="M-13-119V0M13-119V0" stroke="#5f3519" stroke-width="3"/><path d="M-38-88H22M-38-26H22" stroke="#2b2830" stroke-width="7"/><circle cx="25" cy="-54" r="5" fill="#d9a441"/>',
  doorOpen: '<path d="M-46 0V-84A46 46 0 0 1 46-84V0Z" fill="#37333d"/><path d="M-38 0V-82A38 38 0 0 1 38-82V0Z" fill="#0c0a10"/><path d="M-38 0V-82A38 38 0 0 1-10-116L-10 12Z" fill="#7d4a26"/><path d="M-38-88L-10-92M-38-26L-10-22" stroke="#2b2830" stroke-width="6"/>',
  chest: chestBody + '<path d="M-62-46V-60C-62-84 62-84 62-60V-46Z" fill="#a4662f"/><path d="M34-46V-74C54-72 62-68 62-60V-46Z" fill="#8a5328"/><path d="M-62-46V-60Q-60-70-50-73V-46ZM50-46V-73Q60-70 62-60V-46Z" fill="#d1a14a"/><path d="M-64-49H64V-43H-64Z" fill="#d1a14a"/><path d="M-10-54H10V-32H-10Z" fill="#e9c069"/><circle cy="-45" r="3.4" fill="#3b2410"/><path d="M-1.5-44h3v8h-3Z" fill="#3b2410"/>',
  chestOpen: '<path d="M-62-50L-54-102Q0-122 54-102L62-50Z" fill="#6f411e"/><path d="M-52-54L-46-94Q0-110 46-94L52-54Z" fill="#4c2b12"/><ellipse cy="-50" rx="58" ry="12" fill="#2b170a"/>' + at(-20, -60, .42, '<g transform="rotate(-12)">' + paper + '</g>') + at(24, -62, .62, ring) + chestBody + '<path d="M-64-49H64V-43H-64Z" fill="#d1a14a"/>',
  beam: '<linearGradient id="beam"><stop stop-color="#fff0b0" stop-opacity=".75"/><stop offset="1" stop-color="#fff0b0" stop-opacity=".04"/></linearGradient><linearGradient id="torch" x2="0" y2="1"><stop stop-color="#8d93a3"/><stop offset=".45" stop-color="#4a4f5e"/><stop offset="1" stop-color="#23262f"/></linearGradient><path d="M4-8L250-120V80L4 8Z" fill="url(#beam)"/><path d="M4-6L250-62V38L4 6Z" fill="url(#beam)"/><path d="M-34-9H-6L4-14V14L-6 9H-34Z" fill="url(#torch)"/><path d="M4-14V14L8 12V-12Z" fill="#fff3b8"/>',
  eyes: '<ellipse cx="-12" rx="8" ry="10" fill="#ffe08a"/><ellipse cx="12" rx="8" ry="10" fill="#ffe08a"/><circle cx="-11" r="4" fill="#15131c"/><circle cx="13" r="4" fill="#15131c"/>',
  moon: '<circle r="30" fill="#ffffff12"/><circle r="21" fill="#f6f0cf"/><circle cx="-7" cy="-5" r="4" fill="#ded6ab"/><circle cx="6" cy="7" r="5.5" fill="#ded6ab"/>',
  fountain: '<path d="M-7-46h14V-92h-14Z" fill="#b9b2c6"/><path d="M-20-92h40l-8 12h-24Z" fill="#d6d0df"/><path d="M-3-92Q-40-120-48-44M3-92Q40-120 48-44" stroke="#9fd4f2" stroke-width="5" fill="none"/><path d="M-84-46H84L70 0H-70Z" fill="#a49db4"/><path d="M40-46H84L70 0H34Z" fill="#857e97"/><ellipse cy="-46" rx="84" ry="16" fill="#d6d0df"/><ellipse cy="-46" rx="72" ry="11" fill="#4f9fd0"/><path d="M-50-46h40M12-42h36" stroke="#bfe4f7" stroke-width="3" stroke-linecap="round"/>'
};
const tag = (x, t) => `<g transform="translate(${x} 262)" data-say="${t}" style="cursor:pointer"><rect x="-58" y="-20" width="116" height="34" rx="8" fill="#fff"/><text y="5" text-anchor="middle" font-family="Nunito,sans-serif" font-size="22" font-weight="900" fill="#1b1d22">${t}</text></g>`;
const think = (x, y, z, what) => `<circle cx="${x - 86}" cy="${y + 30}" r="7" fill="#fff"/><circle cx="${x - 69}" cy="${y + 16}" r="11" fill="#fff"/><ellipse cx="${x}" cy="${y}" rx="66" ry="60" fill="#fff"/>` +
  (THINGS[what] ? at(x, y + ({ train: 14, horse: 26 }[what] || 0), { train: .32, horse: .6, ship: 1 }[what] || 1.4, THINGS[what]) : person(PEOPLE[what], x, .5, '', y + 16) + (/^[wg]1$/.test(what) ? `<path d="M${x - 38} ${y - 38}l76 76m0-76l-76 76" stroke="#d3281b" stroke-width="10" stroke-linecap="round"/>` : ''));

/* ---------- Painted art ---------- */
const A = () => globalThis.ART || {}, url = k => `art/${k}.webp`;
/* Box each painting fills: x, y, width, height around the object's own origin, and M (centred), S (stretched) or omitted (stands on the bottom edge). */
const BOX = { frame: [-66, -118, 132, 118], frameKid: [-66, -118, 132, 118], cloth: [-78, -129, 156, 129, 'S'], gem: [-30, -42, 60, 76, 'M'], phone: [-30, -56, 60, 112, 'M'], phonePapa: [-30, -56, 60, 112, 'M'], train: [-150, -104, 332, 120], horse: [-65, -128, 152, 138], ship: [-48, -48, 96, 78, 'M'], dogRun: [-89, -100, 156, 116], ring: [-24, -28, 48, 62, 'M'], dog: [-59, -90, 112, 90], dogRing: [-59, -90, 112, 90], letter: [-40, -46, 80, 92, 'M'], letterName: [-40, -46, 80, 92, 'M'], key: [-41, -20, 83, 40, 'M'], door: [-46, -130, 92, 130], doorOpen: [-46, -130, 92, 130], chest: [-64, -80, 128, 80], chestOpen: [-64, -112, 128, 112], moon: [-26, -26, 52, 52, 'M'], fountain: [-84, -108, 168, 108] };
const CODE = ['glow', 'beam', 'eyes', 'tag']; // light effects and name plates stay drawn
const mood = m => m || 'smile', personArt = (k, m) => `people/${k}-${mood(m)}`, thingArt = k => `things/${k}`;
/* The barred and lit gates are whole paintings, because the bars have to line up with the arches. */
const placeArt = (place, items) => 'places/' + (place === 'night' && items.some(x => x[0] === 'bars') ? 'night-shut' : place === 'night' && items.some(x => x[0] === 'light') ? 'night-open' : place);
const needs = (place, items) => [placeArt(place, items), ...items.flatMap(([k, ...a]) => CODE.includes(k) || k === 'bars' || k === 'light' ? [] : k === 'think' ? [PEOPLE[a[3]] ? personArt(a[3]) : thingArt(a[3])] : PEOPLE[k] ? [personArt(k, a[2])] : [thingArt(k)])];
const img = (k, x, y, w, h, fit) => `<image href="${url(k)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${fit}"/>`;
const paintPlace = k => { const i = img(k, -220, -280, 840, 560, 'xMidYMid slice'); return `<g transform="translate(-440 0) scale(-1 1)">${i}</g><g transform="translate(1240 0) scale(-1 1)">${i}</g><g transform="translate(0 -560) scale(1 -1)">${i}</g>${i}`; };
/* People are trimmed busts: scaled by height, centred, cut off at the shoulders by the bottom edge. */
const paintPerson = (k, x, z, m, y = 206) => { const top = k === 'miles' ? 150 : 126; return `<g transform="translate(${x} ${y}) scale(${z})">${img(personArt(k, m), -130, -top, 260, top + 92, 'xMidYMax meet')}</g>`; };
const paintThing = k => { const [x, y, w, h, f] = BOX[k]; return img(thingArt(k), x, y, w, h, f === 'S' ? 'none' : `xMid${f ? 'YMid' : 'YMax'} meet`) + (k === 'letterName' ? '<text y="-4" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-size="19" font-weight="700" fill="#4b2f14" data-say="Iūlia" data-g="la" style="cursor:pointer">IVLIA</text>' : ''); };
const paintThink = (x, y, z, what) => `<clipPath id="b${x}-${y}"><path d="M${x - 66} -200H${x + 66}V${y}A66 60 0 0 1 ${x - 66} ${y}Z"/></clipPath><circle cx="${x - 86}" cy="${y + 30}" r="7" fill="#fff"/><circle cx="${x - 69}" cy="${y + 16}" r="11" fill="#fff"/><ellipse cx="${x}" cy="${y}" rx="66" ry="60" fill="#fff"/>` + (PEOPLE[what] ? `<g clip-path="url(#b${x}-${y})">${paintPerson(what, x, .52, '', y + 16)}</g>` + (/^[wg]1$/.test(what) ? `<path d="M${x - 38} ${y - 38}l76 76m0-76l-76 76" stroke="#d3281b" stroke-width="10" stroke-linecap="round"/>` : '') : at(x, y + ({ train: 14, horse: 26 }[what] || 0), { train: .32, horse: .6, ship: 1 }[what] || 1.4, paintThing(what)));

/* ---------- Words for screen readers ---------- */
const NAMES = { anna: 'Anna', max: 'Max', w1: 'a woman', w2: 'a woman', m1: 'a man', m2: 'an old man', iulia: 'Julia', marcus: 'Marcus', pater: 'Father', g1: 'a girl', g2: 'a girl', b1: 'a boy', b2: 'a boy', weber: 'Ms Weber', papa: 'Max’s father', mater: 'Mother', nuntius: 'the messenger', miles: 'a soldier', shadow: 'a dark figure', frame: 'a painting of a woman', frameKid: 'a painting of a woman and a girl', cloth: 'something under a cloth', gem: 'a red stone', phone: 'a phone showing Anna’s mother', phonePapa: 'a phone showing Max’s father', train: 'a train', horse: 'a horse', ship: 'a ship', bars: 'a shut gate', light: 'an open gate', dogRun: 'a dog running', ring: 'a gold ring', dog: 'a dog', dogRing: 'a dog holding a ring', letter: 'a letter', letterName: 'a letter with a name on it', key: 'a key', door: 'a door', doorOpen: 'an open door', chest: 'a chest', chestOpen: 'an open chest', beam: 'a torch beam', eyes: 'eyes in the dark', moon: 'the moon', fountain: 'a fountain' };
const MOOD = { laugh: ' laughing', shock: ' shocked', odd: ' looking unsure', cry: ' crying', sleep: ' asleep' };
const WHERE = { street: 'a street', gate: 'the Roman gate by day', night: 'the Roman gate at night', atrium: 'a Roman house', study: 'a Roman room by lamplight', cellar: 'a stone cellar', dark: 'a dark cellar', museum: 'a museum', office: 'an office in Rome', station: 'a station at night', sea: 'the sea', road: 'a mountain road', veil: 'the gate, half today and half Roman', veil2: 'a night train on one side, a mountain road on the other' };
const describe = (place, items) => `Picture: ${WHERE[place]}${items.map(([k, ...a]) => k === 'think' ? `, thinking of ${NAMES[a[3]]}` : NAMES[k] ? ', ' + NAMES[k] + (PEOPLE[k] ? MOOD[a[2]] || '' : '') : '').join('')}`;

globalThis.artNeeds = ([place, ...items]) => needs(place, items);
globalThis.scene = ([place, ...items]) => {
  const paint = needs(place, items).every(k => A()[k]);
  /* The painted portrait already shows the ring on her hand, so point at that one instead of adding another. */
  if (paint && items.some(x => x[0] === 'frame')) items = items.filter(x => x[0] !== 'ring').map(x => x[0] === 'glow' ? ['glow', 288, 199, .28] : x);
  return `<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${describe(place, items)}">${paint ? paintPlace(placeArt(place, items)) : PLACES[place]()}${items.map(([k, ...a]) =>
    k === 'tag' ? tag(...a) : k === 'think' ? (paint ? paintThink : think)(...a) : PEOPLE[k] ? (paint ? paintPerson(k, ...a) : person(PEOPLE[k], ...a)) : paint && (k === 'bars' || k === 'light') ? '' : at(a[0], a[1], a[2], paint && !CODE.includes(k) ? paintThing(k) : THINGS[k])).join('')}</svg>`;
};
}

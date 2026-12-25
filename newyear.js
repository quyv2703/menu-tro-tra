document.title = 'Trọ Trà 5°c – Happy New Year 2027';
const brand = document.querySelector('.brand');
brand.insertAdjacentHTML('afterbegin', '<p class="year" aria-label="2027"><span>2</span><span>0</span><span>2</span><span>7</span></p>');
brand.insertAdjacentHTML('beforeend', '<div class="count" id="count"><div><b id="d"></b>ngày</div><div><b id="h"></b>giờ</div><div><b id="m"></b>phút</div><div><b id="s"></b>giây</div></div>');
document.querySelector('.xmas').innerHTML = '<p class="xmas__title">Happy New Year</p><p class="xmas__sub">Năm mới rực rỡ cùng Trọ Trà 5°c</p><p class="xmas__sub">Chạm vào màn hình để bắn pháo hoa</p>';
document.body.insertAdjacentHTML('afterbegin', '<canvas id="fx" aria-hidden="true"></canvas>');

// Đếm ngược tới 00:00 ngày 1/1/2027
const target = new Date(2027, 0, 1).getTime();
function tick() {
  const box = document.getElementById('count');
  const t = Math.floor((target - Date.now()) / 1000);
  if (t <= 0) { box.innerHTML = '<div><b>Chúc mừng năm mới!</b></div>'; return clearInterval(timer); }
  const v = { d: t / 86400, h: t / 3600 % 24, m: t / 60 % 60, s: t % 60 };
  for (const k in v) document.getElementById(k).textContent = String(Math.floor(v[k])).padStart(2, '0');
}
const timer = setInterval(tick, 1000);
tick();

// Pháo hoa
const cv = document.getElementById('fx'), ctx = cv.getContext('2d');
let W, H, rockets = [], sparks = [];
function resize() {
  const r = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight;
  cv.width = W * r; cv.height = H * r;
  ctx.setTransform(r, 0, 0, r, 0, 0);
}
addEventListener('resize', resize);
resize();
const rand = (a, b) => a + Math.random() * (b - a);
function launch(x = rand(W * .1, W * .9), y = rand(H * .1, H * .5)) {
  rockets.push({ x, y: H, ty: y, hue: [0, 15, 35, 48, 55, 330][Math.floor(rand(0, 6))] });
}
function dot(x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
}
function frame() {
  ctx.globalCompositeOperation = 'destination-out'; // tạo vệt đuôi
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'lighter';
  rockets = rockets.filter(r => {
    r.y -= 11; dot(r.x, r.y, `hsl(${r.hue} 100% 50%)`);
    if (r.y > r.ty) return true;
    for (let i = 0; i < 110; i++) {
      const a = rand(0, 6.283), sp = rand(1, 6.5);
      sparks.push({ x: r.x, y: r.ty, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1, hue: r.hue + rand(-8, 8) });
    }
    return false;
  });
  sparks = sparks.filter(p => {
    p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .06; p.life -= .014;
    if (p.life <= 0) return false;
    dot(p.x, p.y, `hsla(${p.hue}, 100%, 48%, ${p.life})`);
    return true;
  });
  requestAnimationFrame(frame);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  frame();
  setInterval(() => { if (!document.hidden) launch(); if (Math.random() < .4) launch(); }, 700);
  addEventListener('click', e => launch(e.clientX, e.clientY));
}

// Trang trí nền: vẽ bằng SVG, không dùng ảnh
const menu = document.querySelector('.menu');
const deco = (cls, html = '', style = '') =>
  menu.insertAdjacentHTML('beforeend', `<div class="deco ${cls}" style="${style}" aria-hidden="true">${html}</div>`);
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 360 / n, i)).join('');
const C = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const P = (d, fill = 'none', stroke = 'none', w = 1, more = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" ${more}/>`;
const at = (x, y, k, body) => `<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
const PAPER = '#f7f5f3', RED = '#c8141b';
// hoa 5 cánh
const blossom = (r, fill) => ring(5, a => P(`M0 0C${-r} ${-r*.5} ${-r*.8} ${-r*1.4} 0 ${-r*1.1}C${r*.8} ${-r*1.4} ${r} ${-r*.5} 0 0Z`, fill, 'none', 0, `transform="rotate(${a})"`)) +
  C(0, 0, r * .25, '#ffd76a') + ring(8, a => C(0, -r * .5, r * .07, '#ffd76a', `transform="rotate(${a})"`));

// 1) Hoa văn cắt giấy giữa đỉnh
deco('top', `<svg viewBox="0 0 320 112">` +
  at(160, -34, 1,
    C(0, 0, 140, 'none', `stroke="${RED}" stroke-width="7" stroke-dasharray="1 11" stroke-linecap="round"`) +
    C(0, 0, 133, RED) + C(0, 0, 124, PAPER) +
    C(0, 0, 116, 'none', `stroke="${RED}" stroke-width="9" stroke-dasharray="10 3 3 3"`) +
    C(0, 0, 106, RED) + C(0, 0, 101, PAPER) +
    ring(18, a => `<g transform="rotate(${a}) translate(0 84)">${blossom(11, RED)}${P('M9 8q10 2 8 -9M-9 8q-10 2 -8 -9', 'none', RED, 2.5)}</g>`) +
    C(0, 0, 66, RED) + C(0, 0, 61, PAPER) + ring(28, a => C(0, 52, 4, RED, `transform="rotate(${a})"`))) + '</svg>');

// 2) Góc trái: mẫu đơn, viền đỏ, lồng đèn tròn
const peony = (r, c1, c2) => [1, .76, .52, .3].map((k, j) =>
  ring(12 - j * 2, a => P(`M0 0Q${-r*k*.5} ${-r*k*.9} 0 ${-r*k}Q${r*k*.5} ${-r*k*.9} 0 0Z`, j % 2 ? c2 : c1, '#fff1dc', .8, `transform="rotate(${a + j * 17})"`))).join('') +
  ring(10, a => C(0, -r * .13, 1.6, '#ffe08a', `transform="rotate(${a})"`));
const lantern = (x, len, r, delay) => `<g class="swing" style="transform-origin:${x}px 20px;animation-delay:${delay}s">` +
  P(`M${x} 20V${len + r * 2 + 40}`, 'none', '#a80f16', 1.2) +
  [.3, .5, .7].map(k => C(x, 20 + (len - 20) * k, 4, RED)).join('') +
  C(x, len, r * 1.6, 'url(#halo)', `class="glow" style="animation-delay:${delay}s"`) +
  C(x, len, r, 'url(#ball)', 'stroke="#f0a640" stroke-width="2"') +
  P(`M${x} ${len - r}Q${x - r * 1.1} ${len} ${x} ${len + r}Q${x + r * 1.1} ${len} ${x} ${len - r}`, 'none', '#ffb45a', .8) +
  `<rect x="${x - 8}" y="${len - r - 4}" width="16" height="6" rx="2" fill="#e3a13a"/><rect x="${x - 8}" y="${len + r - 2}" width="16" height="6" rx="2" fill="#e3a13a"/>` +
  [10, 19, 27, 34].map((d, i) => C(x, len + r + d, 4.5 - i * .7, RED)).join('') + '</g>';
deco('left', `<svg viewBox="0 0 250 290"><defs>
  <radialGradient id="ball" cx=".38" cy=".32"><stop stop-color="#ff6a4d"/><stop offset=".5" stop-color="#d0121b"/><stop offset="1" stop-color="#6e0309"/></radialGradient>
  <radialGradient id="halo"><stop offset=".4" stop-color="#ffb02e"/><stop offset="1" stop-color="#ffb02e" stop-opacity="0"/></radialGradient></defs>` +
  [[14, 22, 44, '#f26a4b', '#fba278'], [82, 8, 34, '#fbb58c', '#fdd2ae'], [62, 46, 25, '#e8452f', '#f47a55'], [132, 24, 27, '#f58a62', '#fcc09a'], [178, 12, 18, '#fbb58c', '#f26a4b']]
    .map(([x, y, r, a, b], i) => at(x, y, 1, `<g class="bloom" style="animation-delay:-${i}s">${peony(r, a, b)}</g>`)).join('') +
  P('M112 58q-30 25 -6 45t-8 36M112 58q28 22 4 48M106 80q-28 -4 -30 20q14 6 18 -8', 'none', '#e0512f', 2) +
  at(112, 66, 1, blossom(11, RED)) + at(128, 100, 1, blossom(8, '#d8341f')) +
  lantern(62, 160, 24, 0) + lantern(104, 208, 20, -1.3) + '</svg>');

// 3) Góc phải: cành và hoa bướm đỏ bay
const wing = 'M0 0C-6 -22 -30 -20 -24 -4C-36 2 -22 20 -6 8C-6 26 14 24 9 6C30 16 34 -6 14 -6C22 -24 2 -28 0 0Z';
const fly = [[228, 52, 1.1, 20], [168, 78, 1.25, -15], [116, 52, .7, 35], [206, 128, .85, -30], [250, 112, .65, 10], [142, 130, .5, 45], [244, 182, .55, -10]];
deco('right', `<svg viewBox="0 0 270 290">` +
  '<g class="breeze">' +
  P('M270 26C230 40 215 70 168 78S90 40 30 30M245 45C250 80 215 100 206 128S160 120 142 130M262 30C270 110 230 140 244 182M180 76Q150 40 116 52', 'none', '#9c1a18', 1.8) +
  P('M215 66q-25 -5 -38 -28M225 104q20 4 27 10M90 43q-10 18 -30 16', 'none', '#b5342a', 1) +
  fly.map(([x, y, k, r], i) => at(x, y, k, `<g transform="rotate(${r})"><g class="flap" style="animation-delay:-${i * .37}s">` +
    P(wing, i % 3 ? '#b30f14' : '#d8231f') + P('M0 0L-17 -8M0 0L-14 9M0 0L5 15M0 0L19 0M0 0L6 -17', 'none', '#ff8a6a', .8) + C(0, 0, 2.5, '#5c060a') + '</g></g>')).join('') +
  [[30, 30], [60, 59], [177, 38], [252, 114]].map(([x, y]) => at(x, y, 1, blossom(6, '#d8231f'))).join('') + '</g>' +
  [[220, 60, 0], [160, 90, 2.4], [250, 130, 4.6]].map(([x, y, d]) => at(x, y, .28, `<g class="fall" style="animation-delay:-${d}s">${P(wing, RED)}</g>`)).join('') + '</svg>');

// 4) Vòng ren đỏ dưới đáy
const lace = ([x, y, r]) => at(x, y, r / 100,
  ring(36, a => C(0, -100, 9, RED, `transform="rotate(${a})"`) + C(0, -101, 3, PAPER, `transform="rotate(${a})"`)) +
  C(0, 0, 99, RED) + C(0, 0, 90, 'none', `stroke="${PAPER}" stroke-width="3" stroke-dasharray="3 6"`) +
  ring(20, a => `<g transform="rotate(${a}) translate(0 -75)">${blossom(9, PAPER)}${C(0, 0, 3, RED)}</g>`) +
  C(0, 0, 60, 'none', `stroke="${PAPER}" stroke-width="4" stroke-dasharray="1 9" stroke-linecap="round"`) + C(0, 0, 50, '#b50f16'));
deco('lace', `<svg width="100%" height="100%" viewBox="0 0 760 130" preserveAspectRatio="xMidYMax slice">` +
  [[150, 160, 68], [290, 172, 66], [430, 170, 70], [560, 158, 72], [10, 130, 122], [750, 122, 128]].map(lace).join('') + '</svg>');

[[2, 34], [88, 30], [3, 55], [90, 66]].forEach(([x, y]) => deco('fu', '福', `left:${x}%;top:${y}%`));
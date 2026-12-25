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
    r.y -= 11; dot(r.x, r.y, `hsl(${r.hue} 100% 75%)`);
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
    dot(p.x, p.y, `hsla(${p.hue}, 100%, 65%, ${p.life})`);
    return true;
  });
  requestAnimationFrame(frame);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  frame();
  setInterval(() => { if (!document.hidden) launch(); if (Math.random() < .4) launch(); }, 700);
  addEventListener('click', e => launch(e.clientX, e.clientY));
}
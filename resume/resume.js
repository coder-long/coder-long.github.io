const sites = {
  auspost: ['澳大利亚邮政', 'auspost.poweredbycovermore.com'],
  webjet: ['Webjet', 'webjetauv2.insurancebycovermore.com'],
  travelex: ['Travelex', 'www.travelexinsurance.com'],
  covermore: ['Cover-More 澳洲', 'www.covermore.com.au'],
  'covermore-nz': ['Cover-More 新西兰', 'www.covermore.co.nz'],
  'covermore-us': ['Cover-More 美国', 'www.covermore.com'],
  airnz: ['Air New Zealand', 'insurance.airnewzealand.com.au'],
  bupa: ['Bupa', 'bupa.insurancebytravelinsurancepartners.com'],
  kogan: ['Kogan Travel', 'kogantravel.insurancebytravelinsurancepartners.com'],
  blue: ['Blue Insurance', 'blueinsurance.insurancebytravelinsurancepartners.com'],
  celebrity: ['Celebrity Cruises', 'celebritycruises.insurancebycovermore.com'],
  medibank: ['Medibank', 'medibank.insurancebycovermore.com'],
  easytravel: ['Easy Travel Insurance', 'easytravelinsurance.insurancebycovermore.com'],
  bearss: ['Bearss Store', 'bearsss.org'],
  cetaphil: ['丝塔芙中国', 'www.cetaphil.com.cn'],
};

const localShots = {
  'report-1': ['经销商报表界面截图 1', 1600, 851],
  'report-2': ['经销商报表界面截图 2', 1600, 849],
  'report-3': ['经销商报表界面截图 3', 1600, 848],
  'bearss-2': ['Bearss Store 页面截图', 1600, 940],
};

const cards = [...document.querySelectorAll('.card')];
const filters = document.querySelector('.filters');
const dialog = document.querySelector('dialog');
const content = dialog.querySelector('.content');
const groups = [...new Set(cards.flatMap((card) => card.dataset.group.split(' ')))];

for (const group of ['全部', ...groups]) {
  const filter = document.createElement('button');
  filter.type = 'button';
  filter.textContent = group;
  filter.setAttribute('aria-pressed', String(group === '全部'));
  filter.onclick = () => {
    for (const other of filters.children) other.setAttribute('aria-pressed', String(other === filter));
    for (const card of cards) {
      card.classList.toggle('filtered', group !== '全部' && !card.dataset.group.split(' ').includes(group));
    }
  };
  filters.append(filter);
}

function openCard(card) {
  const nodes = [...card.querySelector('.body').children]
    .filter((el) => el.matches('h3,p,ul'))
    .map((el) => el.cloneNode(true));
  nodes.find((el) => el.matches('h3')).id = 'title';

  const keys = card.dataset.sites?.split(' ').filter(Boolean) || [];
  const locals = card.dataset.shots?.split(' ').filter(Boolean) || [];
  const preview = card.querySelector('.preview')?.cloneNode(true);

  content.replaceChildren();
  if (!keys.length && !locals.length && preview) content.append(preview);
  content.append(...nodes);

  if (keys.length || locals.length) {
    const note = document.createElement('p');
    note.className = 'shot-note';
    note.textContent = card.dataset.shotNote || '公开站点截图 · 当前官网可能已改版';
    const shots = document.createElement('div');
    shots.className = 'shots';
    for (const key of keys) {
      const [name, host] = sites[key];
      const shot = document.createElement('div');
      shot.className = 'shot';
      const link = document.createElement('a');
      link.href = `https://${host}/`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `${name} ↗`;
      link.title = host;
      const image = new Image(1440, 900);
      image.loading = 'eager';
      image.decoding = 'async';
      image.src = `/cv/${key}.webp`;
      image.alt = `${name}首页截图`;
      shot.append(link, image);
      shots.append(shot);
    }
    for (const key of locals) {
      const [alt, width, height] = localShots[key] || ['界面截图', 1600, 900];
      const shot = document.createElement('div');
      shot.className = 'shot';
      const image = new Image(width, height);
      image.loading = 'eager';
      image.decoding = 'async';
      image.src = `/resume/${key}.webp`;
      image.alt = alt;
      shot.append(image);
      shots.append(shot);
    }
    content.append(note, shots);
  }
  dialog.showModal();
  content.scrollTop = 0;
  cancelAnimationFrame(frame);
}

for (const card of cards) {
  const open = document.createElement('button');
  open.type = 'button';
  open.className = 'open';
  open.textContent = '↗';
  open.setAttribute('aria-haspopup', 'dialog');
  open.setAttribute('aria-label', `查看${card.querySelector('h3').textContent}详情`);
  open.onclick = () => openCard(card);
  card.append(open);
}

dialog.querySelector('.close').onclick = () => dialog.close();
dialog.onkeydown = (event) => {
  if (event.key === 'Escape') {
    event.preventDefault();
    dialog.close();
  }
};
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};
dialog.addEventListener('close', () => start());

// Nav scroll spy
const navLinks = [...document.querySelectorAll('nav a[href^="#"]:not(.btn):not(.brand)')];
const spy = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of navLinks) {
        link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
      }
    }
  },
  { rootMargin: '-45% 0px -50% 0px' },
);
for (const link of navLinks) {
  const section = document.querySelector(link.getAttribute('href'));
  if (section) spy.observe(section);
}

// Subtle reveal on scroll
const revealEls = [...document.querySelectorAll('.card, .stack-card, .row')];
const reveal = new IntersectionObserver(
  (entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  },
  { threshold: 0.08 },
);
for (const el of revealEls) {
  el.classList.add('reveal');
  reveal.observe(el);
}

// Hero canvas: rotating torus knot projected onto the coordinate grid (same motion as /cv/)
const canvas = document.querySelector('#hero-canvas');
const ctx = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, PI } = Math;
let w = 0;
let h = 0;
let frame = 0;
let visible = true;

const palettes = {
  dark: {
    dot: '#142337',
    glow0: '#15576b66',
    glow1: '#080e1600',
    hue: 185,
    hueZ: -11,
    sat: 95,
    light: 68,
    lightZ: 0,
    alpha: 0.48,
    alphaZ: 0.15,
  },
  light: {
    dot: '#d6e3dd',
    glow0: '#0a7a5f26',
    glow1: '#f6f9f700',
    hue: 174,
    hueZ: -14,
    sat: 72,
    light: 36,
    lightZ: 8,
    alpha: 0.42,
    alphaZ: 0.16,
  },
};
const palette = () => palettes[document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'];

const mesh = Array.from({ length: 180 }, (_, i) => {
  const t = (i * PI) / 90;
  return Array.from({ length: 16 }, (_, j) => {
    const a = (j * PI) / 8;
    const r = 2 + 0.78 * cos(3 * t) + 0.42 * cos(a);
    return [r * cos(2 * t), r * sin(2 * t), 1.25 * sin(3 * t) + 0.42 * sin(a)];
  });
});

function draw(ms) {
  const p = palette();
  const s = Math.min(w, h) / 7.4;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = p.dot;
  for (let i = 0; i < w; i += s * 0.38)
    for (let j = 0; j < h; j += s * 0.38) ctx.fillRect(i, j, 2, 2);

  const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, s * 3.7);
  glow.addColorStop(0, p.glow0);
  glow.addColorStop(1, p.glow1);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const angle = reduced.matches ? 0 : ms * 0.00017;
  const cosA = cos(angle);
  const sinA = sin(angle);
  const points = mesh.map((ring) =>
    ring.map(([x, y, z]) => {
      const u = x * cosA - y * sinA;
      const v = y * cosA + x * sinA;
      return [w * 0.54 + s * u, h / 2 + s * (v * 0.78 - z * 0.626), v * 0.626 + z * 0.78];
    }),
  );

  ctx.lineWidth = Math.max(0.7, s * 0.011);
  points.forEach((ring, i) =>
    ring.forEach(([x, y, z], j) => {
      ctx.strokeStyle = `hsla(${p.hue + z * p.hueZ},${p.sat}%,${p.light + z * p.lightZ}%,${p.alpha + z * p.alphaZ})`;
      const next = points[(i + 1) % points.length][j];
      const side = ring[(j + 1) % ring.length];
      ctx.beginPath();
      ctx.moveTo(next[0], next[1]);
      ctx.lineTo(x, y);
      ctx.lineTo(side[0], side[1]);
      ctx.stroke();
    }),
  );
}

function loop(ms) {
  draw(ms);
  frame = requestAnimationFrame(loop);
}

function start() {
  cancelAnimationFrame(frame);
  if (!visible || document.hidden || dialog.open) return;
  if (reduced.matches) {
    draw(0);
    return;
  }
  frame = requestAnimationFrame(loop);
}

function resize() {
  cancelAnimationFrame(frame);
  const rect = canvas.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio || 1, 2);
  w = canvas.width = Math.max(1, Math.round(rect.width * ratio));
  h = canvas.height = Math.max(1, Math.round(rect.height * ratio));
  draw(reduced.matches ? 0 : performance.now());
  if (visible && !reduced.matches) frame = requestAnimationFrame(loop);
}

new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible) start();
  else cancelAnimationFrame(frame);
}).observe(canvas);
reduced.addEventListener('change', start);
document.addEventListener('visibilitychange', start);
resize();

// Theme switch: follow the system until the visitor picks one
const root = document.documentElement;
const themeButton = document.querySelector('.theme');
const systemLight = matchMedia('(prefers-color-scheme: light)');
const THEME_KEY = 'resume-theme';

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'light' ? '☾' : '☀';
  const label = theme === 'light' ? '切换为深色主题' : '切换为浅色主题';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f9f7' : '#080e16');
  draw(reduced.matches ? 0 : performance.now());
}

themeButton.onclick = () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
  applyTheme(next);
};
systemLight.addEventListener('change', (event) => {
  let saved = null;
  try {
    saved = localStorage.getItem(THEME_KEY);
  } catch {}
  if (!saved) applyTheme(event.matches ? 'light' : 'dark');
});
applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

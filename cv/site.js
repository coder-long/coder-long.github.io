const projects = [
  {
    title: "Infodrive CX · 经销商报表",
    color: "#61f5ce",
    stack: "Next.js · Node.js · Databricks",
    intro:
      "参与交付报表迁移工作，让门店筛选、分享链接与服务端查询使用一致的数据范围。",
    art: `<path d="M36 128H266M36 94H266M36 60H266" opacity=".18"/>${[31, 47, 40, 68, 54, 75, 89].map((h, i) => `<rect x="${43 + i * 33}" y="${128 - h}" width="15" height="${h}" rx="3" fill="currentColor" opacity=".32"/>`).join("")}<path d="M50 91L83 73L116 82L149 52L182 62L215 41L248 30" stroke-width="3"/><circle cx="248" cy="30" r="5" fill="currentColor"/>`,
    details: [
      "从旧系统迁移配件库存、售后工单和销售报表，兼容旧书签，并用 Vitest 验证筛选、排序和 URL 回填。",
      "从页面请求追踪到 Node.js 报表服务和 SQL，定位库存查询缺列导致的超时，调整里程和 VIN 清单的分页查询以匹配日期索引。",
      "分享时剔除无权限的经销商，限制无权限列参与排序。对照旧系统核验配件清单的关联结果。",
    ],
  },
  {
    title: "AusPost / Webjet · 在线投保",
    color: "#89abff",
    stack: "Preact · TypeScript · Zustand",
    intro:
      "参与多品牌投保流程重构，在共用组件上适配不同品牌，并为澳大利亚邮政站接入 PayPal。",
    art: `<g transform="rotate(-9 148 80)"><rect x="51" y="34" width="166" height="100" rx="10" fill="#172744"/><path d="M52 58H216M69 81H147M69 92H128M69 116H100" stroke-width="5"/></g><path d="M211 45L248 59V89Q248 118 211 137Q174 118 174 89V59Z" fill="#213c70" stroke-width="2"/><path d="M193 88L206 100L230 75" stroke-width="6"/>`,
    details: [
      "参与两站的架构设计，使用 Preact 和 TypeScript 封装共用组件，将品牌样式与投保交互分开处理。",
      "用 Zustand 管理投保状态，用 React Hook Form 和 Yup 校验表单，在澳大利亚邮政站接入 PayPal SDK。",
      "在 Webjet 负责组件库、样式系统和 Webpack 5 构建配置优化，参与制定代码规范。",
    ],
  },
  {
    title: "Travelex · 前端工程化",
    color: "#ffbf78",
    stack: "Nx · Vite · Vitest",
    intro: "参与单仓架构设计，搭建 Vite 构建流程，将提交检查与单元测试引入开发流程。",
    art: `<g stroke-width="3"><path d="M81 53H219M81 53L150 115L219 53"/><g fill="#35291e"><rect x="48" y="31" width="66" height="44" rx="8"/><rect x="186" y="31" width="66" height="44" rx="8"/><rect x="117" y="93" width="66" height="44" rx="8"/></g><path d="M69 45L60 53L69 61M93 45L102 53L93 61M208 53L216 61L231 44M135 107L144 115L135 123M151 123H165"/></g>`,
    details: [
      "参与 Nx Monorepo 架构设计，负责搭建基于 Vite 的构建流程，并用 Husky 和 lint-staged 在提交时检查改动。",
      "使用 Preact 和 TypeScript 开发组件库与表单系统，集成动画效果，使用 Vitest 编写单元测试。",
    ],
  },
  {
    title: "Panda · 多品牌管理后台",
    color: "#70d5ff",
    stack: "React · Material UI · SSO",
    intro: "为 Bupa、Budget Direct 和 Kogan Travel 等保险品牌开发站点配置与用户权限功能。",
    art: `<g stroke-width="2"><rect x="45" y="30" width="210" height="100" rx="8"/><path d="M99 30V130M58 50H84M58 66H79M58 82H84M119 55H171M119 81H171M119 107H171"/><g fill="currentColor"><circle cx="222" cy="55" r="7"/><circle cx="201" cy="81" r="7"/><circle cx="222" cy="107" r="7"/></g></g>`,
    details: [
      "使用 React 和 Material UI 开发多站点配置功能，维护用户权限和单点登录后的后台功能。",
      "在品牌站点侧，使用 Drupal、Sass 和 jQuery 维护澳大利亚、新西兰、美国等市场的响应式页面、多语言内容与表单校验。",
    ],
  },
  {
    title: "Bearss Store · 独立项目",
    color: "#ffa0bc",
    stack: "React · Redux · i18n",
    intro: "独立完成海外游戏物品商店的全站前端、接口对接和多语言适配，持续维护上线版本。",
    art: `<g stroke-width="3"><path fill="#38212f" d="M82 56H218L229 131H71Z"/><path d="M121 66V51A29 29 0 0 1 179 51V66M126 96L150 82L174 96L150 111Z"/></g>`,
    details: [
      "使用 React 封装商店页面组件，用 React Router 6 管理页面路由，Redux 管理应用状态。",
      "通过 Axios 对接业务接口，使用 i18n 适配多语言内容，并负责上线后的问题修复和维护。",
    ],
  },
  {
    title: "实时数据工作台与桌面端",
    color: "#c69aff",
    stack: "Electron · Express · AntV G6",
    intro:
      "将实时数据呈现为关系图和统计图，并在桌面应用中实现本地文件读写与文档预览。",
    art: `<path d="M51 85L104 34L154 81L222 40L252 104L154 81L105 128L51 85H154M104 34L105 128L252 104" stroke-width="2" opacity=".65"/>${[
      [51, 85],
      [104, 34],
      [154, 81],
      [222, 40],
      [252, 104],
      [105, 128],
    ]
      .map(
        ([x, y], i) =>
          `<circle cx="${x}" cy="${y}" r="${i === 2 ? 22 : 12}" fill="#372653"/><circle cx="${x}" cy="${y}" r="5" fill="currentColor"/>`,
      )
      .join("")}`,
    details: [
      "使用 React 和 Ant Design 开发业务工作台，通过 WebSocket 接收实时数据，使用 AntV G6 绘制关系与流程、ECharts 展示统计结果。",
      "使用 Electron 实现本地文件读写和 PDF、Word 预览，编写 Node.js 与 Express 配套接口，并和 C++ 模块联调。",
    ],
  },
];
const dialog = document.querySelector("dialog");
for (const p of projects) {
  const preview = `<div class="preview" style="--accent:${p.color};--glow:${p.color}36"><svg aria-hidden="true" viewBox="0 0 300 160" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="10" width="268" height="140" rx="12" fill="#08101b" stroke-opacity=".35"/>${p.art}</svg></div>`;
  const card = document.createElement("button");
  card.className = "card";
  card.setAttribute("aria-haspopup", "dialog");
  card.innerHTML = `${preview}<div class="body"><h3>${p.title} ↗</h3><p>${p.intro}</p><small>${p.stack}</small></div>`;
  card.onclick = () => {
    dialog.querySelector("article").innerHTML =
      `${preview}<div class="body"><small>项目示意图 · 非实际界面</small><h3 id="project">${p.title}</h3><ul>${p.details.map((item) => `<li>${item}</li>`).join("")}</ul><small>${p.stack}</small></div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  document.querySelector("#cards").append(card);
}
dialog.onclick = (e) => {
  if (e.target === dialog || e.target.closest("button")) dialog.close();
};

const sites = [
  ['澳大利亚邮政', 'auspost.poweredbycovermore.com', 'auspost'],
  ['Webjet', 'webjetauv2.insurancebycovermore.com', 'webjet'],
  ['Travelex', 'www.travelexinsurance.com', 'travelex'],
  ['Cover-More 澳洲', 'www.covermore.com.au', 'covermore'],
  ['Bearss Store', 'bearsss.org', 'bearss'],
  ['丝塔芙中国', 'www.cetaphil.com.cn', 'cetaphil'],
  ['Cover-More 新西兰', 'www.covermore.co.nz', 'covermore-nz'],
  ['Cover-More 美国', 'www.covermore.com', 'covermore-us'],
  ['Air New Zealand', 'insurance.airnewzealand.com.au', 'airnz'],
  ['Bupa', 'bupa.insurancebytravelinsurancepartners.com', 'bupa'],
  ['Kogan Travel', 'kogantravel.insurancebytravelinsurancepartners.com', 'kogan'],
  ['Blue Insurance', 'blueinsurance.insurancebytravelinsurancepartners.com', 'blue'],
  ['Celebrity Cruises', 'celebritycruises.insurancebycovermore.com', 'celebrity'],
  ['Medibank', 'medibank.insurancebycovermore.com', 'medibank'],
  ['Easy Travel Insurance', 'easytravelinsurance.insurancebycovermore.com', 'easytravel'],
];
for (const [name, host, image] of sites) {
  const link = document.createElement('a');
  link.href = `https://${host}/`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = name;
  const site = document.createElement('div');
  site.className = 'site';
  const zoom = document.createElement('button');
  zoom.setAttribute('aria-haspopup', 'dialog');
  zoom.setAttribute('aria-label', `放大${name}首页截图`);
  zoom.innerHTML = `<img loading="lazy" src="${image}.webp" alt="${name}首页截图">`;
  zoom.onclick = () => {
    dialog.querySelector('article').innerHTML = `<img src="${image}.webp" alt="${name}首页截图"><div class="body"><h3 id="project">${name}</h3><small>公开首页截图 · 当前页面可能与参与开发时不同</small></div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  site.append(zoom, link);
  document.querySelector('#sites').append(site);
}

// Project a rotating torus knot onto the hero's coordinate grid.
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let frame,
  visible = true;
const { sin, cos, PI } = Math;
const mesh = Array.from({ length: 180 }, (_, i) => {
  const t = (i * PI) / 90;
  return Array.from({ length: 16 }, (_, j) => {
    const a = (j * PI) / 8,
      r = 2 + 0.78 * cos(3 * t) + 0.42 * cos(a);
    return [r * cos(2 * t), r * sin(2 * t), 1.25 * sin(3 * t) + 0.42 * sin(a)];
  });
});
function draw(ms) {
  const w = canvas.width,
    h = canvas.height,
    s = Math.min(w, h) / 7.4;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#142337";
  for (let i = 0; i < w; i += s * 0.38)
    for (let j = 0; j < h; j += s * 0.38) ctx.fillRect(i, j, 2, 2);
  const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, s * 3.7);
  glow.addColorStop(0, "#15576b66");
  glow.addColorStop(1, "#080e1600");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);
  const angle = reduced.matches ? 0 : ms * 0.00017;
  const points = mesh.map((ring) =>
    ring.map(([x, y, z]) => {
      const u = x * cos(angle) - y * sin(angle),
        v = y * cos(angle) + x * sin(angle);
      return [
        w * 0.54 + s * u,
        h / 2 + s * (v * 0.78 - z * 0.626),
        v * 0.626 + z * 0.78,
      ];
    }),
  );
  ctx.lineWidth = Math.max(0.7, s * 0.011);
  points.forEach((ring, i) =>
    ring.forEach(([x, y, z], j) => {
      ctx.strokeStyle = `hsla(${185 - z * 11},95%,68%,${0.48 + z * 0.15})`;
      const next = points[(i + 1) % points.length][j],
        side = ring[(j + 1) % ring.length];
      ctx.beginPath();
      ctx.moveTo(next[0], next[1]);
      ctx.lineTo(x, y);
      ctx.lineTo(side[0], side[1]);
      ctx.stroke();
    }),
  );
  if (visible && !reduced.matches) frame = requestAnimationFrame(draw);
}
function refresh() {
  cancelAnimationFrame(frame);
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * ratio;
  canvas.height = canvas.clientHeight * ratio;
  if (visible) draw(performance.now());
}
new ResizeObserver(refresh).observe(canvas);
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(canvas);
reduced.onchange = refresh;

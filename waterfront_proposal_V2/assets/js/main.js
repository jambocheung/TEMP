const resources = [
  {
    caption: "滨水岸线：形成视觉资源、停留空间与消费背景。"
  },
  {
    caption: "港口文化：承载城市记忆，具备文旅叙事和视觉识别价值。"
  },
  {
    caption: "特色资源：游艇与航海元素能够为项目提供差异化内容和生活方式支撑。"
  },
  {
    caption: "现场条件：现有岸线、绿化、道路和停车支撑，为轻量化、分步实施提供基础。"
  }
];

const resourceSlides = [
  ["assets/images/site/waterfront-resource-01.webp", "滨水岸线形成视觉资源与消费背景。"],
  ["assets/images/site/harbor-resource-01.webp", "港口文化具备城市记忆与文旅属性。"],
  ["assets/images/site/yacht-resource-01.webp", "游艇特色资源有利于形成差异化内容支撑。"],
  ["assets/images/site/site-condition-01.webp", "现场具备滨水岸线基础。"],
  ["assets/images/site/site-condition-02.webp", "现有道路、岸线与停车条件为分步实施提供基础。"]
];

const steps = [
  {
    title: "北段商业",
    lead: "做实现金流与第一形象。",
    items: ["入口识别与第一到达", "咖啡、船景餐饮、餐酒和市集", "游艇相关活动界面", "夜景灯光和必要的后勤支撑", "样板段招商和运营验证"]
  },
  {
    title: "中段休闲区延展",
    lead: "增加体验与复购内容。",
    items: ["亲水慢行和休憩", "钓鱼与户外补给", "宠物友好", "轻餐饮和季节活动", "港口文化与公共场景"]
  },
  {
    title: "南段弹性发展",
    lead: "保留商业和专业服务两种路径。",
    items: ["商业休闲继续延展", "游艇相关专业服务", "两者分阶段组合", "在用地、泊位、经营和审批条件明确后选择路径"]
  }
];

const business = {
  cash: {
    title: "主力现金流业态",
    items: [["餐饮", "现金流与核心消费"], ["咖啡", "日常高频、淡季基础客流"], ["餐酒", "夜间消费与二次消费"]]
  },
  traffic: {
    title: "特色引流业态",
    items: [["市集", "热度更新和周末内容"], ["文创", "内容话题与季节性活动"], ["游艇相关活动", "生活方式和体验引流"]]
  },
  repeat: {
    title: "本地复购业态",
    items: [["钓鱼与鱼获加工", "连接本地社群和持续消费"], ["宠物友好", "形成可持续的户外社交"], ["亲子手作与活动", "提高家庭客户停留和粘性"]]
  },
  premium: {
    title: "高客单补充业态",
    items: [["私宴", "商务与家庭高客单"], ["团建与包场", "团体消费"], ["游艇业务界面", "展示、咨询、预约与会客"]]
  }
};

const seasons = {
  spring: {
    title: "春季｜本地周末与品质休闲",
    image: "assets/images/atmosphere/waterfront-day-02.webp",
    items: ["本地周末", "品质市集", "河岸休闲", "咖啡和轻餐"]
  },
  summer: {
    title: "夏季｜游客、海鲜与夜经济",
    image: "assets/images/atmosphere/waterfront-night-01.webp",
    items: ["游客与海鲜", "夜经济", "船景和夜市", "音乐与户外活动"]
  },
  autumn: {
    title: "秋季｜宠物、钓鱼与社群复购",
    image: "assets/images/strategy/consumption-chain-waterfront.webp",
    items: ["宠物友好", "钓鱼", "餐酒", "内容活动和社群复购"]
  },
  winter: {
    title: "冬季｜暖棚、热饮与核心区收缩经营",
    image: "assets/images/strategy/winter-operation.webp",
    items: ["暖棚与防风外摆", "热饮、热食和冬季灯光", "暖市集", "钓鱼补给", "核心区收缩经营"]
  }
};

const cases = [
  {
    title: "The Wharf DC",
    place: "美国 / 华盛顿 D.C.",
    image: "assets/images/cases/wharf-dc-01.webp",
    gallery: ["assets/images/cases/wharf-dc-01.webp", "assets/images/cases/wharf-dc-02.webp", "assets/images/cases/wharf-dc-03.webp"],
    time: "一期 2017 年开放，二期 2022 年完成",
    scale: "约 9.71 万平方米陆域、20.23 万平方米水域、约 1.6 公里滨水岸线",
    program: "餐饮、零售、酒吧、鱼市场、酒店、公寓、办公、游艇码头、水上活动和季节性活动",
    mechanism: "河岸公共空间 + 餐饮娱乐 + 历史鱼市记忆 + 水岸动线 + 水上活动复合运营",
    reference: "可借鉴海鲜消费、河岸夜经济、水上资源联动和连续消费路径；避免大体量综合开发和高强度地产模式。",
    video: "https://www.youtube.com/watch?v=SBiV24QKU0k"
  },
  {
    title: "Wynyard Quarter / Viaduct Harbour Auckland",
    place: "新西兰 / 奥克兰",
    image: "assets/images/cases/wynyard-01.webp",
    gallery: ["assets/images/cases/wynyard-01.webp", "assets/images/cases/wynyard-02.webp", "assets/images/cases/wynyard-03.webp"],
    time: "2011 年前后首阶段开放",
    scale: "约 35-36 公顷滨水更新片区",
    program: "滨水餐饮、公共空间、游艇和帆船码头、办公、文化活动、户外电影、公园、创新产业和城市休闲",
    mechanism: "工业岸线更新 + 公共开放空间 + 游艇生活方式 + 餐饮日常化",
    reference: "可借鉴游艇作为城市日常生活方式背景的做法；避免照搬城市中心高密度更新模式。",
    video: "https://www.youtube.com/watch?v=BaeoXAQWv8Q"
  },
  {
    title: "Allas Sea Pool / Löyly Helsinki",
    place: "芬兰 / 赫尔辛基",
    image: "assets/images/cases/allas-loyly-01.webp",
    gallery: ["assets/images/cases/allas-loyly-01.webp", "assets/images/cases/allas-loyly-02.webp", "assets/images/cases/allas-loyly-03.webp"],
    time: "Allas 泳池与桑拿 2016 年开放，相关建筑 2017 年完成",
    scale: "Allas 建筑净面积约 1,678 平方米、浮动平台约 2,700 平方米；Löyly 建筑面积约 1,071 平方米",
    program: "海水池、全年温水池、桑拿、咖啡、餐厅、Sky Bar、现场音乐、私宴和城市休闲",
    mechanism: "冷环境反向产品化 + 热体验 + 餐饮社交 + 全年运营",
    reference: "可借鉴冬季暖岸产品和本地日常复购；不照搬泳池和桑拿功能，可转译为暖棚、热饮、热食、冬季灯光和小尺度活动。",
    video: "https://www.youtube.com/watch?v=FTNg-vpDSxg"
  },
  {
    title: "Reffen Copenhagen Street Food",
    place: "丹麦 / 哥本哈根",
    image: "assets/images/cases/reffen-02.webp",
    gallery: ["assets/images/cases/reffen-02.webp", "assets/images/cases/reffen-03.webp", "assets/images/cases/reffen-04.webp"],
    time: "2018 年启用",
    scale: "约 12,000 平方米；约 35 个餐饮摊位、10 个酒吧和 4 个创意工坊",
    program: "街头餐饮、酒吧、咖啡、市集、工坊、音乐活动和艺术节",
    mechanism: "低成本轻建设 + 高密度内容运营 + 统一秩序管理",
    reference: "可借鉴轻量化商业、摊位秩序和内容更新；避免纯街头食集模式和低端夜市化。",
    video: "https://www.youtube.com/watch?v=i4JbtMABHe0"
  }
];

const structures = [
  ["material", "assets/images/structures/material-metal-01.webp", "金属类：轻薄、耐候、现代，适合形成结构和工业质感。"],
  ["material", "assets/images/structures/material-wood-01.webp", "木质类：温润、自然、亲和，适合平台、外摆和小尺度停留。"],
  ["material", "assets/images/structures/material-transparent-01.webp", "透明或膜材类：通透、轻盈、有氛围，适合防风、遮雨和冬季暖棚。"],
  ["form", "assets/images/structures/form-box-01.webp", "盒子型：简洁、完整、界面清晰，适合咖啡亭和标准化餐饮亭。"],
  ["form", "assets/images/structures/form-pitched-01.webp", "坡顶或折板型：识别性强，可形成水岸节点和入口形象。"],
  ["form", "assets/images/structures/form-open-01.webp", "亭廊或开放型：开放、通透、停留感强，适合外摆、休憩和市集。"],
  ["construction", "assets/images/structures/construction-frame-01.webp", "轻钢或框架装配：高效、快速、结构清晰。"],
  ["construction", "assets/images/structures/construction-modular-01.webp", "模块化预制：便于工厂化、运输和拼装。"],
  ["construction", "assets/images/structures/construction-dry-assembly-01.webp", "干式拼装或可拆卸：灵活、可移动，适应分期调整和季节变化。"]
];

const atmosphere = [
  ["assets/images/atmosphere/waterfront-day-01.webp", "日间入口识别与第一形象。"],
  ["assets/images/atmosphere/waterfront-dusk-01.webp", "傍晚船景餐饮与河岸停留。"],
  ["assets/images/atmosphere/waterfront-night-01.webp", "夜间泊位景观、亲水平台、外摆餐饮和灯光氛围。"],
  ["assets/images/atmosphere/waterfront-night-02.webp", "夜景餐饮与社交场景。"],
  ["assets/images/atmosphere/waterfront-day-02.webp", "市集慢行、宠物友好与日常复购场景。"],
  ["assets/images/atmosphere/winter-warm-01.webp", "冬季航海和水岸体验意向。"],
  ["assets/images/atmosphere/winter-warm-02.webp", "冬季热饮与小尺度聚集。"],
  ["assets/images/atmosphere/winter-warm-03.webp", "冬季暖棚与雪景氛围。"],
  ["assets/images/atmosphere/winter-warm-04.webp", "冬季火炉、热食与社交体验。"],
  ["assets/images/atmosphere/harbor-architecture-01.webp", "坡顶轻构筑物、灯塔意向、木平台、玻璃暖棚和水岸夜景。"]
];

const checkpoints = [
  ["assets/images/branding/checkpoint-entry-crop.webp", "入口标志性构筑物：形成第一印象与拍照点。"],
  ["assets/images/branding/checkpoint-yacht-crop.webp", "游艇泊位：建立稀缺水岸背景和生活方式识别。"],
  ["assets/images/branding/checkpoint-night-crop.webp", "水面夜景：服务夜间停留、餐酒和社交传播。"],
  ["assets/images/branding/checkpoint-dining-crop.webp", "船景餐位：把景观资源转化为消费场景。"],
  ["assets/images/branding/checkpoint-fish-crop.webp", "鱼获展示：连接钓鱼、加工、餐饮和本地复购。"],
  ["assets/images/branding/checkpoint-market-crop.webp", "季节市集：承载内容更新和周末热度。"],
  ["assets/images/branding/checkpoint-winter-crop.webp", "冬季暖棚：提供淡季专属到访理由。"],
  ["assets/images/branding/checkpoint-harbor-crop.webp", "港口元素装置：转译港口文化，不做无功能装饰。"],
  ["assets/images/branding/checkpoint-family-pet-crop.webp", "亲子与宠物场景：提高家庭客户停留和社群粘性。"]
];

const nav = document.querySelector(".site-nav");
const menuToggle = document.querySelector(".menu-toggle");
const progress = document.querySelector(".progress span");
const header = document.querySelector(".site-header");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".hotspot-list button").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("site-note").textContent = button.dataset.note;
  });
});

document.querySelectorAll("[data-resource]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-resource]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const item = resources[Number(button.dataset.resource)];
    document.getElementById("resource-caption").textContent = item.caption;
  });
});

let resourceIndex = 0;
function renderResourceSlide() {
  const [src, caption] = resourceSlides[resourceIndex];
  document.getElementById("resource-slide").innerHTML = `<img class="lightbox-img" loading="lazy" src="${src}" alt="${caption}" data-group="resource" data-caption="${caption}"><figcaption>${caption}</figcaption>`;
  document.getElementById("resource-count").textContent = `${resourceIndex + 1}/${resourceSlides.length}`;
  registerLightbox();
}
document.querySelector('[data-carousel="resources"] .carousel-prev').addEventListener("click", () => {
  resourceIndex = (resourceIndex - 1 + resourceSlides.length) % resourceSlides.length;
  renderResourceSlide();
});
document.querySelector('[data-carousel="resources"] .carousel-next').addEventListener("click", () => {
  resourceIndex = (resourceIndex + 1) % resourceSlides.length;
  renderResourceSlide();
});
renderResourceSlide();

function renderStep(index = 0) {
  const item = steps[index];
  document.getElementById("step-detail").innerHTML = `<h3>${item.title}</h3><p><strong>${item.lead}</strong></p><ul>${item.items.map((text) => `<li>${text}</li>`).join("")}</ul>`;
}
document.querySelectorAll("[data-step]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-step]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderStep(Number(button.dataset.step));
  });
});
renderStep();

function renderBusiness(key = "cash") {
  const item = business[key];
  document.getElementById("business-panel").innerHTML = `<h3>${item.title}</h3><div class="business-items">${item.items.map(([title, copy]) => `<div><strong>${title}</strong><span>${copy}</span></div>`).join("")}</div>`;
}
document.querySelectorAll("[data-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-tab]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderBusiness(button.dataset.tab);
  });
});
renderBusiness();

function renderSeason(key = "spring") {
  const item = seasons[key];
  document.getElementById("season-card").innerHTML = `<div><h3>${item.title}</h3><ul>${item.items.map((text) => `<li>${text}</li>`).join("")}</ul></div><img class="lightbox-img" src="${item.image}" alt="${item.title}" data-group="season" data-caption="${item.title}">`;
  registerLightbox();
}
document.querySelectorAll("[data-season]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-season]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderSeason(button.dataset.season);
  });
});
renderSeason();

function figure(src, caption, group, extra = "") {
  return `<figure ${extra}><img class="lightbox-img" loading="lazy" src="${src}" alt="${caption}" data-group="${group}" data-caption="${caption}"><figcaption>${caption}</figcaption></figure>`;
}

document.getElementById("case-rail").innerHTML = cases.map((item, index) => `
  <article class="case-card">
    <img class="lightbox-img" loading="lazy" src="${item.image}" alt="${item.title} 案例图片" data-group="case-${index}" data-caption="${item.title}｜${item.place}">
    ${item.gallery.slice(1).map((src) => `<img class="lightbox-img sr-gallery" loading="lazy" src="${src}" alt="${item.title} 案例图片" data-group="case-${index}" data-caption="${item.title}｜案例图片" hidden>`).join("")}
    <div class="case-body">
      <h3>${item.title}</h3>
      <p>${item.place}</p>
      <dl>
        <dt>启用时间</dt><dd>${item.time}</dd>
        <dt>规模</dt><dd>${item.scale}</dd>
        <dt>业态特征</dt><dd>${item.program}</dd>
        <dt>核心机制</dt><dd>${item.mechanism}</dd>
        <dt>参考价值</dt><dd>${item.reference}</dd>
      </dl>
      <a href="${item.video}" target="_blank" rel="noopener noreferrer">外部案例视频</a>
    </div>
  </article>
`).join("");

function renderStructures(filter = "all") {
  document.getElementById("structure-gallery").innerHTML = structures
    .filter(([type]) => filter === "all" || type === filter || type === "all")
    .map(([type, src, caption]) => figure(src, caption, "structures", `data-type="${type}"`))
    .join("");
  registerLightbox();
}
document.querySelectorAll("#structure-filter button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#structure-filter button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderStructures(button.dataset.filter);
  });
});
renderStructures();

let atmosphereIndex = 0;
function renderAtmosphereCarousel() {
  const [src, caption] = atmosphere[atmosphereIndex];
  document.getElementById("atmosphere-carousel").innerHTML = `
    <button class="carousel-prev atmosphere-prev" type="button" aria-label="上一张氛围图片">‹</button>
    <figure>
      <img class="lightbox-img" loading="lazy" src="${src}" alt="${caption}" data-group="atmosphere" data-caption="${caption}">
      <figcaption>${caption}</figcaption>
    </figure>
    <button class="carousel-next atmosphere-next" type="button" aria-label="下一张氛围图片">›</button>
    <p class="carousel-count">${atmosphereIndex + 1}/${atmosphere.length}</p>
    <div class="atmosphere-strip">${atmosphere.map(([thumb, text], index) => `<button class="${index === atmosphereIndex ? "active" : ""}" data-atmosphere="${index}" aria-label="查看第 ${index + 1} 张氛围图片"><img src="${thumb}" alt="${text}"></button>`).join("")}</div>
  `;
  document.querySelector(".atmosphere-prev").addEventListener("click", () => {
    atmosphereIndex = (atmosphereIndex - 1 + atmosphere.length) % atmosphere.length;
    renderAtmosphereCarousel();
  });
  document.querySelector(".atmosphere-next").addEventListener("click", () => {
    atmosphereIndex = (atmosphereIndex + 1) % atmosphere.length;
    renderAtmosphereCarousel();
  });
  document.querySelectorAll("[data-atmosphere]").forEach((button) => {
    button.addEventListener("click", () => {
      atmosphereIndex = Number(button.dataset.atmosphere);
      renderAtmosphereCarousel();
    });
  });
  registerLightbox();
}
renderAtmosphereCarousel();
document.getElementById("checkpoint-gallery").innerHTML = checkpoints.map(([src, caption]) => figure(src, caption, "checkpoints")).join("");

const checks = document.querySelectorAll(".checklist input");
checks.forEach((input, index) => {
  input.checked = localStorage.getItem(`river-port-check-${index}`) === "1";
  input.addEventListener("change", () => localStorage.setItem(`river-port-check-${index}`, input.checked ? "1" : "0"));
});

let lightboxItems = [];
let currentIndex = 0;
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
const lightboxCount = lightbox.querySelector(".lightbox-count");

function registerLightbox() {
  const images = Array.from(document.querySelectorAll(".lightbox-img"));
  images.forEach((image) => {
    image.onclick = () => {
      const group = image.dataset.group || "default";
      lightboxItems = images.filter((item) => (item.dataset.group || "default") === group);
      currentIndex = lightboxItems.indexOf(image);
      openLightbox();
    };
  });
}

document.querySelectorAll(".hero, .closing").forEach((section) => {
  section.addEventListener("click", (event) => {
    if (event.target.closest("a, button, .hero-inner, .closing-inner")) return;
    const image = section.querySelector(".lightbox-img");
    if (!image || event.target === image) return;
    image.click();
  });
});

function openLightbox() {
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  lightbox.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

function updateLightbox() {
  const item = lightboxItems[currentIndex];
  lightboxImg.src = item.currentSrc || item.src;
  lightboxImg.alt = item.alt || "";
  lightboxCaption.textContent = item.dataset.caption || item.alt || "";
  lightboxCount.textContent = `${currentIndex + 1} / ${lightboxItems.length}`;
}

function moveLightbox(direction) {
  currentIndex = (currentIndex + direction + lightboxItems.length) % lightboxItems.length;
  updateLightbox();
}

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});

let touchStartX = 0;
lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.touches[0].clientX;
}, { passive: true });
lightbox.addEventListener("touchend", (event) => {
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 45) moveLightbox(delta > 0 ? -1 : 1);
}, { passive: true });

const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const sections = Array.from(document.querySelectorAll("[data-nav]"));
const observer = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  const navKey = visible.target.dataset.nav;
  navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${navKey}`));
}, { threshold: [0.22, 0.45, 0.65] });
sections.forEach((section) => observer.observe(section));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in");
  });
}, { threshold: .12 });
document.querySelectorAll(".section-head, .topic-grid, .statement, .media-panel, .gallery-grid, .case-card, .delivery-grid, .next-step").forEach((node) => {
  node.classList.add("reveal");
  revealObserver.observe(node);
});

window.addEventListener("scroll", () => {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  progress.style.width = `${Math.max(0, Math.min(1, window.scrollY / max)) * 100}%`;
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

registerLightbox();

(() => {
  "use strict";

  const stageCopy = [
    ["航线起点", "从理解人，到理解组织，再到设计产品。", "CAREER VOYAGE"],
    ["第一站 · 理解人", "人才不是简历，而是动机与双向选择。", "ORIGIN · TALENT & MOTIVATION"],
    ["第二站 · 进入业务", "在一线商业现场，理解结果如何真正发生。", "COMMERCE · BUSINESS REALITY"],
    ["第三站 · 看见行业", "穿过行业与地域，把复杂问题沉淀为方法。", "GLOBAL TALENT · PATTERN FINDING"],
    ["第四站 · 建设组织", "在创业现场，把人、业务与 AI 产品连接起来。", "PHYSICAL AI · ORGANIZATION BUILDING"],
    ["第五站 · 设计产品", "把组织问题，转化为可体验、可验证的产品。", "AI × ORGANIZATION · SELECTED WORK"]
  ];

  const stageAnchors = [
    [.65, .69],
    [.66, .64],
    [.61, .62],
    [.67, .6],
    [.63, .58],
    [.61, .62]
  ];

  const stageWorldAnchors = [
    [0, -6],
    [0, -8],
    [-1.2, -17],
    [1.1, -29],
    [-.4, -43],
    [0, -56]
  ];

  const portfolioProfile = {
    positioning: "AI × 组织发展实践者",
    proof: [
      ["6 年", "人才与组织相关经验"],
      ["100%", "关键岗位试用期通过率"],
      ["≤25 天", "复杂岗位平均交付周期"],
      ["2 个", "AI × 组织产品原型"]
    ],
    contact: {
      phone: "15859330896",
      email: "460829597@qq.com",
      github: "https://github.com/zoey-od",
      resume: "./assets/Zoey-Zhao-Resume.pdf"
    }
  };

  const projectStories = {
    BUBU: {
      cover: "./assets/bubu-cover.png",
      eyebrow: "AI ONBOARDING · EMPLOYEE EXPERIENCE",
      context: "新员工入职往往被拆散在表格、群消息和口头提醒中，体验割裂，HR 也难以及时发现融入风险。",
      role: "问题定义 · 产品策划 · UX 设计 · 系统结构 · 可交互原型",
      impact: "完成覆盖员工端与 HR 端的 Day 1—90 可交互 Web 原型，把任务、AI 问答、团队连接、成长激励和风险预警连接成一段持续旅程。",
      focus: "建议重点查看 RPG 开场、阶段任务、AI 问答、成长反馈与 HR 预警闭环。",
      url: "https://zoey-od.github.io/BUBU-AI-Onboarding/"
    },
    NEXUS: {
      cover: "./assets/nexus-cover.jpg",
      eyebrow: "ORGANIZATION INTELLIGENCE · LLM WIKI",
      context: "组织需求、知识与协作信息散落在不同渠道，重复沟通多，决策过程缺少上下文与可追溯证据。",
      role: "问题定义 · 产品架构 · 组织流程设计 · UI/UX · 原型开发",
      impact: "完成五层架构、LLM Wiki、需求流转、人效信号与跨部门协同看板的可交互 Web Demo。",
      focus: "建议重点查看可信度分级、需求全链路、组织协同看板与 Human-in-the-loop 设计。",
      url: "https://zoey-od.github.io/AI-Organization-Collaboration-Tool/"
    }
  };

  const iconSet = {
    compass: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>`,
    profile: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.2"/><path d="M5.5 19c.8-3.5 3-5.3 6.5-5.3s5.7 1.8 6.5 5.3"/></svg>`,
    project: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 9h8M8 13h5"/></svg>`,
    download: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v10m0 0 4-4m-4 4-4-4M5 19h14"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m5 7 7 6 7-6"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4 4.8 6.2c-.7.7.4 4.2 3.6 7.4s6.7 4.3 7.4 3.6L18 15l-3.5-2-1.4 1.4c-1.4-.7-2.8-2.1-3.5-3.5L11 9.5 9 6 7 4Z"/></svg>`,
    github: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 .8-4-2-5-2.5M14.5 21v-3.1c0-.9.3-1.7.8-2.2 2.7-.3 5.5-1.3 5.5-5.9 0-1.3-.5-2.4-1.3-3.3.1-.3.6-1.6-.1-3.3 0 0-1.1-.3-3.6 1.3a12.5 12.5 0 0 0-6.6 0C6.7 2.9 5.6 3.2 5.6 3.2c-.7 1.7-.2 3-.1 3.3-.8.9-1.3 2-1.3 3.3 0 4.6 2.8 5.6 5.5 5.9.4.4.7 1 .8 1.7V21"/></svg>`
  };

  const runnerSvg = `
    <svg class="world-runner__figure" viewBox="0 0 72 100" aria-hidden="true">
      <defs>
        <linearGradient id="zoeyDress" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f2a088"/><stop offset="1" stop-color="#d97569"/></linearGradient>
        <linearGradient id="zoeyHair" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5c443a"/><stop offset="1" stop-color="#382d2a"/></linearGradient>
        <linearGradient id="zoeyMint" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c3f0dd"/><stop offset="1" stop-color="#82cbb7"/></linearGradient>
      </defs>
      <ellipse cx="36" cy="94" rx="19" ry="4" fill="rgba(11,65,60,.18)"/>
      <g class="world-runner__hair-back">
        <path d="M22 27c0-14 7-21 14-21s14 7 14 21v16H22V27Z" fill="url(#zoeyHair)"/>
        <g class="world-runner__ponytail">
          <path d="M49 21c8 1 12 6 10 12-2 5-7 6-12 3" fill="none" stroke="#43342f" stroke-width="7" stroke-linecap="round"/>
          <path d="m48 20 7-4 4 7-8 3Z" fill="#b8ecd5"/>
        </g>
      </g>
      <g class="world-runner__leg world-runner__leg--back">
        <circle cx="39" cy="68" r="4.2" fill="#d97569"/>
        <path d="m39 68 5 17" fill="none" stroke="#f4c7a6" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M43 85h10" fill="none" stroke="#fff4e7" stroke-width="7" stroke-linecap="round"/>
      </g>
      <g class="world-runner__arm world-runner__arm--back">
        <circle cx="47" cy="48" r="5.2" fill="#d97569"/>
        <path d="m47 48 6 8" fill="none" stroke="#e98776" stroke-width="8" stroke-linecap="round"/>
        <path d="m53 56 4 6" fill="none" stroke="#f4c7a6" stroke-width="6.4" stroke-linecap="round"/>
        <circle cx="57" cy="63" r="3.7" fill="#f4c7a6"/>
      </g>
      <g class="world-runner__torso">
        <path d="M24 43c2-7 6-10 12-10s10 3 12 10l4 29H20l4-29Z" fill="url(#zoeyDress)"/>
        <path d="M28 35c3 4 13 4 16 0l2 7c-6 4-14 4-20 0l2-7Z" fill="url(#zoeyMint)"/>
        <path d="M25 62h22l4 10H21l4-10Z" fill="#e98776"/>
        <path d="m38 50 7 14" fill="none" stroke="#ffe3aa" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="41" y="60" width="9" height="7" rx="2.5" fill="#f6d184"/>
      </g>
      <g class="world-runner__head">
        <ellipse cx="36" cy="25" rx="15" ry="16" fill="#f4c7a6"/>
        <path d="M21 24C21 10 28 5 36 5s15 6 15 18c-6-2-10-6-12-11-4 6-10 10-18 12Z" fill="url(#zoeyHair)"/>
        <path d="M22 22c-2 5-1 12 2 16l4-5-1-11-5 0Zm28 0c2 5 1 12-2 16l-4-5 1-11 5 0Z" fill="#44352f"/>
        <g class="world-runner__eyes">
          <ellipse cx="31" cy="26" rx="1.8" ry="2.5" fill="#3c342f"/>
          <ellipse cx="41" cy="26" rx="1.8" ry="2.5" fill="#3c342f"/>
          <circle cx="31.6" cy="25.2" r=".55" fill="#fff"/>
          <circle cx="41.6" cy="25.2" r=".55" fill="#fff"/>
        </g>
        <ellipse cx="27.5" cy="31" rx="2.4" ry="1.2" fill="#ef9d93" opacity=".7"/>
        <ellipse cx="44.5" cy="31" rx="2.4" ry="1.2" fill="#ef9d93" opacity=".7"/>
        <path d="M33 31.5c2 2 4 2 6 0" fill="none" stroke="#a75e58" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M25 14c6-6 17-6 23 0" fill="none" stroke="#b8ecd5" stroke-width="3" stroke-linecap="round"/>
        <circle cx="47.5" cy="13.5" r="3.2" fill="#f5ce7c"/>
      </g>
      <g class="world-runner__arm world-runner__arm--front">
        <circle cx="25" cy="48" r="5.2" fill="#f2a088"/>
        <path d="m25 48-6 8" fill="none" stroke="#f2a088" stroke-width="8" stroke-linecap="round"/>
        <path d="m19 56-4 7" fill="none" stroke="#f4c7a6" stroke-width="6.4" stroke-linecap="round"/>
        <circle cx="15" cy="64" r="3.7" fill="#f4c7a6"/>
      </g>
      <g class="world-runner__leg world-runner__leg--front">
        <circle cx="33" cy="68" r="4.2" fill="#e98776"/>
        <path d="m33 68-4 17" fill="none" stroke="#f4c7a6" stroke-width="7.5" stroke-linecap="round"/>
        <path d="M30 85H20" fill="none" stroke="#fff4e7" stroke-width="7" stroke-linecap="round"/>
      </g>
    </svg>`;

  document.body.classList.add("voyage-gated");

  const gate = document.createElement("section");
  gate.className = "voyage-gate";
  gate.setAttribute("aria-label", "职业航行序章");
  gate.innerHTML = `
    <div class="voyage-gate__glow" aria-hidden="true"></div>
    <header class="voyage-gate__meta">
      <div class="voyage-gate__brand"><span>左一&Zoey ZHAO</span></div>
      <div class="voyage-gate__status">WORLD READY · PEOPLE / ORGANIZATION / AI</div>
    </header>
    <div class="voyage-gate__content">
      <p class="voyage-gate__eyebrow">PEOPLE · ORGANIZATIONS · AI PRODUCTS</p>
      <div class="voyage-gate__positioning">AI × 组织发展实践者</div>
      <h1><span>我不只关注 HR 怎么做，</span><em>更关注组织如何更好地工作。</em></h1>
      <p class="voyage-gate__manifesto">把真实问题转化为制度、协作系统与 AI 产品。<b>PEOPLE ARE THE BEGINNING. BETTER WORK IS THE DESTINATION.</b></p>
      <p class="voyage-gate__copy">从理解人、进入业务，到建设组织与设计 AI 产品，这是一段不断走进真实问题的职业航行。</p>
      <div class="voyage-gate__actions">
        <button class="voyage-gate__button" type="button" disabled>
          <span><small>EXPLORE MY WORLD</small>正在连接职业世界</span><span aria-hidden="true">↗</span>
        </button>
        <button class="voyage-gate__profile" type="button" disabled>${iconSet.profile}<span><small>VIEW FULL PROFILE</small>查看完整简历</span></button>
        <button class="voyage-gate__projects" type="button" disabled>${iconSet.project}<span><small>BROWSE PROJECTS</small>浏览代表项目</span></button>
      </div>
      <div class="voyage-gate__utility">
        <span class="voyage-gate__hint"><i aria-hidden="true"></i>SCROLL TO BEGIN · CLICK TO EXPLORE</span>
        <a href="${portfolioProfile.contact.resume}" download>${iconSet.download} DOWNLOAD CV</a>
      </div>
    </div>
    <svg class="voyage-map" viewBox="0 0 200 200" aria-hidden="true">
      <circle class="voyage-map__orbit" cx="100" cy="100" r="78"/>
      <circle class="voyage-map__orbit" cx="100" cy="100" r="52"/>
      <path class="voyage-map__path" d="M27 133 C48 52 86 159 113 82 S164 46 177 117"/>
      <circle class="voyage-map__node" cx="27" cy="133" r="3"/><text x="18" y="146">TALENT</text>
      <circle class="voyage-map__node" cx="70" cy="104" r="3"/><text x="58" y="95">BUSINESS</text>
      <circle class="voyage-map__node" cx="113" cy="82" r="3"/><text x="101" y="72">PATTERN</text>
      <circle class="voyage-map__node" cx="148" cy="59" r="3"/><text x="137" y="49">ORGANIZATION</text>
      <circle class="voyage-map__node" cx="177" cy="117" r="3"/><text x="165" y="130">PRODUCT</text>
    </svg>
    <div class="voyage-signals" aria-hidden="true">
      <span>01 · TALENT</span><span>02 · BUSINESS</span><span>03 · PATTERN</span>
      <span>04 · ORGANIZATION</span><span>05 · AI PRODUCT</span>
    </div>
    <div class="voyage-gate__mist" aria-hidden="true"></div>`;
  document.body.appendChild(gate);

  const gateButton = gate.querySelector(".voyage-gate__button");
  const gateProfileButton = gate.querySelector(".voyage-gate__profile");
  const gateProjectsButton = gate.querySelector(".voyage-gate__projects");
  let appReady = false;
  let started = false;
  let gateWheel = 0;

  gate.addEventListener("pointermove", (event) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = (event.clientX / innerWidth - .5) * 10;
    const y = (event.clientY / innerHeight - .5) * 8;
    gate.style.setProperty("--gate-mx", `${x}px`);
    gate.style.setProperty("--gate-my", `${y}px`);
  }, { passive: true });

  const waitForWorld = window.setInterval(() => {
    const originalEnter = document.querySelector(".enter-button");
    const intro = document.querySelector(".intro.is-ready");
    if (!originalEnter || !intro) return;
    appReady = true;
    if (window.__zoeyWorld?.runner) window.__zoeyWorld.runner.visible = false;
    clearInterval(waitForWorld);
    gateButton.disabled = false;
    gateProfileButton.disabled = false;
    gateProjectsButton.disabled = false;
    gateButton.querySelector("span").innerHTML = "<small>EXPLORE MY WORLD</small>进入我的职业世界";
  }, 120);

  function enterVoyage(destination = "world") {
    if (!appReady || started) return;
    started = true;
    gate.classList.add("is-exiting");
    document.querySelector(".enter-button")?.click();
    setTimeout(() => {
      gate.remove();
      document.body.classList.remove("voyage-gated");
      installJourneyEnhancements();
      requestAnimationFrame(() => {
        if (destination === "profile") {
          document.querySelector(".desktop-nav button:nth-of-type(2)")?.click();
        }
        if (destination === "projects") {
          document.querySelectorAll(".journey-track button")[5]?.click();
        }
      });
    }, 820);
  }

  gateButton.addEventListener("click", () => enterVoyage("world"));
  gateProfileButton.addEventListener("click", () => enterVoyage("profile"));
  gateProjectsButton.addEventListener("click", () => enterVoyage("projects"));
  gate.addEventListener("wheel", (event) => {
    if (!appReady) return;
    gateWheel += event.deltaY;
    if (gateWheel > 80) enterVoyage("world");
  }, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && document.body.contains(gate)) enterVoyage("world");
  });

  function installJourneyEnhancements() {
    const app = document.querySelector(".app");
    const nav = document.querySelector(".journey-nav");
    const track = document.querySelector(".journey-track");
    if (!app || !nav || !track) return;
    const nativeWorld = window.__zoeyRunnerReady && window.__zoeyWorld;
    if (nativeWorld?.runner) nativeWorld.runner.visible = false;

    const desktopNav = app.querySelector(".desktop-nav");
    const hudActions = app.querySelector(".hud-actions");
    const resumeLink = document.createElement("a");
    resumeLink.className = "resume-download";
    resumeLink.href = portfolioProfile.contact.resume;
    resumeLink.download = "Zoey-Zhao-Resume.pdf";
    resumeLink.innerHTML = `${iconSet.download}<span>PDF 简历</span>`;
    hudActions?.prepend(resumeLink);

    const contactButton = document.createElement("button");
    contactButton.className = "nav-contact";
    contactButton.type = "button";
    contactButton.textContent = "Contact";
    desktopNav?.appendChild(contactButton);

    const contactSheet = document.createElement("aside");
    contactSheet.className = "contact-sheet";
    contactSheet.setAttribute("aria-hidden", "true");
    contactSheet.innerHTML = `
      <button class="contact-sheet__backdrop" type="button" aria-label="关闭联系面板"></button>
      <div class="contact-sheet__panel">
        <header><span>LET'S BUILD SOMETHING REAL</span><button type="button" aria-label="关闭">×</button></header>
        <div class="contact-sheet__identity">
          <img src="./assets/zoey-portrait.png" alt="Zoey Zhao 个人照片">
          <div><small>左一 & ZOEY ZHAO</small><h2>让真实问题，<br>变成可以运行的系统。</h2><p>${portfolioProfile.positioning}</p><p class="contact-sheet__invitation">如果你也在思考 AI 如何真正进入组织，欢迎联系我。</p><p class="contact-sheet__open">OPEN TO · AI 产品 / AI 战略与组织创新 / AI × 组织发展</p></div>
        </div>
        <div class="contact-sheet__links">
          <a href="mailto:${portfolioProfile.contact.email}">${iconSet.mail}<span><small>EMAIL</small>${portfolioProfile.contact.email}</span><b>↗</b></a>
          <a href="tel:${portfolioProfile.contact.phone}">${iconSet.phone}<span><small>PHONE</small>${portfolioProfile.contact.phone}</span><b>↗</b></a>
          <a href="${portfolioProfile.contact.github}" target="_blank" rel="noreferrer">${iconSet.github}<span><small>GITHUB</small>github.com/zoey-od</span><b>↗</b></a>
          <a href="${portfolioProfile.contact.resume}" download="Zoey-Zhao-Resume.pdf">${iconSet.download}<span><small>RESUME</small>下载 PDF 简历</span><b>↓</b></a>
        </div>
      </div>`;
    app.appendChild(contactSheet);

    function openContact() {
      contactSheet.classList.add("is-open");
      contactSheet.setAttribute("aria-hidden", "false");
    }

    function closeContact() {
      contactSheet.classList.remove("is-open");
      contactSheet.setAttribute("aria-hidden", "true");
    }

    contactButton.addEventListener("click", openContact);
    contactSheet.querySelector(".contact-sheet__backdrop").addEventListener("click", closeContact);
    contactSheet.querySelector("header button").addEventListener("click", closeContact);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeContact();
    });

    const runner = document.createElement("div");
    runner.className = "world-runner";
    runner.innerHTML = `
      <span class="world-runner__caption"></span>
      <div class="world-runner__facing">${runnerSvg}</div>`;
    app.appendChild(runner);

    const wheelHint = document.createElement("div");
    wheelHint.className = "voyage-wheel-hint";
    wheelHint.innerHTML = `<i aria-hidden="true"></i><span>滚轮切换航站 · 点击场景让 Zoey 跑过去</span>`;
    app.appendChild(wheelHint);

    const projectDiorama = document.createElement("section");
    projectDiorama.className = "project-diorama";
    projectDiorama.setAttribute("aria-label", "精选项目预览");
    projectDiorama.innerHTML = `
      <button class="project-pendant project-pendant--bubu" type="button" data-project="BUBU">
        <span class="project-pendant__line" aria-hidden="true"></span>
        <figure><img src="./assets/bubu-cover.png" alt="BUBU AI 新员工入职体验系统主页"></figure>
        <div class="project-pendant__body">
          <small>01 · AI ONBOARDING / DAY 1—90</small>
          <strong>BUBU</strong>
          <p>让 Day 1—90 成为有温度、可追踪的入职旅程。</p>
          <span>查看项目预览 <b>↗</b></span>
        </div>
      </button>
      <button class="project-pendant project-pendant--nexus" type="button" data-project="NEXUS">
        <span class="project-pendant__line" aria-hidden="true"></span>
        <figure><img src="./assets/nexus-cover.jpg" alt="NEXUS AI 组织协作工具主页"></figure>
        <div class="project-pendant__body">
          <small>02 · AI-NATIVE COLLABORATION</small>
          <strong>NEXUS</strong>
          <p>连接需求、知识与洞察，形成可追溯的协作闭环。</p>
          <span>查看项目预览 <b>↗</b></span>
        </div>
      </button>`;
    app.appendChild(projectDiorama);

    const projectCards = {
      BUBU: projectDiorama.querySelector(".project-pendant--bubu"),
      NEXUS: projectDiorama.querySelector(".project-pendant--nexus")
    };
    let projectPinning = false;

    function pinProjectCards() {
      if (!app.classList.contains("is-project-stage")) {
        projectPinning = false;
        return;
      }
      const appRect = app.getBoundingClientRect();
      const hotspots = [...app.querySelectorAll(".hotspot")];
      Object.entries(projectCards).forEach(([label, card]) => {
        const hotspot = hotspots.find((item) => item.textContent.includes(label));
        const point = hotspot?.querySelector("i") || hotspot;
        if (!point) return;
        const pointRect = point.getBoundingClientRect();
        const cardWidth = card.getBoundingClientRect().width || 184;
        const rawX = pointRect.left + pointRect.width / 2 - appRect.left;
        const x = Math.max(cardWidth / 2 + 18, Math.min(appRect.width - cardWidth / 2 - 18, rawX));
        const y = Math.max(132, Math.min(appRect.height - 300, pointRect.bottom - appRect.top + 42));
        card.style.transform = `translate3d(${x}px, ${y}px, 0) translateX(-50%)`;
      });
      requestAnimationFrame(pinProjectCards);
    }

    function startProjectPinning() {
      if (projectPinning) return;
      projectPinning = true;
      requestAnimationFrame(pinProjectCards);
    }

    const exploreToggle = document.createElement("button");
    exploreToggle.className = "explore-toggle";
    exploreToggle.type = "button";
    exploreToggle.innerHTML = `<i></i><span>EXPLORE · 收起彩蛋</span>`;
    app.appendChild(exploreToggle);

    const discoveries = [
      {
        en: "TALENT RADAR",
        title: "人才不是一张简历",
        copy: "从 1,532 名候选人资源、330 家客户资源，到 Physical AI 核心技术人才招聘：我更关心动机、适配与双向选择。",
        x: 74, y: 29
      },
      {
        en: "OPERATING COMPASS",
        title: "结果来自真实业务现场",
        copy: "猎头交付、阿里客户经营与全球人才 Mapping，让我学会把模糊问题拆成判断、动作与可验证结果。",
        x: 84, y: 51
      },
      {
        en: "AI WORKSHOP",
        title: "把一线问题做成产品",
        copy: "BUBU 与 NEXUS 不是概念展示，而是我对入职、知识、协作和组织决策问题的可交互回答。",
        x: 59, y: 23
      }
    ];

    const discoveryLayer = document.createElement("div");
    discoveryLayer.className = "discovery-layer";
    discoveryLayer.innerHTML = discoveries.map((item, index) => `
      <button class="discovery-beacon" type="button" data-index="${index}" style="--x:${item.x}%;--y:${item.y}%">
        <i><b></b></i><span>${item.en}</span>
      </button>`).join("");
    app.appendChild(discoveryLayer);

    const discoveryNote = document.createElement("aside");
    discoveryNote.className = "discovery-note";
    discoveryNote.innerHTML = `<small></small><strong></strong><p></p><button type="button" aria-label="关闭探索卡片">×</button>`;
    app.appendChild(discoveryNote);

    const microScenes = [
      {
        en: "TALENT GARDEN",
        title: "人才花园",
        copy: "在新业务冷启动中累计沉淀 1,532 名候选人与 330 家客户资源；比简历更重要的，是动机、潜力与双向选择。",
        x: 26, y: 20,
        icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 48h40M18 47c0-15 8-27 14-27s14 12 14 27" fill="none"/><path d="M32 47V18m0 13-9-8m9 14 9-8" fill="none"/><circle cx="23" cy="23" r="4"/><circle cx="41" cy="29" r="4"/></svg>`
      },
      {
        en: "COMMERCE HARBOR",
        title: "业务港口",
        copy: "进入阿里国际站业务一线：从客户诊断、跨境解决方案到成交转化，理解结果如何从需求、判断与行动中真正发生。",
        x: 55, y: 82,
        icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 48c8-5 14 5 22 0s14 5 22 0" fill="none"/><path d="M31 15v28L17 38l14-23 16 23-16 5" fill="none"/></svg>`
      },
      {
        en: "PATTERN OBSERVATORY",
        title: "行业观测台",
        copy: "覆盖智能制造、3C 与工贸出海人才项目；3 个月交付 6 个 Offer，平均周期不超过 25 天，把零散信号沉淀为可复用的方法。",
        x: 87, y: 38,
        icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="34" cy="27" r="13" fill="none"/><path d="m43 36 9 9M26 39l-7 13m18-13 7 13M14 16h8m-4-4v8" fill="none"/></svg>`
      },
      {
        en: "AI WORKSHOP",
        title: "AI 产品工坊",
        copy: "从 Physical AI 创业公司的真实组织现场出发，独立完成 BUBU 与 NEXUS 两个可交互原型，把入职、知识与协作问题转化为产品。",
        x: 87, y: 69,
        icon: `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M16 48V26l16-10 16 10v22H16Z" fill="none"/><path d="M25 48V34h14v14M32 8v9m-5-5h10" fill="none"/></svg>`
      }
    ];

    const sceneLayer = document.createElement("div");
    sceneLayer.className = "world-places";
    sceneLayer.innerHTML = microScenes.map((scene, index) => `
      <button class="world-place" type="button" data-scene="${index}" style="--place-x:${scene.x}%;--place-y:${scene.y}%">
        <i>${scene.icon}</i><span><small>${scene.en}</small>${scene.title}</span>
      </button>`).join("");
    app.appendChild(sceneLayer);

    const stageResponse = document.createElement("div");
    stageResponse.className = "stage-response";
    stageResponse.setAttribute("aria-hidden", "true");
    stageResponse.innerHTML = `
      <div class="stage-response__scene stage-response__talent" data-response="0">
        <span class="stage-response__label">TALENT SIGNALS</span>
        <i class="radar-ring radar-ring--one"></i><i class="radar-ring radar-ring--two"></i><i class="radar-sweep"></i>
        <b style="--px:31%;--py:38%"></b><b style="--px:67%;--py:28%"></b><b style="--px:74%;--py:68%"></b>
      </div>
      <div class="stage-response__scene stage-response__harbor" data-response="1">
        <span class="stage-response__label">BUSINESS ROUTE</span>
        <svg viewBox="0 0 340 120" aria-hidden="true"><path d="M18 93C92 42 153 118 218 57S305 50 328 22"/><circle cx="18" cy="93" r="4"/><circle cx="218" cy="57" r="4"/><circle cx="328" cy="22" r="4"/></svg>
        <i class="harbor-boat"><span></span></i>
      </div>
      <div class="stage-response__scene stage-response__observatory" data-response="2">
        <span class="stage-response__label">INDUSTRY MAPPING</span>
        <svg viewBox="0 0 340 150" aria-hidden="true"><path d="M46 110 166 72 294 105M166 72 246 28"/><circle cx="46" cy="110" r="5"/><circle cx="166" cy="72" r="5"/><circle cx="294" cy="105" r="5"/><circle cx="246" cy="28" r="5"/></svg>
        <i class="signal-tower tower-a"></i><i class="signal-tower tower-b"></i><i class="signal-tower tower-c"></i>
      </div>
      <div class="stage-response__scene stage-response__workshop" data-response="3">
        <span class="stage-response__label">AI PRODUCT PROTOTYPES</span>
        <figure><img src="./assets/bubu-cover.png" alt=""><figcaption>BUBU</figcaption></figure>
        <figure><img src="./assets/nexus-cover.jpg" alt=""><figcaption>NEXUS</figcaption></figure>
      </div>`;
    app.appendChild(stageResponse);
    let responseTimer = 0;

    function activateStageResponse(index) {
      clearTimeout(responseTimer);
      stageResponse.dataset.active = String(index);
      stageResponse.classList.remove("is-active");
      requestAnimationFrame(() => stageResponse.classList.add("is-active"));
      responseTimer = window.setTimeout(() => {
        stageResponse.classList.remove("is-active");
      }, 3100);
    }

    sceneLayer.addEventListener("click", (event) => {
      const trigger = event.target.closest(".world-place");
      if (!trigger) return;
      const scene = microScenes[Number(trigger.dataset.scene)];
      discoveryNote.querySelector("small").textContent = scene.en;
      discoveryNote.querySelector("strong").textContent = scene.title;
      discoveryNote.querySelector("p").textContent = scene.copy;
      discoveryNote.classList.add("is-visible");
      activateStageResponse(Number(trigger.dataset.scene));
      runTo(app.clientWidth * scene.x / 100, app.clientHeight * scene.y / 100, `在${scene.title}发现一条线索`, "point");
    });
    app.classList.add("explore-open");

    exploreToggle.addEventListener("click", () => {
      app.classList.toggle("explore-open");
      exploreToggle.querySelector("span").textContent = app.classList.contains("explore-open")
        ? "EXPLORE · 收起彩蛋"
        : "EXPLORE · 探索彩蛋";
      discoveryNote.classList.remove("is-visible");
    });

    discoveryLayer.addEventListener("click", (event) => {
      const beacon = event.target.closest(".discovery-beacon");
      if (!beacon) return;
      const item = discoveries[Number(beacon.dataset.index)];
      discoveryNote.querySelector("small").textContent = item.en;
      discoveryNote.querySelector("strong").textContent = item.title;
      discoveryNote.querySelector("p").textContent = item.copy;
      discoveryNote.classList.add("is-visible");
      runTo(app.clientWidth * item.x / 100, app.clientHeight * item.y / 100, "发现一条职业线索", "celebrate");
    });

    discoveryNote.querySelector("button").addEventListener("click", () => {
      discoveryNote.classList.remove("is-visible");
    });

    let currentX = app.clientWidth * stageAnchors[0][0];
    let currentY = app.clientHeight * stageAnchors[0][1];
    let runnerAnimation = null;
    let captionTimer = 0;
    let lastStage = -1;

    function runnerTransform(x, y, lift = 0) {
      const scale = Math.max(.76, Math.min(1.06, .72 + y / app.clientHeight * .42));
      return `translate3d(${x}px, ${y - lift}px, 0) translate(-50%, -100%) scale(${scale})`;
    }

    function showArrival(text, mode = "wave") {
      const caption = runner.querySelector(".world-runner__caption");
      caption.textContent = text;
      runner.classList.add("show-caption");
      runner.classList.add("is-arriving");
      window.setTimeout(() => runner.classList.remove("is-arriving"), 520);
      runner.classList.remove("is-waving", "is-pointing", "is-celebrating");
      runner.classList.add(mode === "point" ? "is-pointing" : mode === "celebrate" ? "is-celebrating" : "is-waving");
      clearTimeout(captionTimer);
      captionTimer = setTimeout(() => {
        runner.classList.remove("show-caption");
        runner.classList.remove("is-waving", "is-pointing", "is-celebrating");
      }, 1800);
    }

    function ripple(x, y) {
      const mark = document.createElement("i");
      mark.className = "runner-ripple";
      mark.style.left = `${x}px`;
      mark.style.top = `${y}px`;
      app.appendChild(mark);
      setTimeout(() => mark.remove(), 850);
    }

    function runTo(x, y, arrivalText = "到这里看看", mode = "wave") {
      const maxX = app.clientWidth - 38;
      const maxY = app.clientHeight - 72;
      x = Math.max(42, Math.min(maxX, x));
      y = Math.max(120, Math.min(maxY, y));
      const dx = x - currentX;
      const dy = y - currentY;
      const distance = Math.hypot(dx, dy);
      if (distance < 10) {
        ripple(x, y);
        showArrival(arrivalText, mode);
        return;
      }
      runner.classList.toggle("is-left", dx < 0);
      runner.classList.add("is-running");
      runner.classList.remove("show-caption");
      runnerAnimation?.cancel();
      const duration = Math.max(560, Math.min(1350, distance * 2.15));
      const arc = Math.min(24, Math.max(8, distance * .065));
      runnerAnimation = runner.animate([
        { transform: runnerTransform(currentX, currentY, 0) },
        { transform: runnerTransform(currentX + dx * .5, currentY + dy * .5, arc), offset: .5 },
        { transform: runnerTransform(x, y, 0) }
      ], {
        duration,
        easing: "cubic-bezier(.33,.02,.2,1)",
        fill: "forwards"
      });
      currentX = x;
      currentY = y;
      runnerAnimation.onfinish = () => {
        runner.style.transform = runnerTransform(x, y);
        runnerAnimation.cancel();
        runnerAnimation = null;
        runner.classList.remove("is-running");
        ripple(x, y);
        showArrival(arrivalText, mode);
      };
    }

    projectDiorama.addEventListener("click", (event) => {
      const trigger = event.target.closest(".project-pendant");
      if (!trigger) return;
      const label = trigger.dataset.project;
      const hotspot = [...app.querySelectorAll(".hotspot")].find((item) => item.textContent.includes(label));
      const rect = app.getBoundingClientRect();
      const pointRect = hotspot?.getBoundingClientRect();
      const x = pointRect ? pointRect.left - rect.left + pointRect.width / 2 : app.clientWidth * (label === "BUBU" ? .42 : .72);
      const y = pointRect ? pointRect.bottom - rect.top + 24 : app.clientHeight * .62;
      runTo(x, y, `一起看看 ${label}`, "point");
      window.setTimeout(() => hotspot?.click(), 720);
    });

    function activeIndex() {
      return [...track.querySelectorAll("button")].findIndex((button) =>
        button.classList.contains("active")
      );
    }

    function updateJourneyUi(force = false) {
      const index = activeIndex();
      if (index < 0 || (!force && index === lastStage)) return;
      lastStage = index;
      const [label, title, scene] = stageCopy[index];
      app.dataset.stage = String(index);
      stageResponse.classList.remove("is-active");
      app.classList.toggle("is-project-stage", index === 5);
      if (index === 5) {
        discoveryNote.classList.remove("is-visible");
        startProjectPinning();
      }
      const card = document.querySelector(".chapter-card");
      if (card) {
        const sceneNode = card.querySelector(":scope > p");
        const titleNode = card.querySelector("h2");
        if (sceneNode) sceneNode.textContent = scene;
        if (titleNode) titleNode.textContent = title;
      }
      const [xRatio, yRatio] = stageAnchors[index];
      runTo(app.clientWidth * xRatio, app.clientHeight * yRatio, label, index === 5 ? "point" : "wave");
    }

    function enhanceContentPanels() {
      const aboutContent = [...app.querySelectorAll(".panel-content")].find((panel) =>
        panel.querySelector(".panel-index")?.textContent.includes("THE CONNECTOR")
      );
      if (aboutContent && !aboutContent.classList.contains("about-upgraded")) {
        aboutContent.classList.add("about-upgraded");
        const strip = document.createElement("section");
        strip.className = "about-profile-strip";
        strip.innerHTML = `
          <img src="./assets/zoey-portrait.png" alt="Zoey Zhao">
          <div><small>MY POSITIONING</small><b>${portfolioProfile.positioning}</b><p>People are the beginning. Better work is the destination.</p></div>
          <a href="${portfolioProfile.contact.resume}" download="Zoey-Zhao-Resume.pdf">${iconSet.download}<span>PDF 简历</span></a>`;
        aboutContent.querySelector(".panel-index")?.insertAdjacentElement("afterend", strip);
      }

      const archive = app.querySelector(".archive-panel");
      if (archive && !archive.classList.contains("profile-upgraded")) {
        archive.classList.add("profile-upgraded");
        const intro = archive.querySelector(".archive-intro");
        const snapshot = document.createElement("section");
        snapshot.className = "profile-snapshot";
        snapshot.innerHTML = `
          <img src="./assets/zoey-portrait.png" alt="Zoey Zhao">
          <div class="profile-snapshot__intro">
            <small>30 SECONDS · ZOEY AT A GLANCE</small>
            <h3>${portfolioProfile.positioning}</h3>
            <p>6 年人才与组织相关经验，经历中高端猎聘、阿里客户经营与 Physical AI 初创公司组织建设。公司首位正式员工，擅长把模糊组织问题转化为可运行产品。</p>
          </div>
          <div class="profile-snapshot__proof">${portfolioProfile.proof.map(([value, label]) => `<div><b>${value}</b><span>${label}</span></div>`).join("")}</div>
          <div class="profile-snapshot__actions">
            <a href="${portfolioProfile.contact.resume}" download="Zoey-Zhao-Resume.pdf">${iconSet.download}下载 PDF 简历</a>
            <button type="button">${iconSet.mail}联系 Zoey</button>
          </div>`;
        (intro || archive.firstElementChild)?.insertAdjacentElement("afterend", snapshot);
        snapshot.querySelector("button")?.addEventListener("click", openContact);

        archive.querySelectorAll(".archive-experience").forEach((item, index) => {
          item.dataset.order = String(index + 1).padStart(2, "0");
          item.classList.toggle("is-current-role", index === 3);
          item.insertAdjacentHTML("afterbegin", `<span class="experience-anchor">${iconSet.compass}<b>${String(index + 1).padStart(2, "0")}</b></span>`);
        });

        const originalProjectArea = archive.querySelector(".archive-projects");
        if (originalProjectArea) {
          originalProjectArea.classList.add("has-showcase");
          const originalButtons = [...originalProjectArea.querySelectorAll("button")];
          const showcase = document.createElement("div");
          showcase.className = "project-showcase-grid";
          showcase.innerHTML = Object.entries(projectStories).map(([name, project]) => `
            <article class="project-showcase-card" data-project="${name}">
              <figure><img src="${project.cover}" alt="${name} 项目首页"><figcaption><small>${project.eyebrow}</small><strong>${name}</strong></figcaption></figure>
              <div class="project-showcase-card__body">
                <p><b>CONTEXT</b>${project.context}</p>
                <p><b>ROLE</b>${project.role}</p>
                <p><b>IMPACT</b>${project.impact}</p>
                <div><button type="button">了解详情 <span>↗</span></button><a href="${project.url}" target="_blank" rel="noreferrer">体验项目</a></div>
              </div>
            </article>`).join("");
          originalProjectArea.appendChild(showcase);
          showcase.querySelectorAll("article").forEach((card, index) => {
            card.querySelector("button")?.addEventListener("click", () => originalButtons[index]?.click());
          });
        }
      }

      const projectContent = app.querySelector(".project-content");
      if (projectContent && !projectContent.classList.contains("case-upgraded")) {
        const heading = projectContent.querySelector("h2")?.textContent || "";
        const name = heading.includes("NEXUS") ? "NEXUS" : heading.includes("BUBU") ? "BUBU" : null;
        const project = name && projectStories[name];
        if (project) {
          projectContent.classList.add("case-upgraded");
          const story = document.createElement("section");
          story.className = "case-story";
          story.innerHTML = `
            <figure><img src="${project.cover}" alt="${name} 项目界面"><figcaption>${project.eyebrow}</figcaption></figure>
            <div class="case-story__grid">
              <article><small>01 · CONTEXT</small><h3>为什么做</h3><p>${project.context}</p></article>
              <article><small>02 · ROLE</small><h3>我的角色</h3><p>${project.role}</p></article>
              <article><small>03 · IMPACT</small><h3>完成了什么</h3><p>${project.impact}</p></article>
            </div>
            <aside><b>进入项目后重点看</b><p>${project.focus}</p></aside>`;
          const role = projectContent.querySelector(".project-role");
          (role || projectContent.lastElementChild)?.insertAdjacentElement("beforebegin", story);
        }
      }

      app.querySelectorAll(".mobile-menu").forEach((menu) => {
        if (menu.querySelector(".mobile-profile-actions")) return;
        const actions = document.createElement("div");
        actions.className = "mobile-profile-actions";
        actions.innerHTML = `<a href="${portfolioProfile.contact.resume}" download="Zoey-Zhao-Resume.pdf">${iconSet.download}PDF 简历</a><button type="button">${iconSet.mail}Contact</button>`;
        menu.appendChild(actions);
        actions.querySelector("button")?.addEventListener("click", openContact);
      });
    }

    runner.style.transform = runnerTransform(currentX, currentY);
    const observer = new MutationObserver(() => requestAnimationFrame(updateJourneyUi));
    observer.observe(track, { attributes: true, subtree: true, attributeFilter: ["class"] });
    const panelObserver = new MutationObserver(() => requestAnimationFrame(enhanceContentPanels));
    panelObserver.observe(app, { childList: true, subtree: true });
    enhanceContentPanels();

    app.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      if (event.target.closest(".chapter-card, .journey-nav, .hud-header, .panel-layer, .content-panel, .mobile-menu")) return;
      const worldClick = event.target.closest(".world, .hotspot");
      if (!worldClick) return;
      const rect = app.getBoundingClientRect();
      let x = event.clientX - rect.left;
      let y = event.clientY - rect.top;
      const hotspot = event.target.closest(".hotspot");
      if (hotspot) {
        const targetRect = hotspot.getBoundingClientRect();
        x = targetRect.left - rect.left + targetRect.width / 2;
        y = targetRect.top - rect.top + targetRect.height + 22;
      }
      runTo(x, y, hotspot ? "发现一段经历" : "从这里继续探索");
    }, true);

    let wheelAmount = 0;
    let wheelReset = 0;
    let wheelLocked = false;

    function move(direction) {
      if (wheelLocked || document.querySelector(".panel-layer")) return;
      const controls = nav.querySelectorAll(":scope > button");
      const target = direction > 0 ? controls[controls.length - 1] : controls[0];
      if (!target || target.disabled) return;
      wheelLocked = true;
      target.click();
      setTimeout(() => { wheelLocked = false; }, 960);
    }

    window.addEventListener("wheel", (event) => {
      if (event.target.closest(".content-panel, .panel-layer, .mobile-menu")) return;
      if (Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
      event.preventDefault();
      wheelAmount += event.deltaY;
      clearTimeout(wheelReset);
      wheelReset = setTimeout(() => { wheelAmount = 0; }, 180);
      if (Math.abs(wheelAmount) < 38) return;
      move(wheelAmount > 0 ? 1 : -1);
      wheelAmount = 0;
    }, { passive: false });

    let touchY = null;
    window.addEventListener("touchstart", (event) => {
      if (event.target.closest(".content-panel, .panel-layer")) return;
      touchY = event.touches[0]?.clientY ?? null;
    }, { passive: true });
    window.addEventListener("touchend", (event) => {
      if (touchY === null || event.target.closest(".content-panel, .panel-layer")) return;
      const endY = event.changedTouches[0]?.clientY ?? touchY;
      const distance = touchY - endY;
      touchY = null;
      if (Math.abs(distance) > 48) move(distance > 0 ? 1 : -1);
    }, { passive: true });

    window.addEventListener("resize", () => {
      const index = Math.max(0, activeIndex());
      const [xRatio, yRatio] = stageAnchors[index];
      currentX = app.clientWidth * xRatio;
      currentY = app.clientHeight * yRatio;
      runner.style.transform = runnerTransform(currentX, currentY);
    }, { passive: true });

    requestAnimationFrame(() => updateJourneyUi(true));
  }
})();

import {
  experiences,
  featuredProjects,
  languages,
  metrics,
  profile,
  projectWall,
  skills,
  videoSlots
} from "./data.js";

const root = document.getElementById("root");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const list = (items) => items.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

root.innerHTML = `
  <header class="site-header" aria-label="Primary">
    <a class="brand" href="#top" aria-label="回到顶部">WJYQ</a>
    <nav>
      <a href="#work">精选项目</a>
      <a href="#videos">作品合集</a>
      <a href="#contact">联系我</a>
    </nav>
  </header>

  <main id="top">
    <section class="hero section">
      <p class="eyebrow">Portfolio 2026</p>
      <h1>${escapeHtml(profile.name)}</h1>
      <p class="hero-title">${escapeHtml(profile.title)}</p>
      <p class="hero-intro">${escapeHtml(profile.intro)}</p>
      <div class="hero-actions" aria-label="页面快捷入口">
        <a class="button primary" href="#work">精选项目</a>
        <a class="button secondary" href="${profile.portfolioUrl}" target="_blank" rel="noreferrer">作品合集</a>
        <a class="button secondary" href="#contact">联系我</a>
      </div>
    </section>

    <section class="metrics section compact" aria-label="关键数字">
      ${metrics
        .map(
          (item) => `
            <article class="metric">
              <strong>${escapeHtml(item.value)}</strong>
              <span>${escapeHtml(item.label)}</span>
            </article>
          `
        )
        .join("")}
    </section>

    <section class="section split" id="experience">
      <div>
        <p class="eyebrow">Experience</p>
        <h2>把创意判断落到可交付的制作流程里。</h2>
      </div>
      <div class="timeline">
        ${experiences
          .map(
            (item) => `
              <article class="experience-card">
                <div class="card-heading">
                  <span>${escapeHtml(item.period)}</span>
                  <h3>${escapeHtml(item.company)}</h3>
                  <p>${escapeHtml(item.role)}</p>
                </div>
                <p>${escapeHtml(item.description)}</p>
                <ul>${list(item.highlights)}</ul>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section" id="work">
      <div class="section-heading">
        <p class="eyebrow">Selected Work</p>
        <h2>精选项目</h2>
        <p>围绕游戏广告、PV、品牌营销与 AI 视频生产，展示策划、执行和协同能力。</p>
      </div>
      <div class="project-list">
        ${featuredProjects
          .map(
            (project) => `
              <article class="project-card ${project.accent}">
                <div class="project-copy">
                  <span>${escapeHtml(project.label)}</span>
                  <h3>${escapeHtml(project.title)}</h3>
                  <p>${escapeHtml(project.summary)}</p>
                  <ul>${list(project.details)}</ul>
                </div>
                <div class="project-media" aria-label="${escapeHtml(project.title)} 封面">
                  <img src="${project.image}" alt="${escapeHtml(project.title)} 项目封面" />
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="section wall-section">
      <div class="section-heading narrow">
        <p class="eyebrow">Project Wall</p>
        <h2>参与项目长廊</h2>
      </div>
      <div class="project-wall" aria-label="参与项目列表">
        ${projectWall.map((project) => `<span>${escapeHtml(project)}</span>`).join("")}
      </div>
    </section>

    <section class="section" id="videos">
      <div class="section-heading">
        <p class="eyebrow">Video Slots</p>
        <h2>视频作品区</h2>
        <p>以下位置已预留，后续补充链接或视频后即可直接展示。</p>
      </div>
      <div class="video-grid">
        ${videoSlots
          .map(
            (slot) => {
              const isLocalVideo = slot.href && slot.href.endsWith(".mp4");
              return `
              <article class="video-card">
                <div class="video-placeholder">
                  ${
                    isLocalVideo
                      ? `<video controls preload="metadata" src="${slot.href}" aria-label="${escapeHtml(slot.title)}"></video>`
                      : `<span>${escapeHtml(slot.category)}</span>`
                  }
                </div>
                <h3>${escapeHtml(slot.title)}</h3>
                <p>${escapeHtml(slot.description)}</p>
                <span class="status">${escapeHtml(slot.status)}</span>
                ${
                  slot.href
                    ? `<a class="video-link" href="${slot.href}" target="_blank" rel="noreferrer">打开作品</a>`
                    : ""
                }
              </article>
            `;
            }
          )
          .join("")}
      </div>
    </section>

    <section class="section capability">
      <div class="section-heading">
        <p class="eyebrow">Capability</p>
        <h2>能力与工具</h2>
      </div>
      <div class="skill-cloud" aria-label="能力与工具列表">
        ${skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}
      </div>
      <div class="language-row">
        ${languages.map((language) => `<p>${escapeHtml(language)}</p>`).join("")}
      </div>
    </section>

    <section class="section contact" id="contact">
      <p class="eyebrow">Contact</p>
      <h2>欢迎联系我。</h2>
      <div class="contact-grid">
        <a href="tel:${profile.phone}">
          <span>电话</span>
          ${escapeHtml(profile.phone)}
        </a>
        <a href="mailto:${profile.email}">
          <span>邮箱</span>
          ${escapeHtml(profile.email)}
        </a>
        <a href="${profile.resume}" download>
          <span>PDF 简历</span>
          下载简历
        </a>
        <a href="${profile.portfolioUrl}" target="_blank" rel="noreferrer">
          <span>作品合集</span>
          提取码 ${escapeHtml(profile.portfolioCode)}
        </a>
      </div>
    </section>
  </main>
`;

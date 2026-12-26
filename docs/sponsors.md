---
title: "Sponsors & Integration Partners"
description: "Transparent open-source sponsorship tiers and official integration partnerships funding docmd, aiplug, embed-lite, and lite-audit."
titleAppend: true
noStyle: true
keywords:
  - "docmd sponsors"
  - "open source sponsorship"
  - "integration partners"
  - "developer tools sponsorship"
components:
  meta: true
  favicon: true
  scripts: false
  css: false
  theme: false
customHead: |
  <script>(function(){try{var p=new URLSearchParams(location.search).get('theme');var s=localStorage.getItem('docmd-theme');var d=(p==='light'||p==='dark')?p:(s?s:(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));document.documentElement.setAttribute('data-theme',d);}catch(e){}})();</script>
  <link rel="stylesheet" href="/assets/css/style.css">
  <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
  <link rel="manifest" href="/assets/manifest.json">
  <meta property="og:site_name" content="docmd">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
---

<header class="site-header" id="site-header">
  <div class="container site-header-inner">
    <div class="nav-left">
      <a href="/" class="nav-logo" aria-label="docmd home">
        <img src="/assets/images/docmd-logo-dark.png" alt="docmd" class="nav-logo-img logo-light" width="77" height="23"><img src="/assets/images/docmd-logo-light.png" alt="docmd" class="nav-logo-img logo-dark" width="77" height="23">
      </a>
      <a href="https://docs.docmd.io/release-notes/0-11-0" class="nav-version-badge" translate="no" aria-label="Release notes v0.11.0">v0.11.0</a>
    </div>

    <nav class="nav-center" aria-label="Primary navigation">
      <a href="https://docs.docmd.io/" class="nav-link" data-i18n="nav.docs">Docs</a>
      <a href="/plugins/" class="nav-link" data-i18n="nav.plugins">Plugins</a>
      <div class="nav-flyout-wrap" id="nav-ecosystem-wrap">
        <button type="button" class="nav-link nav-flyout-trigger" id="nav-ecosystem-btn" aria-expanded="false">
          <span data-i18n="nav.ecosystem">Ecosystem</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="nav-flyout" id="nav-ecosystem-menu" role="menu">
          <div class="nav-flyout-grid">
            <a href="https://docs.docmd.io/search/" class="nav-flyout-item">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.search">docmd Search</strong>
                <small data-i18n="nav.searchDesc">Offline vector &amp; BM25 search engine</small>
              </span>
            </a>
            <a href="https://docs.docmd.io/assistant/" class="nav-flyout-item">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.assistant">docmd Assistant</strong>
                <small data-i18n="nav.assistantDesc">Grounded RAG via Ollama or KMS BYOK</small>
              </span>
            </a>
            <a href="https://live.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.editor">Live Editor</strong>
                <small data-i18n="nav.editorDesc">Test Markdown &amp; containers in browser</small>
              </span>
            </a>
            <a href="https://cloud.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.cloud">Cloud Relay</strong>
                <small data-i18n="nav.cloudDesc">Encrypted BYOK relay for static hosts</small>
              </span>
            </a>
          </div>
          <div class="nav-flyout-foot">
            <span class="nav-flyout-foot-label" data-i18n="nav.libraries">Core libraries</span>
            <div class="nav-flyout-libs">
              <a href="https://docs.docmd.io/lite-template/" target="_blank" rel="noopener" translate="no">lite-template</a>
              <a href="https://docs.docmd.io/lite-matter/" target="_blank" rel="noopener" translate="no">lite-matter</a>
              <a href="https://docs.docmd.io/lite-hl/" target="_blank" rel="noopener" translate="no">lite-hl</a>
              <a href="https://docs.docmd.io/lite-mdx/" target="_blank" rel="noopener" translate="no">lite-mdx</a>
              <a href="https://docs.docmd.io/lite-audit/" target="_blank" rel="noopener" translate="no">lite-audit</a>
              <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
              <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
            </div>
          </div>
        </div>
      </div>
      <a href="/#benchmarks" class="nav-link" data-i18n="nav.compare">Benchmarks</a>
      <a href="/sponsors/" class="nav-link active" data-i18n="nav.sponsor">Sponsor</a>
    </nav>

    <div class="nav-right">
      <a href="https://github.com/docmd-io/docmd" class="icon-btn" aria-label="GitHub repository" target="_blank" rel="noopener">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
      </a>
      <div class="lang-switcher" id="lang-switcher">
        <button class="icon-btn" id="lang-toggle" type="button" aria-label="Switch language">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 -960 960 960" fill="currentColor" aria-hidden="true"><path d="m603-202-34 97q-4 11-14 18t-22 7q-20 0-32.5-16.5T496-133l152-402q5-11 15-18t22-7h30q12 0 22 7t15 18l152 403q8 19-4 35.5T868-80q-13 0-22.5-7T831-106l-34-96H603ZM362-401 188-228q-11 11-27.5 11.5T132-228q-11-11-11-28t11-28l174-174q-35-35-63.5-80T190-640h84q20 39 40 68t48 58q33-33 68.5-92.5T484-720H80q-17 0-28.5-11.5T40-760q0-17 11.5-28.5T80-800h240v-40q0-17 11.5-28.5T360-880q17 0 28.5 11.5T400-840v40h240q17 0 28.5 11.5T680-760q0 17-11.5 28.5T640-720h-76q-21 72-63 148t-83 116l96 98-30 82-122-125Zm266 129h144l-72-204-72 204Z"/></svg>
        </button>
        <div class="lang-dropdown" id="lang-dropdown">
          <a class="lang-option active" href="/" data-lang="en">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 60 30" aria-hidden="true"><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30m0-30L0 30"/><path stroke="#C8102E" stroke-width="4" d="m0 0 60 30m0-30L0 30"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#C8102E" stroke-width="6" d="M30 0v30M0 15h60"/></svg>
            English
          </a>
          <a class="lang-option" href="/de/" data-lang="de">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 5 3" aria-hidden="true"><rect width="5" height="3" fill="#000"/><rect width="5" height="2" y="1" fill="#D00"/><rect width="5" height="1" y="2" fill="#FFCE00"/></svg>
            Deutsch
          </a>
          <a class="lang-option" href="/zh/" data-lang="zh">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 30 20" aria-hidden="true"><path fill="#de2910" d="M0 0h30v20H0z"/><path fill="#ffde00" d="M6 2 4.4 6.8 8.6 3.8H3.4l4.2 3L6 2zm6 1-1.3 2 .8-2.3h1.1L12 4.3l.6-1.3zm3 2-1.3 2 .8-2.3h1.1L15 6.3l.6-1.3zm1 4-1.3 2 .8-2.3h1.1L16 10.3l.6-1.3zm-2 3-1.3 2 .8-2.3h1.1L14 13.3l.6-1.3z"/></svg>
            中文
          </a>
          <a class="lang-option" href="/es/" data-lang="es">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 750 500" aria-hidden="true"><rect width="750" height="500" fill="#c60b1e"/><rect width="750" height="250" y="125" fill="#ffc400"/></svg>
            Español
          </a>
          <a class="lang-option" href="/ja/" data-lang="ja">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 900 600" aria-hidden="true"><rect width="900" height="600" fill="#fff"/><circle cx="450" cy="300" r="180" fill="#bc002d"/></svg>
            日本語
          </a>
          <a class="lang-option" href="/fr/" data-lang="fr">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002395"/><rect width="1" height="2" x="1" fill="#fff"/><rect width="1" height="2" x="2" fill="#ed2939"/></svg>
            Français
          </a>
          <a class="lang-option" href="/ru/" data-lang="ru">
            <svg class="lang-flag" width="16" height="12" viewBox="0 0 9 6" aria-hidden="true"><rect width="9" height="6" fill="#fff"/><rect width="9" height="4" y="2" fill="#0039a6"/><rect width="9" height="2" y="4" fill="#d52b1e"/></svg>
            Русский
          </a>
        </div>
      </div>
      <button class="icon-btn" id="theme-toggle" type="button" aria-label="Toggle colour theme">
        <span class="theme-icon"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg></span>
      </button>
      <a href="https://cloud.docmd.io/" class="nav-cloud-link" target="_blank" rel="noopener" data-i18n="nav.cloudShort">Sign up</a>
      <a href="https://docs.docmd.io/getting-started/quick-start" class="nav-cta-btn" data-i18n="hero.cta">Get started</a>
      <button class="nav-dropdown-toggle" type="button" aria-label="Open menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      </button>
    </div>
  </div>

  <div class="nav-dropdown-menu">
    <a href="https://docs.docmd.io/" class="nav-link" data-i18n="nav.docs">Docs</a>
    <a href="/plugins/" class="nav-link" data-i18n="nav.plugins">Plugins</a>
    <a href="https://docs.docmd.io/search/" class="nav-link" data-i18n="nav.search">docmd Search</a>
    <a href="https://docs.docmd.io/assistant/" class="nav-link" data-i18n="nav.assistant">docmd Assistant</a>
    <a href="/#benchmarks" class="nav-link" data-i18n="nav.compare">Benchmarks</a>
    <a href="/sponsors/" class="nav-link active" data-i18n="nav.sponsor">Sponsor</a>
    <span class="nav-divider"></span>
    <a href="https://live.docmd.io" class="nav-link" data-i18n="nav.editor" target="_blank" rel="noopener">Live Editor</a>
    <a href="https://cloud.docmd.io/" class="nav-link" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">Sign up for Cloud Relay</a>
  </div>
</header>

<main class="sp-page">
  <!-- HERO -->
  <section class="sp-hero">
    <div class="container">
      <div class="sp-hero-inner">
        <span class="sp-eyebrow">Independent Open Source · MIT Licence</span>
        <h1 class="sp-title">Sponsors &amp; Integration Partners</h1>
        <p class="sp-lead">
          <code>docmd</code> and its standalone libraries (<code>aiplug</code>, <code>embed-lite</code>, <code>lite-audit</code>, <code>docmd-search</code>) are independent, zero-telemetry, and MIT-licensed forever. Transparent corporate sponsorships and official integration partnerships fund ongoing maintenance without lock-in or VC pressure.
        </p>
        <div class="sp-hero-actions">
          <a href="#tiers" class="btn-solid">View sponsorship tiers</a>
          <a href="mailto:hi@docmd.io?subject=docmd%20Integration%20Partnership%20Inquiry" class="sp-btn-outline">Partner via direct invoice</a>
          <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="text-arrow">GitHub Sponsors</a>
        </div>
      </div>

      <div class="sp-metrics">
        <div class="sp-metric">
          <strong class="sp-metric-val">2,600+</strong>
          <span class="sp-metric-label">GitHub stars across core</span>
        </div>
        <div class="sp-metric">
          <strong class="sp-metric-val">800K+</strong>
          <span class="sp-metric-label">Ecosystem npm downloads (~100K/mo)</span>
        </div>
        <div class="sp-metric">
          <strong class="sp-metric-val">4 properties</strong>
          <span class="sp-metric-label">docmd.io · docs · live · cloud</span>
        </div>
        <div class="sp-metric">
          <strong class="sp-metric-val">100% MIT</strong>
          <span class="sp-metric-label">Vendor-neutral, zero hosting lock-in</span>
        </div>
      </div>
    </div>
  </section>

  <!-- ACTIVE PARTNERS & SPONSORS -->
  <section class="sp-section sp-section--band" aria-label="Current partners and sponsors">
    <div class="container">
      <div class="sp-section-head">
        <div>
          <span class="sp-kicker">Ecosystem Backing</span>
          <h2 class="section-h2">Official Integration Partners &amp; Sponsors</h2>
        </div>
        <a href="mailto:hi@docmd.io?subject=docmd%20Sponsorship%20Slot" class="text-arrow">Claim a founding slot</a>
      </div>

      <div class="sp-showcase-group">
        <h3 class="sp-group-label">Official Integration Partners</h3>
        <div class="sp-partner-grid" id="partners-showcase">
          <a href="mailto:hi@docmd.io?subject=Official%20Hosting%20Integration%20Partner%20-%20docmd" class="sp-slot-card sp-slot-card--partner">
            <span class="sp-slot-badge">Founding slot open · Hosting &amp; Edge</span>
            <strong>Official Deploy Partner</strong>
            <p>First-class target inside <code>docmd deploy</code>, featured deployment guide on <code>docs.docmd.io</code>, and a co-authored tutorial on the blog.</p>
          </a>
          <a href="mailto:hi@docmd.io?subject=Official%20AI%20%26%20Search%20Integration%20Partner%20-%20docmd" class="sp-slot-card sp-slot-card--partner">
            <span class="sp-slot-badge">Founding slot open · AI &amp; Search</span>
            <strong>Official Inference or Embeddings Partner</strong>
            <p>Maintained provider preset inside <code>aiplug</code>, <code>embed-lite</code>, and <code>cloud.docmd.io</code> onboarding, plus a featured benchmark guide.</p>
          </a>
        </div>
      </div>

      <div class="sp-showcase-group">
        <h3 class="sp-group-label">Gold &amp; Silver Sponsors</h3>
        <div class="sp-corp-grid" id="corporate-sponsors-grid">
          <a href="#tiers" class="sp-slot-card">
            <span class="sp-slot-badge">Gold slot open</span>
            <strong>Gold Sponsor</strong>
            <p>Prominent logo across <code>docmd.io</code>, <code>docs.docmd.io</code>, <code>live.docmd.io</code>, and every GitHub Release.</p>
          </a>
          <a href="#tiers" class="sp-slot-card">
            <span class="sp-slot-badge">Silver slot open</span>
            <strong>Silver Sponsor</strong>
            <p>Company logo and link across <code>docmd.io</code>, <code>docs.docmd.io</code>, and root ecosystem READMEs.</p>
          </a>
          <a href="mailto:hi@docmd.io?subject=Direct%20Invoice%20Sponsorship%20-%20docmd" class="sp-slot-card">
            <span class="sp-slot-badge">Direct invoice or GitHub</span>
            <strong>Claim your company slot</strong>
            <p>Monthly card or annual corporate invoice (2 months free). Listed equally alongside GitHub Sponsors.</p>
          </a>
        </div>
      </div>

      <div class="sp-showcase-group" id="backers-section">
        <h3 class="sp-group-label">Individual Supporters &amp; Backers</h3>
        <div class="sponsors-grid" id="individual-backers-grid"></div>
      </div>
    </div>
  </section>

  <!-- TRANSPARENT PUBLIC TIERS -->
  <section class="sp-section" id="tiers" aria-label="Sponsorship tiers">
    <div class="container">
      <div class="sp-section-head">
        <div>
          <span class="sp-kicker">Transparent Pricing</span>
          <h2 class="section-h2">Corporate &amp; Partnership Tiers</h2>
          <p class="sp-sub">Every tier is available via direct corporate invoice (monthly or annual with 2 months free) or GitHub Sponsors.</p>
        </div>
      </div>

      <div class="sp-tiers-grid">
        <!-- Silver -->
        <article class="sp-tier">
          <div class="sp-tier-top">
            <span class="sp-tier-tag">Visibility</span>
            <h3>Silver Sponsor</h3>
            <div class="sp-tier-price"><strong>$250</strong><span>/ month</span></div>
            <p class="sp-tier-desc">For teams running production docs on <code>docmd</code> who want sustained maintenance and brand presence.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Company logo and link on <code>docmd.io</code> and <code>docmd.io/sponsors/</code></li>
            <li>Logo placement in <code>docs.docmd.io</code></li>
            <li>Logo in root READMEs (<code>docmd</code>, <code>aiplug</code>, <code>embed-lite</code>, <code>lite-audit</code>)</li>
            <li>Direct invoice or GitHub Sponsors billing</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Silver%20Sponsor%20(%24250%2Fmo)%20-%20docmd" class="sp-btn-outline">Invoice / Email</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>

        <!-- Gold -->
        <article class="sp-tier">
          <div class="sp-tier-top">
            <span class="sp-tier-tag">Ecosystem Reach</span>
            <h3>Gold Sponsor</h3>
            <div class="sp-tier-price"><strong>$750</strong><span>/ month</span></div>
            <p class="sp-tier-desc">For developer-tool companies seeking prominent, high-intent placement across every docmd web property.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Everything in Silver with prominent large-format logo placement</li>
            <li>Featured sponsor card on <code>docs.docmd.io</code> and <code>live.docmd.io</code></li>
            <li>Release-note sponsor credit on every <code>docmd</code> GitHub Release</li>
            <li>Annual billing option: <code>$7,500 / year</code> (2 months free)</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Gold%20Sponsor%20(%24750%2Fmo)%20-%20docmd" class="sp-btn-outline">Invoice / Email</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>

        <!-- Official Integration Partner -->
        <article class="sp-tier sp-tier--featured">
          <div class="sp-tier-top">
            <span class="sp-tier-tag sp-tier-tag--accent">Recommended · Limited Slots</span>
            <h3>Integration Partner</h3>
            <div class="sp-tier-price"><strong>$1,500</strong><span>/ month</span></div>
            <p class="sp-tier-desc">For hosting, AI inference, embedding, analytics, and auth platforms wanting a first-class native integration.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Everything in Gold across all web properties and repositories</li>
            <li><strong>First-class official integration</strong> built and maintained in <code>docmd deploy</code>, <code>aiplug</code>, <code>embed-lite</code>, <code>cloud.docmd.io</code>, or <code>@docmd/plugin-*</code></li>
            <li>Featured recommended provider placement in CLI and Cloud onboarding</li>
            <li>Co-authored evergreen technical guide published on <code>docs.docmd.io/blog/</code></li>
            <li>Annual billing option: <code>$15,000 / year</code> (2 months free)</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Official%20Integration%20Partner%20(%241%2C500%2Fmo)%20-%20docmd" class="btn-solid">Start partnership</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>
      </div>

      <!-- Custom / Individual Bars -->
      <div class="sp-dual-bars">
        <div class="sp-bar-card">
          <div>
            <h3>Founding Partner &amp; Custom Co-Sponsorship</h3>
            <p>Need a bespoke multi-repo integration, dedicated feature co-sponsorship (such as <code>docmd Bridge</code> for MkDocs migration), or an exclusive category partnership?</p>
          </div>
          <a href="mailto:hi@docmd.io?subject=Custom%20Partnership%20Inquiry%20-%20docmd" class="sp-btn-outline">Talk to the founder</a>
        </div>

        <div class="sp-bar-card">
          <div>
            <h3>Individual Backers &amp; Supporters</h3>
            <p>Support independent open-source development via GitHub Sponsors: <strong>$5/mo Backer</strong>, <strong>$25/mo Supporter</strong>, or one-time boosts (<code>$25</code>, <code>$100</code>, <code>$1,000</code>).</p>
          </div>
          <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-btn-outline">Sponsor on GitHub</a>
        </div>
      </div>
    </div>
  </section>

  <!-- 4 INTEGRATION SURFACES -->
  <section class="sp-section sp-section--band" aria-label="Integration partnership surfaces">
    <div class="container">
      <div class="sp-section-head">
        <div>
          <span class="sp-kicker">Built Vendor-Neutral</span>
          <h2 class="section-h2">Four Surfaces Built for Integration Partners</h2>
          <p class="sp-sub">Because <code>docmd</code> does not compete with hosting providers or model vendors, partners integrate directly where developers configure production stacks.</p>
        </div>
      </div>

      <div class="sp-surfaces-grid">
        <div class="sp-surface-card">
          <span class="sp-surface-num">01</span>
          <h3>Hosting &amp; Edge Platforms</h3>
          <p>First-class target inside <code>npx @docmd/core deploy</code>, dedicated deployment guide on <code>docs.docmd.io/deployment/</code>, and one-click starter templates.</p>
          <span class="sp-surface-pkg">Target: @docmd/deployer</span>
        </div>
        <div class="sp-surface-card">
          <span class="sp-surface-num">02</span>
          <h3>AI Inference &amp; Gateways</h3>
          <p>Official curated provider preset inside <code>aiplug</code> (434+ official endpoints) and featured BYOK onboarding inside <code>cloud.docmd.io</code> and <code>docmd-assistant</code>.</p>
          <span class="sp-surface-pkg">Target: aiplug · cloud.docmd.io</span>
        </div>
        <div class="sp-surface-card">
          <span class="sp-surface-num">03</span>
          <h3>Embeddings &amp; Search Engines</h3>
          <p>First-class embedding or retrieval provider inside <code>embed-lite</code> and <code>docmd-search</code> with verified benchmarks and example configs.</p>
          <span class="sp-surface-pkg">Target: embed-lite · docmd-search</span>
        </div>
        <div class="sp-surface-card">
          <span class="sp-surface-num">04</span>
          <h3>Analytics, Auth &amp; DevTools</h3>
          <p>Maintained zero-bloat provider preset inside <code>@docmd/plugin-analytics</code> or dedicated official plugins with full documentation and live demos.</p>
          <span class="sp-surface-pkg">Target: @docmd/plugin-*</span>
        </div>
      </div>
    </div>
  </section>

  <!-- FAQ -->
  <section class="sp-section" aria-label="Sponsorship FAQ">
    <div class="container">
      <div class="faq-split">
        <div class="faq-intro">
          <h2 class="section-h2">Sponsorship FAQ.</h2>
          <p>Straight answers for DevRel, Engineering, and Finance teams.</p>
          <a href="mailto:hi@docmd.io?subject=docmd%20Sponsorship%20Question" class="text-arrow">Email hi@docmd.io</a>
        </div>

        <div class="faq-list">
          <details class="faq-item">
            <summary>Can we pay by direct invoice instead of GitHub Sponsors?</summary>
            <div class="faq-answer">Yes. Most corporate sponsors and integration partners pay via direct invoice (card or bank wire, monthly or annual). Email <a href="mailto:hi@docmd.io">hi@docmd.io</a> with your billing entity details and we will issue an invoice within 24 hours.</div>
          </details>
          <details class="faq-item">
            <summary>Are non-GitHub sponsors listed on this page and READMEs?</summary>
            <div class="faq-answer">Yes. Every Silver, Gold, and Integration Partner is displayed equally across <code>docmd.io</code>, <code>docs.docmd.io</code>, and GitHub READMEs regardless of whether you pay via invoice or GitHub Sponsors.</div>
          </details>
          <details class="faq-item">
            <summary>How does an Official Integration Partnership work in practice?</summary>
            <div class="faq-answer">Once onboarded, we design and ship your native integration (typically within 1 to 2 weeks), add automated CI tests so it stays healthy across releases, feature it in docs and onboarding, and publish a co-authored technical guide on <code>docs.docmd.io/blog/</code>.</div>
          </details>
          <details class="faq-item">
            <summary>Does sponsorship affect docmd's MIT licence or zero-telemetry guarantee?</summary>
            <div class="faq-answer">Never. Core <code>docmd</code>, its engines, and official libraries remain MIT-licensed with strict zero-telemetry defaults. Partner integrations are always clean, opt-in, and well-documented.</div>
          </details>
          <details class="faq-item">
            <summary>Can we cancel or adjust our sponsorship tier?</summary>
            <div class="faq-answer">Monthly sponsorships can be upgraded, downgraded, or cancelled at any time before the next billing cycle. Annual partnerships lock in pricing and placement for 12 months with 2 months free.</div>
          </details>
        </div>
      </div>
    </div>
  </section>
</main>

<footer class="footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="/" class="nav-logo" aria-label="docmd">
          <img src="/assets/images/docmd-logo-dark.png" alt="docmd" class="nav-logo-img logo-light" width="77" height="23"><img src="/assets/images/docmd-logo-light.png" alt="docmd" class="nav-logo-img logo-dark" width="77" height="23">
        </a>
        <p class="footer-tagline" data-i18n="footer.tagline">Documentation for humans and AI agents.</p>
        <div class="footer-socials">
          <a href="https://github.com/docmd-io/docmd" target="_blank" rel="noopener" aria-label="GitHub">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <a href="https://www.npmjs.com/package/@docmd/core" target="_blank" rel="noopener" aria-label="npm">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h18v18H3z"/><path d="M7 7h10v10h-3v-7h-4v7H7z"/></svg>
          </a>
          <a href="https://x.com/docmd_io" target="_blank" rel="noopener" aria-label="X">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg>
          </a>
          <a href="/sponsors/" aria-label="Sponsor">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
          </a>
        </div>
      </div>

      <div class="footer-grid">
        <div class="footer-col">
          <h4 data-i18n="footer.col.gettingStarted">Documentation</h4>
          <a href="https://docs.docmd.io/getting-started/quick-start" data-i18n="footer.quickstart">Quick start</a>
          <a href="https://docs.docmd.io/configuration/zero-config" data-i18n="footer.zeroconfig">Zero-config</a>
          <a href="https://docs.docmd.io/configuration/overview" data-i18n="footer.configuration">Configuration</a>
          <a href="https://docs.docmd.io/configuration/workspaces" data-i18n="footer.workspaces">Workspaces</a>
          <a href="https://docs.docmd.io/configuration/versioning" data-i18n="footer.versioning">Versioning</a>
          <a href="https://docs.docmd.io/configuration/localisation" data-i18n="footer.localisation">Localisation &amp; RTL</a>
        </div>

        <div class="footer-col">
          <h4 data-i18n="footer.col.products">Ecosystem</h4>
          <a href="https://docs.docmd.io/reference/cli-commands" data-i18n="footer.cli">CLI reference</a>
          <a href="https://docs.docmd.io/search/" data-i18n="footer.search">docmd Search</a>
          <a href="https://docs.docmd.io/assistant/" data-i18n="footer.assistant">docmd Assistant</a>
          <a href="/plugins/" data-i18n="footer.plugins">Plugins</a>
          <a href="https://live.docmd.io" target="_blank" rel="noopener" data-i18n="footer.liveEditor">Live Playground</a>
          <a href="https://cloud.docmd.io" target="_blank" rel="noopener" data-i18n="footer.cloud">docmd Cloud</a>
        </div>

        <div class="footer-col">
          <h4 data-i18n="footer.col.authoring">Authoring &amp; AI</h4>
          <a href="https://docs.docmd.io/content/containers/" data-i18n="footer.containers">UI containers</a>
          <a href="https://docs.docmd.io/content/mdx" data-i18n="footer.mdx">MDX components</a>
          <a href="https://docs.docmd.io/plugins/openapi" data-i18n="footer.openapi">OpenAPI specs</a>
          <a href="https://docs.docmd.io/plugins/llms" data-i18n="footer.llms">llms.txt feeds</a>
          <a href="https://docs.docmd.io/reference/mcp-server" data-i18n="footer.mcp">MCP server</a>
          <a href="https://docs.docmd.io/plugins/okf" data-i18n="footer.okf">OKF graph</a>
        </div>

        <div class="footer-col">
          <h4 data-i18n="footer.col.libraries">Libraries</h4>
          <a href="https://docs.docmd.io/lite-template/" target="_blank" rel="noopener" translate="no">lite-template</a>
          <a href="https://docs.docmd.io/lite-matter/" target="_blank" rel="noopener" translate="no">lite-matter</a>
          <a href="https://docs.docmd.io/lite-hl/" target="_blank" rel="noopener" translate="no">lite-hl</a>
          <a href="https://docs.docmd.io/lite-mdx/" target="_blank" rel="noopener" translate="no">lite-mdx</a>
          <a href="https://docs.docmd.io/lite-audit/" target="_blank" rel="noopener" translate="no">lite-audit</a>
          <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
          <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
        </div>

        <div class="footer-col">
          <h4 data-i18n="footer.col.community">Project</h4>
          <a href="https://docs.docmd.io/comparison" data-i18n="footer.comparison">Comparison</a>
          <a href="https://docs.docmd.io/migration/overview" data-i18n="footer.migrateAll">Migration guides</a>
          <a href="https://docs.docmd.io/release-notes/0-11-0" data-i18n="footer.releases">Release notes</a>
          <a href="/sponsors/" data-i18n="footer.sponsor">Sponsors</a>
          <a href="https://github.com/orgs/docmd-io/discussions" target="_blank" rel="noopener" data-i18n="footer.discussions">Discussions</a>
          <a href="/privacy/" data-i18n="footer.privacy">Privacy</a>
          <a href="/terms/" data-i18n="footer.terms">Terms</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 docmd · <span data-i18n="footer.license">MIT Licence.</span></span>
      <div class="footer-dogfood">
        <span data-i18n="footer.builtWith">Built with docmd</span>
        <span aria-hidden="true">·</span>
        <a href="https://docmd.io/llms.txt" translate="no">llms.txt</a>
        <span aria-hidden="true">·</span>
        <a href="https://docmd.io/llms-full.txt" translate="no">llms-full.txt</a>
        <span aria-hidden="true">·</span>
        <a href="https://docmd.io/okf/okf.yaml" translate="no">okf.yaml</a>
        <span aria-hidden="true">·</span>
        <a href="https://docmd.io/sitemap.xml" translate="no">sitemap.xml</a>
      </div>
    </div>
  </div>
</footer>
<script src="/assets/js/script.js"></script>

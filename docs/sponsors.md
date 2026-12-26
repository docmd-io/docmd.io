---
title: "Sponsors & Integration Partners"
description: "Transparent MIT open-source sponsorship tiers and official integration partnerships for docmd, aiplug, embed-lite, and lite-audit."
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

    <nav class="nav-center" aria-label="Primary">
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
                <small data-i18n="nav.searchDesc">Offline vector &amp; BM25 search</small>
              </span>
            </a>
            <a href="https://docs.docmd.io/assistant/" class="nav-flyout-item">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.assistant">docmd Assistant</strong>
                <small data-i18n="nav.assistantDesc">Grounded RAG via Ollama or BYOK</small>
              </span>
            </a>
            <a href="https://live.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.editor">Live Editor</strong>
                <small data-i18n="nav.editorDesc">Test Markdown in the browser</small>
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
            <span class="nav-flyout-foot-label" data-i18n="nav.libraries">Libraries</span>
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
      <a href="/#migrate" class="nav-link" data-i18n="nav.migrate">Migrate</a>
      <a href="/sponsors/" class="nav-link active" data-i18n="nav.sponsor">Sponsors</a>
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
    <a href="/#migrate" class="nav-link" data-i18n="nav.migrate">Migrate</a>
    <a href="/sponsors/" class="nav-link active" data-i18n="nav.sponsor">Sponsors</a>
    <span class="nav-divider"></span>
    <a href="https://live.docmd.io" class="nav-link" data-i18n="nav.editor" target="_blank" rel="noopener">Live Editor</a>
    <a href="https://cloud.docmd.io/" class="nav-link" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">Sign up for Cloud Relay</a>
  </div>
</header>

<main>
  <!-- 1. HERO (matches /plugins/ .mp-hero rhythm) -->
  <header class="mp-hero sp-hero-band">
    <div class="container">
      <div class="sp-hero-copy">
        <h1>Sponsors &amp; Partners.<br><span class="display-sub">Independent, MIT forever.</span></h1>
        <p class="mp-hero-lead">
          <code>docmd</code>, <code>aiplug</code>, <code>embed-lite</code>, and <code>lite-audit</code> stay zero-telemetry and vendor-neutral. Corporate sponsors and official integration partners fund ongoing development directly.
        </p>
        <div class="sp-meta-strip">
          <span><strong>2,600+</strong> GitHub stars</span>
          <span aria-hidden="true">·</span>
          <span><strong>800K+</strong> npm downloads (~100K/mo)</span>
          <span aria-hidden="true">·</span>
          <span><strong>4</strong> live web properties</span>
          <span aria-hidden="true">·</span>
          <span><strong>100% MIT</strong></span>
        </div>
        <div class="sp-hero-actions">
          <a href="mailto:hi@docmd.io?subject=docmd%20Sponsorship%20%2F%20Integration%20Partnership" class="btn-solid">Partner via invoice</a>
          <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="text-arrow">GitHub Sponsors</a>
        </div>
      </div>
    </div>
  </header>

  <!-- 2. THREE DIRECT TIERS -->
  <section class="section-block sp-tiers-section" id="tiers" aria-label="Sponsorship tiers">
    <div class="container">
      <div class="sp-tiers-grid">
        <article class="sp-tier">
          <div class="sp-tier-top">
            <h3>Silver Sponsor</h3>
            <div class="sp-tier-price"><strong>$250</strong><span>/ month</span></div>
            <p class="sp-tier-desc">Brand visibility across core properties for teams running on docmd.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Logo and link on docmd.io and docs.docmd.io</li>
            <li>Logo in root READMEs (docmd, aiplug, embed-lite, lite-audit)</li>
            <li>Monthly or annual invoice ($2,500/yr, 2 months free)</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Silver%20Sponsor%20(%24250%2Fmo)%20-%20docmd" class="sp-btn-outline">Request invoice</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>

        <article class="sp-tier">
          <div class="sp-tier-top">
            <h3>Gold Sponsor</h3>
            <div class="sp-tier-price"><strong>$750</strong><span>/ month</span></div>
            <p class="sp-tier-desc">Prominent placement across every docmd site and release announcement.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Large-format logo across docmd.io, docs.docmd.io, and live.docmd.io</li>
            <li>Featured sponsor credit on every docmd GitHub Release</li>
            <li>Monthly or annual invoice ($7,500/yr, 2 months free)</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Gold%20Sponsor%20(%24750%2Fmo)%20-%20docmd" class="sp-btn-outline">Request invoice</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>

        <article class="sp-tier sp-tier--featured">
          <div class="sp-tier-top">
            <h3>Integration Partner</h3>
            <div class="sp-tier-price"><strong>$1,500</strong><span>/ month</span></div>
            <p class="sp-tier-desc">First-class native integration for hosting, AI inference, embeddings, analytics, or auth platforms.</p>
          </div>
          <ul class="sp-tier-list">
            <li>Everything in Gold across all sites and repositories</li>
            <li>Maintained native integration in <code>docmd deploy</code>, <code>aiplug</code>, <code>embed-lite</code>, cloud.docmd.io, or official plugins</li>
            <li>Featured onboarding preset and co-authored guide on the blog</li>
            <li>Monthly or annual invoice ($15,000/yr, 2 months free)</li>
          </ul>
          <div class="sp-tier-actions">
            <a href="mailto:hi@docmd.io?subject=Official%20Integration%20Partner%20(%241%2C500%2Fmo)%20-%20docmd" class="btn-solid">Start partnership</a>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="sp-tier-gh">GitHub Sponsors</a>
          </div>
        </article>
      </div>

      <div class="sp-footnote-bar">
        <span><strong>Individual backers:</strong> Support from $5/mo or one-time boosts on <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener">GitHub Sponsors</a>.</span>
        <span><strong>Custom scope or feature co-sponsorship?</strong> <a href="mailto:hi@docmd.io?subject=Custom%20Partnership%20-%20docmd">hi@docmd.io</a></span>
      </div>
    </div>
  </section>

  <!-- 3. CURRENT PARTNERS & BACKERS + COMPACT FAQ (matches homepage section 7) -->
  <section class="section-block" aria-label="Current sponsors and FAQ">
    <div class="container">
      <div class="sp-backing-row">
        <div class="sp-backing-col">
          <div class="sponsors-head">
            <h3>Official Integration Partners &amp; Corporate Sponsors</h3>
            <a href="mailto:hi@docmd.io?subject=Claim%20Founding%20Partner%20Slot%20-%20docmd" class="text-arrow">Claim founding slot</a>
          </div>
          <div class="sp-live-list" id="partners-showcase">
            <p class="sp-empty-note">Founding slots open for Hosting, AI Inference, Embeddings, Analytics, and Auth partners. Listed equally for both direct invoice and GitHub Sponsors.</p>
          </div>
        </div>
        <div class="sp-backing-col">
          <div class="sponsors-head">
            <h3>Individual Backers</h3>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="text-arrow">Back on GitHub</a>
          </div>
          <div class="sponsors-grid" id="individual-backers-grid"></div>
        </div>
      </div>

      <div class="faq-split">
        <div class="faq-intro">
          <h2 class="section-h2">Common questions.</h2>
          <p>Direct answers for DevRel, Engineering, and Finance teams.</p>
          <a href="mailto:hi@docmd.io?subject=docmd%20Sponsorship%20Question" class="text-arrow">Email hi@docmd.io</a>
        </div>

        <div class="faq-list">
          <details class="faq-item">
            <summary>Can we pay via direct invoice instead of GitHub Sponsors?</summary>
            <div class="faq-answer">Yes. Most companies pay by card or bank invoice (monthly or annual with 2 months free). Email <a href="mailto:hi@docmd.io">hi@docmd.io</a> with your billing details and we will issue an invoice within 24 hours.</div>
          </details>
          <details class="faq-item">
            <summary>Are non-GitHub sponsors listed equally on this page and READMEs?</summary>
            <div class="faq-answer">Yes. Direct-invoice Integration Partners and corporate sponsors appear in the exact same placements across <code>docmd.io</code>, <code>docs.docmd.io</code>, and GitHub READMEs.</div>
          </details>
          <details class="faq-item">
            <summary>How quickly is an official integration built and shipped?</summary>
            <div class="faq-answer">Typically within 1 to 2 weeks of onboarding, complete with CI tests, docs, and a co-authored guide on <code>docs.docmd.io/blog/</code>.</div>
          </details>
          <details class="faq-item">
            <summary>Does sponsorship affect docmd's MIT licence or zero-telemetry stance?</summary>
            <div class="faq-answer">Never. Core <code>docmd</code> and its standalone libraries remain MIT-licensed with zero telemetry. Partner integrations are always clean and opt-in.</div>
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

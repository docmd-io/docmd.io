---
title: "Iconify Icons plugin for docmd"
description: "Over 200,000+ open-source icons in docmd containers."
titleAppend: false
noStyle: true
keywords:
  - "docmd"
  - "plugin"
  - "iconify icons"
  - "icons"
  - "iconify"
  - "svg"
  - "containers"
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
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
---

<header class="site-header" id="site-header">
  <div class="container site-header-inner">
    <div class="nav-left">
      <a href="/" class="nav-logo" aria-label="docmd home">
        <span class="nav-logo-icon" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
        </span>
        <span class="nav-logo-word" translate="no">docmd</span>
      </a>
      <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" class="nav-version-badge" translate="no" aria-label="docmd v0.10.3-beta release notes">v0.10.3-beta</a>
    </div>

    <nav class="nav-center" aria-label="Main navigation">
      <div class="nav-flyout-wrap" id="nav-ecosystem-wrap">
        <button type="button" class="nav-link nav-flyout-trigger" id="nav-ecosystem-btn" aria-expanded="false">
          <span data-i18n="nav.ecosystem">Ecosystem</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="nav-flyout" id="nav-ecosystem-menu" role="menu">
          <div class="nav-flyout-grid">
            <a href="https://docs.docmd.io/search/" class="nav-flyout-item">
              <span class="nav-flyout-icon nav-flyout-icon--search" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.search">docmd Search</strong>
                <small data-i18n="nav.searchDesc">Offline semantic vector &amp; keyword search</small>
              </span>
            </a>
            <a href="https://docs.docmd.io/assistant/" class="nav-flyout-item">
              <span class="nav-flyout-icon nav-flyout-icon--assistant" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.assistant">docmd Assistant</strong>
                <small data-i18n="nav.assistantDesc">Grounded BYOK &amp; local Ollama AI assistant</small>
              </span>
            </a>
            <a href="https://live.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon nav-flyout-icon--live" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.editor">Live Editor</strong>
                <small data-i18n="nav.editorDesc">Interactive Markdown sandbox in the browser</small>
              </span>
            </a>
            <a href="https://cloud.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon nav-flyout-icon--cloud" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.cloud">docmd Cloud</strong>
                <small data-i18n="nav.cloudDesc">KMS-encrypted BYOK relay for static hosts</small>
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
              <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
              <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
            </div>
          </div>
        </div>
      </div>
      <a href="/plugins/" class="nav-link active active-plugins" data-i18n="nav.plugins">Plugins</a>
      <a href="https://docs.docmd.io/" class="nav-link" data-i18n="nav.docs">Docs</a>
      <a href="/#compare" class="nav-link" data-i18n="nav.compare">Compare</a>
    </nav>

    <div class="nav-right">
      <a href="https://github.com/docmd-io/docmd" class="icon-btn" aria-label="GitHub repository" target="_blank" rel="noopener">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
      </a>
      <div class="lang-switcher" id="lang-switcher">
        <button class="icon-btn" id="lang-toggle" type="button" aria-label="Switch language">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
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
      <a href="https://cloud.docmd.io/#early-access" class="nav-cloud-btn" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">Join Cloud Access</a>
      <button class="nav-dropdown-toggle" type="button" aria-label="Open menu">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
      </button>
    </div>
  </div>

  <div class="nav-dropdown-menu">
    <a href="https://docs.docmd.io/search/" class="nav-link" data-i18n="nav.search">docmd Search</a>
    <a href="https://docs.docmd.io/assistant/" class="nav-link" data-i18n="nav.assistant">docmd Assistant</a>
    <a href="/plugins/" class="nav-link" data-i18n="nav.plugins">Plugins</a>
    <a href="https://live.docmd.io" class="nav-link" data-i18n="nav.editor" target="_blank" rel="noopener">Live Editor</a>
    <a href="https://cloud.docmd.io" class="nav-link" data-i18n="nav.cloud" target="_blank" rel="noopener">docmd Cloud</a>
    <span class="nav-divider"></span>
    <a href="https://docs.docmd.io/" class="nav-link" data-i18n="nav.docs">Docs</a>
    <a href="/#compare" class="nav-link" data-i18n="nav.compare">Compare</a>
    <a href="https://docs.docmd.io/supporting-libraries/" class="nav-link" data-i18n="nav.libraries">Libraries</a>
    <a href="https://cloud.docmd.io/#early-access" class="nav-link" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">Join Cloud Access</a>
  </div>
</header>

<main>
<section class="mp-detail">
  <div class="container">
    <a href="/plugins/" class="mp-detail-back">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
      <span data-i18n="marketplace.detail.allPlugins">All plugins</span>
    </a>
    <div class="mp-detail-hero">
      <div class="mp-detail-hero-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg></div>
      <div>
        <h1 data-i18n="marketplace.plugin.iconify.name">Iconify Icons</h1>
        <p data-i18n="marketplace.plugin.iconify.tagline">Over 200,000+ open-source icons in docmd containers.</p>
        <div class="mp-detail-meta">
          
          <span class="mp-tag"><code>@docmd/plugin-iconify</code></span>
        </div>
      </div>
    </div>

    <div class="mp-detail-body">
      <div>
        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.overview">Overview</h2>
          <p data-i18n="marketplace.plugin.iconify.desc">Integrate over 200,000+ vector icons from popular icon sets including Material Design, Carbon, Tabler, FontAwesome, Lucide, and Solar. Inlines SVGs at build time for optimal performance.</p>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.installation">Installation</h2>
          <pre class="mp-code" id="install-iconify"><code><span class="tok-cmd">docmd add iconify</span></code></pre>
<button class="btn-secondary mp-copy-btn" data-copy-target="install-iconify" type="button">
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
  <span data-i18n="marketplace.detail.copy">Copy</span>
</button>
          <p class="hero-sub" style="font-size:0.85rem;">Install via the <code>docmd</code> CLI, then enable under <code>plugins.iconify</code> in <code>docmd.config.json</code>.</p>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.permissions">Permissions</h2>
          <p data-i18n="marketplace.detail.permissionsDesc">Runtime behaviour of this plugin during a build:</p>
          <table class="mp-perm-table">
            <thead><tr><th data-i18n="marketplace.perm.capability">Capability</th><th data-i18n="marketplace.perm.used">Used</th></tr></thead>
            <tbody>
      <tr><td data-i18n="marketplace.perm.readsProject">Reads project files</td><td><span class="mp-perm-yes" data-i18n="marketplace.perm.yes">Yes</span></td></tr>
      <tr><td data-i18n="marketplace.perm.writesSite">Writes to site/</td><td><span class="mp-perm-no" data-i18n="marketplace.perm.no">No</span></td></tr>
      <tr><td data-i18n="marketplace.perm.network">Network requests</td><td><span class="mp-perm-yes" data-i18n="marketplace.perm.yes">Yes</span></td></tr>
      <tr><td data-i18n="marketplace.perm.subprocess">Runs subprocess</td><td><span class="mp-perm-no" data-i18n="marketplace.perm.no">No</span></td></tr>
            </tbody>
          </table>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.capabilities">Capabilities</h2>
          <p data-i18n="marketplace.detail.capabilitiesDesc">docmd hooks this plugin registers:</p>
          <p><code>markdown</code> <code>init</code> <code>doctor</code></p>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.tags">Tags</h2>
          <div class="mp-card-tags"><span class="mp-tag">icons</span><span class="mp-tag">iconify</span><span class="mp-tag">svg</span><span class="mp-tag">containers</span></div>
        </div>

        <div class="mp-related">
          <h2 data-i18n="marketplace.detail.otherPlugins">Other plugins</h2>
          <div class="mp-related-grid">
    <a class="mp-card" href="/plugins/search/">
      <div class="mp-card-head">
        <div class="mp-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
        <div>
          <h3 class="mp-card-title" data-i18n="marketplace.plugin.search.name">Search</h3>
        </div>
      </div>
      <p class="mp-card-desc" data-i18n="marketplace.plugin.search.tagline">Full-text search with MiniSearch, built at compile time.</p>
    </a>
    <a class="mp-card" href="/plugins/mdx/">
      <div class="mp-card-head">
        <div class="mp-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></div>
        <div>
          <h3 class="mp-card-title" data-i18n="marketplace.plugin.mdx.name">MDX Components</h3>
        </div>
      </div>
      <p class="mp-card-desc" data-i18n="marketplace.plugin.mdx.tagline">Interactive MDX and JSX components with zero client overhead.</p>
    </a>
    <a class="mp-card" href="/plugins/ai/">
      <div class="mp-card-head">
        <div class="mp-card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg></div>
        <div>
          <h3 class="mp-card-title" data-i18n="marketplace.plugin.ai.name">AI Chat</h3>
        </div>
      </div>
      <p class="mp-card-desc" data-i18n="marketplace.plugin.ai.tagline">Interactive AI chat grounded in your docs.</p>
    </a>
          </div>
        </div>
      </div>

      <aside class="mp-detail-aside">
        <h3 data-i18n="marketplace.detail.package">Package</h3>
        <dl>
          <dt data-i18n="marketplace.detail.name">Name</dt><dd><code>@docmd/plugin-iconify</code></dd>
          <dt data-i18n="marketplace.detail.version">Version</dt><dd>v0.10.3</dd>
          <dt data-i18n="marketplace.detail.kind">Kind</dt><dd><span data-i18n="marketplace.filter.installable">Installable</span></dd>
        </dl>
        <div class="mp-btn-row">
          <a class="btn-primary mp-detail-btn" href="https://github.com/docmd-io/docmd/tree/main/packages/plugins/iconify" target="_blank" rel="noopener">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            <span data-i18n="marketplace.detail.source">Source</span>
          </a>
          <a class="btn-secondary mp-detail-btn" href="https://www.npmjs.com/package/@docmd/plugin-iconify" target="_blank" rel="noopener">npm</a>
        </div>
      </aside>
    </div>
  </div>
</section>
</main>
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-col">
        <h4 data-i18n="footer.col.gettingStarted">Getting started</h4>
        <a href="https://docs.docmd.io/getting-started/quick-start" data-i18n="footer.quickstart">Quick start</a>
        <a href="https://docs.docmd.io/configuration/zero-config" data-i18n="footer.zeroconfig">Zero-config</a>
        <a href="https://docs.docmd.io/configuration/overview" data-i18n="footer.configuration">Configuration</a>
        <a href="https://docs.docmd.io/configuration/workspaces" data-i18n="footer.workspaces">Workspaces</a>
        <a href="https://docs.docmd.io/configuration/versioning" data-i18n="footer.versioning">Versioning</a>
        <a href="https://docs.docmd.io/configuration/localisation" data-i18n="footer.localisation">Localisation &amp; RTL</a>
        <a href="/#compare" data-i18n="footer.comparison">Comparison</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.col.products">Products</h4>
        <a href="https://docs.docmd.io/reference/cli-commands" data-i18n="footer.cli">docmd CLI</a>
        <a href="https://docs.docmd.io/search/" data-i18n="footer.search">docmd Search</a>
        <a href="https://docs.docmd.io/assistant/" data-i18n="footer.assistant">docmd Assistant</a>
        <a href="/plugins/" data-i18n="footer.plugins">Plugin Marketplace</a>
        <a href="https://live.docmd.io" target="_blank" rel="noopener" data-i18n="footer.liveEditor">Live Editor</a>
        <a href="https://cloud.docmd.io" target="_blank" rel="noopener" data-i18n="footer.cloud">docmd Cloud</a>
        <a href="https://github.com/docmd-io/docmd-skills" target="_blank" rel="noopener" data-i18n="footer.skills">Agent Skills</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.col.authoring">Authoring</h4>
        <a href="https://docs.docmd.io/content/syntax/" data-i18n="footer.syntax">Markdown syntax</a>
        <a href="https://docs.docmd.io/content/containers/" data-i18n="footer.containers">UI containers</a>
        <a href="https://docs.docmd.io/content/mdx" data-i18n="footer.mdx">MDX components</a>
        <a href="https://docs.docmd.io/plugins/mermaid" data-i18n="footer.mermaid">Mermaid diagrams</a>
        <a href="https://docs.docmd.io/plugins/openapi" data-i18n="footer.openapi">OpenAPI specs</a>
        <a href="https://docs.docmd.io/plugins/threads" data-i18n="footer.threads">Threads review</a>
        <a href="https://docs.docmd.io/theming/templates" data-i18n="footer.theming">Themes &amp; templates</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.col.aiDeploy">AI &amp; deployment</h4>
        <a href="https://docs.docmd.io/plugins/llms" data-i18n="footer.llms">llms.txt feeds</a>
        <a href="https://docs.docmd.io/reference/mcp-server" data-i18n="footer.mcp">MCP server</a>
        <a href="https://docs.docmd.io/plugins/okf" data-i18n="footer.okf">OKF knowledge graph</a>
        <a href="https://docs.docmd.io/deployment/docmd-serve" data-i18n="footer.serve">Production server</a>
        <a href="https://docs.docmd.io/deployment/docker" data-i18n="footer.docker">Docker image</a>
        <a href="https://docs.docmd.io/migration/docusaurus" data-i18n="footer.migrateDocusaurus">Migrate Docusaurus</a>
        <a href="https://docs.docmd.io/migration/overview" data-i18n="footer.migrateAll">VitePress &amp; MkDocs</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.col.libraries">Libraries</h4>
        <a href="https://docs.docmd.io/supporting-libraries/" data-i18n="footer.libOverview">Overview</a>
        <a href="https://docs.docmd.io/lite-template/" target="_blank" rel="noopener" translate="no">lite-template</a>
        <a href="https://docs.docmd.io/lite-matter/" target="_blank" rel="noopener" translate="no">lite-matter</a>
        <a href="https://docs.docmd.io/lite-hl/" target="_blank" rel="noopener" translate="no">lite-hl</a>
        <a href="https://docs.docmd.io/lite-mdx/" target="_blank" rel="noopener" translate="no">lite-mdx</a>
        <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
        <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.col.community">Community</h4>
        <a href="https://github.com/docmd-io/docmd" target="_blank" rel="noopener">GitHub</a>
        <a href="https://github.com/orgs/docmd-io/discussions" target="_blank" rel="noopener" data-i18n="footer.discussions">Discussions</a>
        <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" data-i18n="footer.sponsor">Sponsor</a>
        <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" data-i18n="footer.releases">Release notes</a>
        <a href="/privacy/" data-i18n="footer.privacy">Privacy policy</a>
        <a href="/terms/" data-i18n="footer.terms">Terms of service</a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="footer-bottom-left">
        <a href="/" class="nav-logo nav-logo--sm" aria-label="docmd">
          <span class="nav-logo-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
          </span>
          <span class="nav-logo-word" translate="no">docmd</span>
        </a>
      </div>
      <div class="footer-bottom-center">
        <span>© 2026 docmd.io.</span>
        <span data-i18n="footer.license">MIT Licence.</span>
      </div>
      <div class="footer-bottom-right">
        <a href="https://github.com/docmd-io/docmd" target="_blank" rel="noopener" aria-label="GitHub">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
        </a>
        <a href="https://www.npmjs.com/package/@docmd/core" target="_blank" rel="noopener" aria-label="npm">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h18v18H3z"/><path d="M7 7h10v10h-3v-7h-4v7H7z"/></svg>
        </a>
        <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" aria-label="Sponsor">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
        </a>
      </div>
    </div>
  </div>
</footer>
<script src="/assets/js/script.js"></script>

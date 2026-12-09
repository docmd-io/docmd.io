---
title: "docmd Plugins — Built-in Markdown Docs Capabilities & CLI Extensions"
description: "Official docmd plugins for offline vector search, AI assistant, llms.txt, OKF graph, OpenAPI, MDX, Mermaid, KaTeX, PWA, and inline threads. MIT licensed."
titleAppend: false
noStyle: true
keywords:
  - "docmd plugins"
  - "markdown documentation plugins"
  - "offline semantic search docs"
  - "llms.txt generator"
  - "openapi documentation"
  - "mdx documentation"
  - "mermaid markdown"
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
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="docmd">
  <meta property="og:url" content="https://docmd.io/plugins/">
  <meta property="og:title" content="docmd Plugins — Built-in Markdown Docs Capabilities & CLI Extensions">
  <meta property="og:description" content="Official docmd plugins for offline vector search, AI assistant, llms.txt, OKF graph, OpenAPI, MDX, Mermaid, KaTeX, PWA, and inline threads. MIT licensed.">
  <meta property="og:image" content="https://docmd.io/assets/images/preview.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="docmd Plugins — Built-in Markdown Docs Capabilities & CLI Extensions">
  <meta name="twitter:description" content="Official docmd plugins for offline vector search, AI assistant, llms.txt, OKF graph, OpenAPI, MDX, Mermaid, KaTeX, PWA, and inline threads. MIT licensed.">
  <meta name="twitter:image" content="https://docmd.io/assets/images/preview.webp">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"CollectionPage","name":"docmd Plugins — Built-in Markdown Docs Capabilities & CLI Extensions","url":"https://docmd.io/plugins/","description":"Official docmd plugins for offline vector search, AI assistant, llms.txt, OKF graph, OpenAPI, MDX, Mermaid, KaTeX, PWA, and inline threads. MIT licensed.","mainEntity":{"@type":"ItemList","numberOfItems":16,"itemListElement":[{"@type":"ListItem","position":1,"name":"Search","url":"https://docmd.io/plugins/search/"},{"@type":"ListItem","position":2,"name":"MDX Components","url":"https://docmd.io/plugins/mdx/"},{"@type":"ListItem","position":3,"name":"AI Chat","url":"https://docmd.io/plugins/ai/"},{"@type":"ListItem","position":4,"name":"OpenAPI","url":"https://docmd.io/plugins/openapi/"},{"@type":"ListItem","position":5,"name":"Playground","url":"https://docmd.io/plugins/playground/"},{"@type":"ListItem","position":6,"name":"Mermaid","url":"https://docmd.io/plugins/mermaid/"},{"@type":"ListItem","position":7,"name":"Git","url":"https://docmd.io/plugins/git/"},{"@type":"ListItem","position":8,"name":"SEO","url":"https://docmd.io/plugins/seo/"},{"@type":"ListItem","position":9,"name":"Sitemap","url":"https://docmd.io/plugins/sitemap/"},{"@type":"ListItem","position":10,"name":"Analytics","url":"https://docmd.io/plugins/analytics/"},{"@type":"ListItem","position":11,"name":"LLMs","url":"https://docmd.io/plugins/llms/"},{"@type":"ListItem","position":12,"name":"OKF","url":"https://docmd.io/plugins/okf/"},{"@type":"ListItem","position":13,"name":"Iconify Icons","url":"https://docmd.io/plugins/iconify/"},{"@type":"ListItem","position":14,"name":"Math","url":"https://docmd.io/plugins/math/"},{"@type":"ListItem","position":15,"name":"PWA","url":"https://docmd.io/plugins/pwa/"},{"@type":"ListItem","position":16,"name":"Threads","url":"https://docmd.io/plugins/threads/"}]}}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
---

<header class="site-header" id="site-header">
  <div class="container site-header-inner">
    <div class="nav-left">
      <a href="/" class="nav-logo" aria-label="docmd home">
        <span class="nav-logo-icon" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
        </span>
        <span class="nav-logo-word" translate="no">docmd</span>
      </a>
      <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" class="nav-version-badge" translate="no" aria-label="Release notes v0.10.3-beta.0">v0.10.3-beta.0</a>
    </div>

    <nav class="nav-center" aria-label="Primary">
      <a href="https://docs.docmd.io/" class="nav-link" data-i18n="nav.docs">Docs</a>
      <a href="/plugins/" class="nav-link active active-plugins" data-i18n="nav.plugins">Plugins</a>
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
                <strong data-i18n="nav.editor">Live Playground</strong>
                <small data-i18n="nav.editorDesc">Test Markdown &amp; containers in browser</small>
              </span>
            </a>
            <a href="https://cloud.docmd.io" class="nav-flyout-item" target="_blank" rel="noopener">
              <span class="nav-flyout-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>
              </span>
              <span>
                <strong data-i18n="nav.cloud">docmd Cloud</strong>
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
              <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
              <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
            </div>
          </div>
        </div>
      </div>
      <a href="/#benchmarks" class="nav-link" data-i18n="nav.compare">Benchmarks</a>
      <a href="/#migrate" class="nav-link" data-i18n="nav.migrate">Migrate</a>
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
      <a href="https://cloud.docmd.io/#early-access" class="nav-cloud-link" target="_blank" rel="noopener" data-i18n="nav.cloudShort">Cloud</a>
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
    <span class="nav-divider"></span>
    <a href="https://live.docmd.io" class="nav-link" data-i18n="nav.editor" target="_blank" rel="noopener">Live Playground</a>
    <a href="https://cloud.docmd.io/#early-access" class="nav-link" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">docmd Cloud</a>
  </div>
</header>

<main>
<header class="mp-hero">
  <div class="container mp-hero-grid">
    <div class="mp-hero-copy">
      <h1 data-i18n-html="marketplace.title">Built-in capabilities.<br><span class="display-sub">One-command extensions.</span></h1>
      <p class="mp-hero-lead" data-i18n="marketplace.sub">Core features ship inside docmd with 0 KB unused overhead; optional CLI add-ons register in seconds.</p>
    </div>

    <div class="mp-terminal-card arch-cell--dots">
      <div class="mp-term-bar">
        <span class="mp-term-label" data-i18n="marketplace.terminal.title">Quick-add CLI</span>
        <span class="mp-term-hint" id="mp-term-hint" data-i18n="marketplace.terminal.hint">Hover an add-on to preview</span>
      </div>
      <button type="button" class="cmd-pill cmd-pill--wide" id="mp-quick-cmd" onclick="copyCmd(this)" data-cmd="npx @docmd/core add math pwa threads" aria-label="Copy CLI add command">
        <span class="cmd-prompt" aria-hidden="true">$</span>
        <span class="cmd-text" id="mp-quick-cmd-text" translate="no">npx @docmd/core add math pwa threads</span>
        <span class="copy-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        </span>
      </button>
      <div class="mp-term-foot">
        <code translate="no">data/plugins.json</code>
        <a class="text-arrow" href="https://github.com/docmd-io/docmd.io/issues/new?template=submit-plugin.yml" target="_blank" rel="noopener" data-i18n="marketplace.submitPlugin">Submit a plugin</a>
      </div>
    </div>
  </div>
</header>

<section class="mp-registry-section" aria-label="Extensions catalogue">
  <div class="container">
    <div class="mp-toolbar">
      <div class="mp-toolbar-row">
        <div class="mp-search">
          <label for="mp-search-input" class="sr-only">Filter extensions</label>
          <span class="mp-search-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </span>
          <input id="mp-search-input" type="search" placeholder="Filter extensions by name, hook, or capability…" data-i18n-placeholder="marketplace.search.placeholder"/>
          <kbd class="mp-kbd" aria-hidden="true">/</kbd>
        </div>

        <div class="mp-seg-group" role="group" aria-label="Filter by delivery mode">
          <button type="button" class="mp-seg-btn is-active" data-kind-filter="all" aria-pressed="true"><span data-i18n="marketplace.filter.all">All</span></button>
          <button type="button" class="mp-seg-btn" data-kind-filter="builtin" aria-pressed="false"><span data-i18n="marketplace.filter.coreTab">Core built-ins</span></button>
          <button type="button" class="mp-seg-btn" data-kind-filter="installable" aria-pressed="false"><span data-i18n="marketplace.filter.addonTab">CLI add-ons</span></button>
        </div>

        <div class="mp-toolbar-meta">
          <button id="mp-clear" class="mp-clear" type="button" aria-hidden="true" tabindex="-1" data-i18n="marketplace.filter.clear">Reset</button>
          <span class="mp-showing"><span data-i18n="marketplace.filter.showing">Showing</span> <strong id="mp-count">16</strong></span>
        </div>
      </div>

      <div class="mp-cat-row" role="group" aria-label="Filter by capability category">
        <button type="button" class="mp-cat-pill is-active" data-cat-filter="all" aria-pressed="true" data-i18n="marketplace.cat.all">All capabilities</button>
        <button type="button" class="mp-cat-pill" data-cat-filter="ai-search" aria-pressed="false" data-i18n="marketplace.cat.aiSearch">Search &amp; AI</button>
        <button type="button" class="mp-cat-pill" data-cat-filter="authoring" aria-pressed="false" data-i18n="marketplace.cat.authoring">Authoring &amp; UI</button>
        <button type="button" class="mp-cat-pill" data-cat-filter="specs" aria-pressed="false" data-i18n="marketplace.cat.specs">APIs &amp; Diagrams</button>
        <button type="button" class="mp-cat-pill" data-cat-filter="delivery" aria-pressed="false" data-i18n="marketplace.cat.delivery">SEO &amp; Offline</button>
        <button type="button" class="mp-cat-pill" data-cat-filter="workflow" aria-pressed="false" data-i18n="marketplace.cat.workflow">Git &amp; Review</button>
      </div>
    </div>

    <div class="mp-grid" id="mp-grid">
      <article class="mp-card" data-slug="search" data-name="Search" data-desc="Full-text search with MiniSearch, built at compile time." data-kind="builtin" data-cat="ai-search" data-tags="search,index,client-side" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/search/" data-i18n="marketplace.plugin.search.name">Search</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.search.tagline">Full-text search with MiniSearch, built at compile time.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">init</span><span class="mp-hook-chip" translate="no">body</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-search</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="mdx" data-name="MDX Components" data-desc="Interactive MDX and JSX components with zero client overhead." data-kind="builtin" data-cat="authoring" data-tags="mdx,jsx,components,interactive" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/mdx/" data-i18n="marketplace.plugin.mdx.name">MDX Components</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.mdx.tagline">Interactive MDX and JSX components with zero client overhead.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">build</span><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">doctor</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-mdx</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="ai" data-name="AI Chat" data-desc="Interactive AI chat grounded in your docs." data-kind="builtin" data-cat="ai-search" data-tags="chat,ai,rag" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/ai/" data-i18n="marketplace.plugin.ai.name">AI Chat</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.ai.tagline">Interactive AI chat grounded in your docs.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">init</span><span class="mp-hook-chip" translate="no">body</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-ai</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="openapi" data-name="OpenAPI" data-desc="Render OpenAPI 3 and Swagger specs as browsable docs." data-kind="builtin" data-cat="specs" data-tags="api,openapi,swagger" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/openapi/" data-i18n="marketplace.plugin.openapi.name">OpenAPI</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.openapi.tagline">Render OpenAPI 3 and Swagger specs as browsable docs.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">body</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-openapi</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="playground" data-name="Playground" data-desc="Interactive JavaScript runtime and live HTML component previews." data-kind="builtin" data-cat="authoring" data-tags="playground,interactive,code,live,preview" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/playground/" data-i18n="marketplace.plugin.playground.name">Playground</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.playground.tagline">Interactive JavaScript runtime and live HTML component previews.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-playground</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="mermaid" data-name="Mermaid" data-desc="Render Mermaid.js diagrams from fenced code blocks." data-kind="builtin" data-cat="specs" data-tags="diagrams,mermaid,markdown" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/mermaid/" data-i18n="marketplace.plugin.mermaid.name">Mermaid</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.mermaid.tagline">Render Mermaid.js diagrams from fenced code blocks.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-mermaid</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="git" data-name="Git" data-desc="Last-updated timestamps and commit history from git." data-kind="builtin" data-cat="workflow" data-tags="git,history,metadata" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/git/" data-i18n="marketplace.plugin.git.name">Git</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.git.tagline">Last-updated timestamps and commit history from git.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">init</span><span class="mp-hook-chip" translate="no">body</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-git</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="seo" data-name="SEO" data-desc="Meta tags, Open Graph, Twitter cards, JSON-LD." data-kind="builtin" data-cat="delivery" data-tags="seo,meta,opengraph" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/seo/" data-i18n="marketplace.plugin.seo.name">SEO</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.seo.tagline">Meta tags, Open Graph, Twitter cards, JSON-LD.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">head</span><span class="mp-hook-chip" translate="no">body</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-seo</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="sitemap" data-name="Sitemap" data-desc="sitemap.xml and robots.txt at the site root." data-kind="builtin" data-cat="delivery" data-tags="sitemap,seo,xml" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/sitemap/" data-i18n="marketplace.plugin.sitemap.name">Sitemap</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.sitemap.tagline">sitemap.xml and robots.txt at the site root.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">post-build</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-sitemap</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="analytics" data-name="Analytics" data-desc="Inject analytics scripts without editing templates." data-kind="builtin" data-cat="delivery" data-tags="analytics,tracking,metrics" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/analytics/" data-i18n="marketplace.plugin.analytics.name">Analytics</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.analytics.tagline">Inject analytics scripts without editing templates.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">head</span><span class="mp-hook-chip" translate="no">body</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-analytics</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="llms" data-name="LLMs" data-desc="llms.txt and llms-full.txt context files for AI agents." data-kind="builtin" data-cat="ai-search" data-tags="ai,llm,context" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/llms/" data-i18n="marketplace.plugin.llms.name">LLMs</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.llms.tagline">llms.txt and llms-full.txt context files for AI agents.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">post-build</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-llms</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card" data-slug="okf" data-name="OKF" data-desc="Open Knowledge Format bundle for AI agent consumption." data-kind="builtin" data-cat="ai-search" data-tags="ai,agents,knowledge" data-install="">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></div>
          <span class="mp-badge mp-badge--core" data-i18n="marketplace.filter.builtin">Core</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/okf/" data-i18n="marketplace.plugin.okf.name">OKF</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.okf.tagline">Open Knowledge Format bundle for AI agent consumption.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">post-build</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-okf</code>
          <span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>
        </div>
      </article>
      <article class="mp-card mp-card--addon" data-slug="iconify" data-name="Iconify Icons" data-desc="Over 200,000+ open-source icons in docmd containers." data-kind="installable" data-cat="authoring" data-tags="icons,iconify,svg,containers" data-install="docmd add iconify">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m4.93 4.93 4.24 4.24"/><path d="m14.83 9.17 4.24-4.24"/><path d="m14.83 14.83 4.24 4.24"/><path d="m9.17 14.83-4.24 4.24"/></svg></div>
          <span class="mp-badge mp-badge--addon" data-i18n="marketplace.filter.installable">Add-on</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/iconify/" data-i18n="marketplace.plugin.iconify.name">Iconify Icons</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.iconify.tagline">Over 200,000+ open-source icons in docmd containers.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">init</span><span class="mp-hook-chip" translate="no">doctor</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-iconify</code>
          <button type="button" class="mp-inline-cmd" onclick="copyCmd(this)" data-cmd="docmd add iconify" aria-label="Copy docmd add iconify"><span translate="no">$ docmd add iconify</span></button>
        </div>
      </article>
      <article class="mp-card mp-card--addon" data-slug="math" data-name="Math" data-desc="KaTeX-rendered math from $...$ and $$...$$ blocks." data-kind="installable" data-cat="authoring" data-tags="latex,katex,math" data-install="docmd add math">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 7V4H6l6 8-6 8h12v-3"/></svg></div>
          <span class="mp-badge mp-badge--addon" data-i18n="marketplace.filter.installable">Add-on</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/math/" data-i18n="marketplace.plugin.math.name">Math</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.math.tagline">KaTeX-rendered math from $...$ and $$...$$ blocks.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">markdown</span><span class="mp-hook-chip" translate="no">assets</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-math</code>
          <button type="button" class="mp-inline-cmd" onclick="copyCmd(this)" data-cmd="docmd add math" aria-label="Copy docmd add math"><span translate="no">$ docmd add math</span></button>
        </div>
      </article>
      <article class="mp-card mp-card--addon" data-slug="pwa" data-name="PWA" data-desc="Service worker, manifest, and offline caching." data-kind="installable" data-cat="delivery" data-tags="pwa,offline,service-worker" data-install="docmd add pwa">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg></div>
          <span class="mp-badge mp-badge--addon" data-i18n="marketplace.filter.installable">Add-on</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/pwa/" data-i18n="marketplace.plugin.pwa.name">PWA</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.pwa.tagline">Service worker, manifest, and offline caching.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">assets</span><span class="mp-hook-chip" translate="no">post-build</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-pwa</code>
          <button type="button" class="mp-inline-cmd" onclick="copyCmd(this)" data-cmd="docmd add pwa" aria-label="Copy docmd add pwa"><span translate="no">$ docmd add pwa</span></button>
        </div>
      </article>
      <article class="mp-card mp-card--addon" data-slug="threads" data-name="Threads" data-desc="Inline discussion comments stored as Markdown." data-kind="installable" data-cat="workflow" data-tags="comments,community,live" data-install="docmd add threads">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
          <span class="mp-badge mp-badge--addon" data-i18n="marketplace.filter.installable">Add-on</span>
        </div>
        <div class="mp-card-body">
          <h2 class="mp-card-title"><a class="mp-card-link" href="/plugins/threads/" data-i18n="marketplace.plugin.threads.name">Threads</a></h2>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.threads.tagline">Inline discussion comments stored as Markdown.</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks"><span class="mp-hook-chip" translate="no">body</span><span class="mp-hook-chip" translate="no">actions</span></div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">@docmd/plugin-threads</code>
          <button type="button" class="mp-inline-cmd" onclick="copyCmd(this)" data-cmd="docmd add threads" aria-label="Copy docmd add threads"><span translate="no">$ docmd add threads</span></button>
        </div>
      </article>
      <div id="mp-empty" class="mp-empty" style="display:none;" data-i18n="marketplace.filter.empty">No extensions match your current filter.</div>
    </div>
  </div>
</section>
</main>
<footer class="footer">
  <div class="container">
    <div class="footer-top">
      <div class="footer-brand">
        <a href="/" class="nav-logo" aria-label="docmd">
          <span class="nav-logo-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
          </span>
          <span class="nav-logo-word" translate="no">docmd</span>
        </a>
        <p class="footer-tagline" data-i18n="footer.tagline">Open-source Markdown documentation compiler.</p>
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
          <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" aria-label="Sponsor">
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
          <a href="https://docs.docmd.io/embed-lite/" target="_blank" rel="noopener" translate="no">embed-lite</a>
          <a href="https://docs.docmd.io/aiplug/" target="_blank" rel="noopener" translate="no">aiplug</a>
        </div>

        <div class="footer-col">
          <h4 data-i18n="footer.col.community">Project</h4>
          <a href="https://docs.docmd.io/comparison" data-i18n="footer.comparison">Comparison</a>
          <a href="https://docs.docmd.io/migration/overview" data-i18n="footer.migrateAll">Migration guides</a>
          <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" data-i18n="footer.releases">Release notes</a>
          <a href="https://github.com/orgs/docmd-io/discussions" target="_blank" rel="noopener" data-i18n="footer.discussions">Discussions</a>
          <a href="/privacy/" data-i18n="footer.privacy">Privacy</a>
          <a href="/terms/" data-i18n="footer.terms">Terms</a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 docmd · <span data-i18n="footer.license">MIT Licence.</span></span>
      <span class="footer-build-spec" translate="no">0 KB framework JS · Built with docmd</span>
    </div>
  </div>
</footer>
<script src="/assets/js/script.js"></script>

---
title: "docmd — One source. Every surface."
description: "The documentation compiler built for readers and machines. Point docmd at a Markdown folder to build a zero-framework static site, offline vector search, llms.txt streams, and a local MCP server in milliseconds."
titleAppend: false
noStyle: true
keywords:
  - "documentation compiler"
  - "markdown documentation"
  - "static site generator"
  - "offline semantic search"
  - "mcp documentation server"
  - "llms.txt generator"
  - "open knowledge format"
  - "zero config docs"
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
  <meta property="og:type" content="website">
  <meta property="og:title" content="docmd — One source. Every surface.">
  <meta property="og:description" content="The documentation compiler built for readers and machines. Compile static HTML, offline vector search, llms.txt streams, MCP tools, and OKF graphs in milliseconds.">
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
      <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" class="nav-version-badge" translate="no" aria-label="Release notes v0.10.3-beta">v0.10.3-beta</a>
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

<main class="home-main">

  <!-- 1. HERO + PRECISION 3x3 COMPILER SCHEMATIC -->
  <section class="hero-stage">
    <div class="container hero-grid">
      <div class="hero-copy">
        <div class="hero-spec-line" data-i18n="hero.spec">docmd · Open-source documentation compiler · MIT</div>

        <h1 class="hero-display" data-i18n-html="hero.title">One source.<br><span class="display-sub">Every surface.</span></h1>

        <p class="hero-lead" data-i18n="hero.sub">The documentation compiler built for readers and machines. Point docmd at a Markdown folder to build a zero-framework static site, offline vector search, llms.txt streams, and a local MCP server in milliseconds.</p>

        <div class="hero-actions">
          <a href="https://docs.docmd.io/getting-started/quick-start" class="btn-solid" data-i18n="hero.cta">Get started</a>
          <button type="button" class="cmd-pill" onclick="copyCmd(this)" data-cmd="npx @docmd/core dev" aria-label="Copy npx @docmd/core dev">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" translate="no">npx @docmd/core dev</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>
        </div>

        <div class="hero-meta">
          <span data-i18n="hero.metaZeroJs">0 KB framework JS</span>
          <span class="dot-sep" aria-hidden="true">·</span>
          <span data-i18n="hero.metaOffline">file:// &amp; offline ready</span>
          <span class="dot-sep" aria-hidden="true">·</span>
          <a href="https://live.docmd.io" target="_blank" rel="noopener" data-i18n="hero.tryLive">Live playground ↗</a>
        </div>
      </div>

      <!-- Top-Anchored Monochromatic 3x3 Architectural Schematic (0px Jitter) -->
      <div class="hero-schematic" aria-label="Markdown compiles into nine documentation and agent surfaces">
        <div class="hero-tree" id="hero-tree">
          <svg class="hero-tree-svg" viewBox="0 0 520 400" fill="none" aria-hidden="true">
            <path class="tree-track" d="M 260 46 L 260 78" />
            <path class="tree-track" d="M 260 78 C 260 100, 86 86, 86 114" />
            <path class="tree-track" d="M 260 78 L 260 114" />
            <path class="tree-track" d="M 260 78 C 260 100, 434 86, 434 114" />

            <path class="tree-track" d="M 86 172 L 86 218" />
            <path class="tree-track" d="M 260 172 L 260 218" />
            <path class="tree-track" d="M 434 172 L 434 218" />

            <path class="tree-track" d="M 86 276 L 86 322" />
            <path class="tree-track" d="M 260 276 L 260 322" />
            <path class="tree-track" d="M 434 276 L 434 322" />

            <path id="beam-html" class="tree-beam is-lit" pathLength="100" d="M 260 46 L 260 78 C 260 100, 86 86, 86 114" />
            <path id="beam-search" class="tree-beam" pathLength="100" d="M 260 46 L 260 114" />
            <path id="beam-assistant" class="tree-beam" pathLength="100" d="M 260 46 L 260 78 C 260 100, 434 86, 434 114" />

            <path id="beam-llms" class="tree-beam tree-beam--d2" pathLength="100" d="M 260 46 L 260 78 C 260 100, 86 86, 86 114 M 86 172 L 86 218" />
            <path id="beam-mcp" class="tree-beam tree-beam--d3" pathLength="100" d="M 260 46 L 260 114 M 260 172 L 260 218" />
            <path id="beam-okf" class="tree-beam tree-beam--d4" pathLength="100" d="M 260 46 L 260 78 C 260 100, 434 86, 434 114 M 434 172 L 434 218" />

            <path id="beam-openapi" class="tree-beam tree-beam--d2" pathLength="100" d="M 86 172 L 86 218 M 86 276 L 86 322" />
            <path id="beam-pwa" class="tree-beam tree-beam--d3" pathLength="100" d="M 260 172 L 260 218 M 260 276 L 260 322" />
            <path id="beam-seo" class="tree-beam tree-beam--d4" pathLength="100" d="M 434 172 L 434 218 M 434 276 L 434 322" />
          </svg>

          <div class="tree-root">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            <span class="tree-root-label" translate="no">docs/*.md</span>
          </div>

          <button type="button" class="tree-node is-active" style="--nx: 16.5%; --ny: 36%;" data-beam="beam-html">
            <span class="tree-label" translate="no">HTML / SPA</span>
            <span class="tree-caption" data-i18n="tree.html">Static site</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.html">Static HTML and instant SPA navigation with 0 KB of React or Vue runtime.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 36%;" data-beam="beam-search">
            <span class="tree-label" data-i18n="tree.searchLabel">Search</span>
            <span class="tree-caption" data-i18n="tree.search">Int8 vectors</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.search">Offline hybrid vector and BM25 search running locally in a 3.2 KB client.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 36%;" data-beam="beam-assistant">
            <span class="tree-label" data-i18n="tree.aiLabel">Assistant</span>
            <span class="tree-caption" data-i18n="tree.ai">Grounded RAG</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.assistant">Grounded AI assistant loading a 4.0 KB shell with BYOK relay or local Ollama.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 16.5%; --ny: 62%;" data-beam="beam-llms">
            <span class="tree-label" translate="no">llms.txt</span>
            <span class="tree-caption" data-i18n="tree.feedsLabel">LLM streams</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.llms">Clean llms.txt and llms-full.txt streams emitted automatically on every build.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 62%;" data-beam="beam-mcp">
            <span class="tree-label" translate="no">MCP Server</span>
            <span class="tree-caption" data-i18n="tree.mcp">JSON-RPC</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.mcp">Local JSON-RPC MCP server answering IDE queries from cache in under 2 ms.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 62%;" data-beam="beam-okf">
            <span class="tree-label" translate="no">OKF Graph</span>
            <span class="tree-caption" data-i18n="tree.okf">YAML schema</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.okf">Deterministic Open Knowledge Format YAML graph linking concepts and anchors.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 16.5%; --ny: 88%;" data-beam="beam-openapi">
            <span class="tree-label" translate="no">OpenAPI</span>
            <span class="tree-caption" data-i18n="tree.openapi">REST specs</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.openapi">Interactive OpenAPI and Swagger endpoint explorers rendered from YAML or JSON.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 88%;" data-beam="beam-pwa">
            <span class="tree-label" translate="no">Offline PWA</span>
            <span class="tree-caption" data-i18n="tree.pwa">Service worker</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.pwa">Installable PWA manifest, service worker cache, and self-contained file:// builds.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 88%;" data-beam="beam-seo">
            <span class="tree-label" data-i18n="tree.seoLabel">SEO &amp; Skills</span>
            <span class="tree-caption" translate="no">JSON-LD · SKILL.md</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.seo">Open Graph metadata, JSON-LD structured data, sitemaps, and SKILL.md agent rules.</span>
          </button>
        </div>

        <p class="hero-tree-caption" id="hero-tree-whisper" data-i18n="hero.whisper.html">Static HTML and instant SPA navigation with 0 KB of React or Vue runtime.</p>
      </div>
    </div>

    <!-- Grand Product Frame (preview.webp) + Quiet Adopter Horizon -->
    <div class="container showcase-container">
      <div class="browser-bezel">
        <div class="browser-topbar" aria-hidden="true">
          <div class="bezel-brand">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
            <span translate="no">docs.docmd.io</span>
            <span class="bezel-status"><i></i><span translate="no">STATIC · 0 KB FRAMEWORK JS</span></span>
          </div>
          <div class="browser-meta" translate="no">45 ms rebuild · Light &amp; Dark</div>
        </div>
        <div class="browser-viewport">
          <img src="/assets/images/preview.webp" alt="docmd documentation interface in light and dark modes with workspace switcher, version selector, copy context button, and AI assistant" width="1600" height="940" loading="eager" decoding="async" />
        </div>
      </div>
    </div>

    <!-- Subtle Full-Bleed Adopters Ticker -->
    <div class="adopter-strip" aria-label="Projects and teams building with docmd">
      <div class="logo-marquee">
        <div class="logo-marquee-track">
          <span class="adopter-label" data-i18n="logos.label">Powering technical docs for</span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a4 4 0 0 0-4 4v8a4 4 0 0 1-8 0"/><circle cx="18" cy="4" r="2"/></svg> <span translate="no">Lefthook</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg> <span translate="no">Kestrel DB</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg> <span translate="no">Northstar CLI</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> <span translate="no">Aether Runtime</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17 10 5l4 8 6-6"/></svg> <span translate="no">Vektor SDK</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg> <span translate="no">Stratum Cloud</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg> <span translate="no">Pulse Grid</span></span>
          <!-- Duplicate for continuous drift -->
          <span class="adopter-label" aria-hidden="true" data-i18n="logos.label">Powering technical docs for</span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a4 4 0 0 0-4 4v8a4 4 0 0 1-8 0"/><circle cx="18" cy="4" r="2"/></svg> <span translate="no">Lefthook</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg> <span translate="no">Kestrel DB</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg> <span translate="no">Northstar CLI</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> <span translate="no">Aether Runtime</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17 10 5l4 8 6-6"/></svg> <span translate="no">Vektor SDK</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg> <span translate="no">Stratum Cloud</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg> <span translate="no">Pulse Grid</span></span>
        </div>
      </div>
    </div>
  </section>

  <!-- 2. INTERACTIVE COMPILER WORKBENCH: 1 MARKDOWN SOURCE -> 4 LIVE OUTPUTS -->
  <section class="section-block section-melt" aria-label="Multi-protocol documentation compiler">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-i18n="stage.kicker">Compiler Architecture</span>
          <h2 class="section-h2" data-i18n-html="stage.heading">From Markdown to four live protocols.<br><span class="display-sub">Click any source block or output tab to inspect.</span></h2>
        </div>
        <a href="https://docs.docmd.io/guides/ai/mcp-and-agent-skills" class="text-arrow" data-i18n="stage.link">Agent protocol docs →</a>
      </div>

      <div class="workbench" id="compiler-workbench">
        <!-- Left: Interactive 3-Block Markdown Source -->
        <div class="wb-pane wb-pane--src">
          <div class="wb-bar">
            <span class="wb-file" translate="no">docs/configuration/zero-config.md</span>
            <span class="wb-tag" data-i18n="wb.source">Interactive source</span>
          </div>
          <div class="wb-src-blocks" role="group" aria-label="Markdown source blocks">
            <button type="button" class="wb-src-block is-synced" data-src-part="meta">
              <span class="wb-block-badge">frontmatter</span>
              <pre translate="no"><code><span class="c-dim">---</span>
<span class="c-key">title:</span> Zero-config routing
<span class="c-key">description:</span> Automatic navigation and index build
<span class="c-dim">---</span></code></pre>
            </button>
            <button type="button" class="wb-src-block" data-src-part="prose">
              <span class="wb-block-badge">prose</span>
              <pre translate="no"><code>Drop Markdown files into <span class="c-acc">&#96;docs/&#96;</span>. Navigation, themes,
RTL layout, and search indexes compile automatically.</code></pre>
            </button>
            <button type="button" class="wb-src-block" data-src-part="callout">
              <span class="wb-block-badge">container</span>
              <pre translate="no"><code><span class="c-key">::: callout info Smart ownership</span>
Auto-generated <span class="c-acc">&#96;docmd.config.json&#96;</span> tracks new locales
and versions until you edit it by hand.
<span class="c-key">:::</span></code></pre>
            </button>
          </div>
        </div>

        <!-- Right: Live 4-Output Inspector -->
        <div class="wb-pane wb-pane--out">
          <div class="wb-bar">
            <div class="agent-tabs" role="tablist" aria-label="Compiled output formats">
              <button type="button" class="agent-tab active" id="tab-agent-ui" role="tab" aria-selected="true" data-agent="ui" data-i18n="wb.tabUi">Rendered UI</button>
              <button type="button" class="agent-tab" id="tab-agent-llms" role="tab" aria-selected="false" tabindex="-1" data-agent="llms" translate="no">llms.txt</button>
              <button type="button" class="agent-tab" id="tab-agent-mcp" role="tab" aria-selected="false" tabindex="-1" data-agent="mcp" translate="no">MCP</button>
              <button type="button" class="agent-tab" id="tab-agent-okf" role="tab" aria-selected="false" tabindex="-1" data-agent="okf" translate="no">OKF</button>
            </div>
            <span class="wb-file" id="agent-pane-file" translate="no">site/zero-config/index.html</span>
          </div>

          <div class="agent-panel active" id="agent-ui" role="tabpanel" aria-labelledby="tab-agent-ui">
            <div class="wb-rendered-doc">
              <div class="wb-out-target is-synced" data-out-part="meta">
                <div class="wb-doc-crumb" translate="no">Configuration / Zero-config</div>
                <h3>Zero-config routing</h3>
              </div>
              <p class="wb-out-target" data-out-part="prose">Drop Markdown files into <code>docs/</code>. Navigation, themes, RTL layout, and search indexes compile automatically.</p>
              <div class="wb-callout wb-out-target" data-out-part="callout">
                <strong>Smart ownership</strong>
                <span>Auto-generated <code>docmd.config.json</code> tracks new locales and versions until you edit it by hand.</span>
              </div>
              <div class="wb-metrics">
                <span>45 ms rebuild</span>
                <span>0 KB framework JS</span>
                <span>Copy context ready</span>
              </div>
            </div>
          </div>

          <div class="agent-panel" id="agent-llms" role="tabpanel" aria-labelledby="tab-agent-llms" hidden>
            <div class="machine-kv">
              <div class="mkv-row wb-out-target is-synced" data-out-part="meta"><span class="mkv-k">Header · /llms.txt</span><span class="mkv-v" translate="no"># Zero-config routing — Automatic navigation and index build</span></div>
              <div class="mkv-row wb-out-target" data-out-part="prose"><span class="mkv-k">Body stream</span><span class="mkv-v">Clean Markdown stripped of nav chrome — 68% fewer tokens than raw HTML.</span></div>
              <div class="mkv-row wb-out-target" data-out-part="callout"><span class="mkv-k">Semantic note</span><span class="mkv-v" translate="no">&gt; [INFO] Smart ownership: Auto-generated docmd.config.json tracks locales.</span></div>
            </div>
          </div>

          <div class="agent-panel" id="agent-mcp" role="tabpanel" aria-labelledby="tab-agent-mcp" hidden>
            <div class="machine-kv">
              <div class="mkv-row wb-out-target is-synced" data-out-part="meta"><span class="mkv-k">JSON-RPC tool</span><span class="mkv-v" translate="no">read_doc({ path: "configuration/zero-config" }) · 1.4 ms</span></div>
              <div class="mkv-row wb-out-target" data-out-part="prose"><span class="mkv-k">Indexed chunk</span><span class="mkv-v">Hybrid vector + BM25 passage ready for Cursor, Claude Code, and Windsurf.</span></div>
              <div class="mkv-row wb-out-target" data-out-part="callout"><span class="mkv-k">Directive metadata</span><span class="mkv-v" translate="no">{ "type": "callout", "tone": "info", "title": "Smart ownership" }</span></div>
            </div>
          </div>

          <div class="agent-panel" id="agent-okf" role="tabpanel" aria-labelledby="tab-agent-okf" hidden>
            <div class="machine-kv">
              <div class="mkv-row wb-out-target is-synced" data-out-part="meta"><span class="mkv-k">Concept node</span><span class="mkv-v" translate="no">id: zero-config-routing · bundle: site/okf/index.yaml</span></div>
              <div class="mkv-row wb-out-target" data-out-part="prose"><span class="mkv-k">Extracted relations</span><span class="mkv-v" translate="no">links_to: [navigation, rtl-layout, offline-search]</span></div>
              <div class="mkv-row wb-out-target" data-out-part="callout"><span class="mkv-k">Rule anchor</span><span class="mkv-v" translate="no">constraint: smart-ownership · mutable_until: manual-edit</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. INTERACTIVE HAIRLINE 3x2 ARCHITECTURAL AUTHORING GRID -->
  <section class="section-block" aria-label="Built-in authoring capabilities">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-i18n="builtin.kicker">Authoring System</span>
          <h2 class="section-h2" data-i18n-html="builtin.heading">Author in plain Markdown.<br><span class="display-sub">Test every built-in block live — zero imports.</span></h2>
        </div>
        <a href="/plugins/" class="text-arrow" data-i18n="builtin.link">Explore extensions →</a>
      </div>

      <div class="arch-grid">
        <!-- Cell 1: Native Markdown containers (Interactive package tabs + callout tones) -->
        <div class="arch-cell arch-cell--dots" id="cell-containers">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.containers.title">Native Markdown containers</h3>
            <p data-i18n="bento.containers.sub">Callouts, synced tabs, steps, cards, collapsibles, buttons, and changelogs.</p>
          </div>
          <div class="cell-stage">
            <div class="cell-control-row">
              <div class="mini-tabs-bar" role="group" aria-label="Package manager preview">
                <button type="button" class="mini-tab-btn is-on" data-pkg-cmd="npx @docmd/core dev" translate="no">npm</button>
                <button type="button" class="mini-tab-btn" data-pkg-cmd="pnpm dlx @docmd/core dev" translate="no">pnpm</button>
                <button type="button" class="mini-tab-btn" data-pkg-cmd="bunx @docmd/core dev" translate="no">bun</button>
              </div>
              <div class="mini-tone-bar" role="group" aria-label="Callout tone preview">
                <button type="button" class="mini-tone-btn is-on" data-tone="info">Info</button>
                <button type="button" class="mini-tone-btn" data-tone="tip">Tip</button>
                <button type="button" class="mini-tone-btn" data-tone="warn">Warn</button>
              </div>
            </div>
            <div class="mini-live-box" id="cell-pkg-out" data-tone-state="info">
              <code id="cell-pkg-code" translate="no">$ npx @docmd/core dev</code>
              <span id="cell-tone-note">Synced tab state across every page</span>
            </div>
          </div>
        </div>

        <!-- Cell 2: Diagrams & server math (Interactive Flowchart / KaTeX toggle) -->
        <div class="arch-cell" id="cell-diagrams">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.tech.title">Diagrams &amp; server math</h3>
            <p data-i18n="bento.tech.sub">Lazy code-split Mermaid diagrams and compile-time KaTeX equations.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-tabs-bar" role="group" aria-label="Diagram or math preview">
              <button type="button" class="mini-tab-btn is-on" data-tech-view="flow">Flowchart</button>
              <button type="button" class="mini-tab-btn" data-tech-view="math" translate="no">KaTeX</button>
            </div>
            <div class="mini-tech-stage" id="cell-tech-flow">
              <svg class="mini-flow-svg" viewBox="0 0 280 44" fill="none" aria-hidden="true">
                <rect x="2" y="8" width="68" height="28" rx="6" class="mf-node"/>
                <text x="36" y="25" text-anchor="middle" class="mf-txt">.md</text>
                <path d="M 72 22 L 104 22" class="mf-edge"/>
                <rect x="106" y="8" width="68" height="28" rx="6" class="mf-node mf-node--hi"/>
                <text x="140" y="25" text-anchor="middle" class="mf-txt mf-txt--hi">docmd</text>
                <path d="M 176 22 L 208 22" class="mf-edge"/>
                <rect x="210" y="8" width="68" height="28" rx="6" class="mf-node"/>
                <text x="244" y="25" text-anchor="middle" class="mf-txt">HTML+MCP</text>
              </svg>
            </div>
            <div class="mini-math-line" id="cell-tech-math" hidden translate="no">score(q, d) = α · BM25 + (1 − α) · cos(θ)</div>
          </div>
        </div>

        <!-- Cell 3: OpenAPI & zero-runtime MDX (Interactive endpoint tester) -->
        <div class="arch-cell arch-cell--dots" id="cell-openapi">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.api.title">OpenAPI &amp; zero-runtime MDX</h3>
            <p data-i18n="bento.api.sub">Interactive REST endpoint explorers and build-time JSX evaluation.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-api-list" role="group" aria-label="OpenAPI endpoint preview">
              <button type="button" class="mini-api-pill is-on" data-api-res="200 OK · 0.4 ms · { &quot;hits&quot;: 3, &quot;mode&quot;: &quot;int8+bm25&quot; }">
                <span class="http-get" translate="no">GET</span> <code translate="no">/v1/docs/search</code>
              </button>
              <button type="button" class="mini-api-pill" data-api-res="200 OK · 14 ms · { &quot;citations&quot;: [&quot;/mcp.md&quot;], &quot;stream&quot;: true }">
                <span class="http-post" translate="no">POST</span> <code translate="no">/v1/ai/completions</code>
              </button>
            </div>
            <div class="mini-api-out" id="cell-api-out" translate="no">200 OK · 0.4 ms · { "hits": 3, "mode": "int8+bm25" }</div>
          </div>
        </div>

        <!-- Cell 4: Workspaces & versioning (Interactive route resolver) -->
        <div class="arch-cell" id="cell-workspaces">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.scale.title">Workspaces &amp; versioning</h3>
            <p data-i18n="bento.scale.sub">Unify multiple products and release branches under one navigation shell.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-ws-pills" role="group" aria-label="Workspace and version switcher preview">
              <button type="button" class="mini-ws-btn is-on" data-ws="core" translate="no">Core</button>
              <button type="button" class="mini-ws-btn" data-ws="search" translate="no">Search</button>
              <button type="button" class="mini-ws-btn" data-ws="assistant" translate="no">Assistant</button>
              <button type="button" class="mini-ver-btn" id="cell-ver-btn" data-ver="v0.10" translate="no">v0.10 ↻</button>
            </div>
            <div class="mini-route-bar" id="cell-ws-route" translate="no">docs.docmd.io/v0.10/core/ · isolated index</div>
          </div>
        </div>

        <!-- Cell 5: Localisation & native RTL (Interactive LTR <-> RTL switcher) -->
        <div class="arch-cell arch-cell--dots" id="cell-i18n">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.rtl.title">Localisation &amp; native RTL</h3>
            <p data-i18n="bento.rtl.sub">Compile multi-locale sites from string dictionaries or folders with full RTL.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-tabs-bar" role="group" aria-label="Locale layout preview">
              <button type="button" class="mini-tab-btn is-on" data-loc-dir="rtl" data-loc-lang="ar" data-loc-h="توثيق متعدد اللغات" data-loc-p="تخطيط تلقائي من اليمين إلى اليسار مع عزل الشيفرة." translate="no">AR · RTL</button>
              <button type="button" class="mini-tab-btn" data-loc-dir="ltr" data-loc-lang="en" data-loc-h="Multi-locale docs" data-loc-p="Logical CSS flips sidebars and callouts automatically." translate="no">EN</button>
              <button type="button" class="mini-tab-btn" data-loc-dir="ltr" data-loc-lang="de" data-loc-h="Mehrsprachige Doku" data-loc-p="Übersetzungen per Ordner oder stringMode kompilieren." translate="no">DE</button>
              <button type="button" class="mini-tab-btn" data-loc-dir="ltr" data-loc-lang="zh" data-loc-h="原生多语言与分词" data-loc-p="构建期自动生成独立语言路由与本地搜索索引。" translate="no">中文</button>
            </div>
            <div class="mini-rtl-sample" id="cell-loc-card" dir="rtl" lang="ar">
              <strong id="cell-loc-h">توثيق متعدد اللغات</strong>
              <span id="cell-loc-p">تخطيط تلقائي من اليمين إلى اليسار مع عزل الشيفرة.</span>
            </div>
          </div>
        </div>

        <!-- Cell 6: Git-synced Threads & CLI add-ons (Interactive resolve + copy) -->
        <div class="arch-cell" id="cell-threads">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.threads.title">Git-synced Threads &amp; CLI add-ons</h3>
            <p data-i18n="bento.threads.sub">Inline review discussions in Markdown plus one-command extensions.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-thread-row">
              <span class="mini-thread-msg"><strong>@maya</strong> Document offline flag</span>
              <button type="button" class="mini-react-btn" id="cell-react-btn" aria-pressed="false">👍 <span>3</span></button>
              <button type="button" class="mini-resolve-btn" id="cell-resolve-btn" aria-pressed="false">Resolve</button>
            </div>
            <button type="button" class="mini-cli-card mini-cli-copy" onclick="copyCmd(this)" data-cmd="docmd add math pwa threads" aria-label="Copy docmd add math pwa threads">
              <span class="mini-cli-line"><span class="cmd-prompt">$</span> <code translate="no">docmd add math pwa threads</code></span>
              <span class="mini-cli-out">Copy ⎘</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. LOCKED-HEIGHT INTELLIGENCE WORKBENCH: SEARCH & ASSISTANT -->
  <section class="section-block section-melt" aria-label="Offline vector search and grounded AI">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-i18n="intel.kicker">Built-In Intelligence</span>
          <h2 class="section-h2" data-i18n-html="intel.heading">Private vector search.<br><span class="display-sub">Grounded AI with zero exposed keys.</span></h2>
        </div>
      </div>

      <div class="intel-duo">
        <!-- Module 1: docmd Search -->
        <div class="intel-card">
          <div class="intel-card-top">
            <div>
              <span class="intel-pkg" translate="no">docmd-search</span>
              <h3 data-i18n="searchSec.headingClean">In-browser semantic search</h3>
              <p data-i18n="searchSec.short">Pre-compiled int8 embeddings fused with BM25 keyword ranking inside a 3.2 KB client.</p>
            </div>
            <a href="https://docs.docmd.io/search/" class="text-arrow" data-i18n="intel.docs">Docs →</a>
          </div>

          <div class="intel-widget">
            <div class="live-search-input-row">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="home-live-search" value="offline vector" aria-label="Test semantic search" placeholder="Search: mcp, rtl, docusaurus…">
              <span class="live-search-ms" id="home-live-ms">0.3 ms</span>
            </div>
            <div class="search-preset-chips">
              <button type="button" class="preset-chip active" data-q="offline vector">offline vector</button>
              <button type="button" class="preset-chip" data-q="mcp server">mcp server</button>
              <button type="button" class="preset-chip" data-q="arabic rtl">arabic rtl</button>
              <button type="button" class="preset-chip" data-q="docusaurus">docusaurus</button>
            </div>
            <div class="live-search-list" id="home-live-results">
              <div class="ls-hit">
                <div><strong>Offline semantic vector search</strong><span>/plugins/search · Int8 embeddings + BM25</span></div>
                <span class="ls-score">98%</span>
              </div>
              <div class="ls-hit">
                <div><strong>Air-gapped &amp; file:// builds</strong><span>/deployment/offline · Self-contained output</span></div>
                <span class="ls-score">92%</span>
              </div>
              <div class="ls-hit">
                <div><strong>Multilingual embedding models</strong><span>/search/models · MiniLM L12 &amp; MPNet</span></div>
                <span class="ls-score">87%</span>
              </div>
            </div>
          </div>

          <div class="intel-card-foot">
            <span>&lt; 1 ms query · Zero cloud telemetry</span>
            <code translate="no">npm i docmd-search</code>
          </div>
        </div>

        <!-- Module 2: docmd Assistant -->
        <div class="intel-card">
          <div class="intel-card-top">
            <div>
              <span class="intel-pkg" translate="no">docmd-assistant</span>
              <h3 data-i18n="assistantSec.headingClean">Grounded RAG assistant</h3>
              <p data-i18n="assistantSec.short">Cites exact passages from your compiled index via local Ollama or KMS-encrypted Cloud Relay.</p>
            </div>
            <a href="https://docs.docmd.io/assistant/" class="text-arrow" data-i18n="intel.docs">Docs →</a>
          </div>

          <div class="intel-widget">
            <div class="live-ai-prompts" role="tablist" aria-label="Assistant deployment modes">
              <button type="button" class="live-ai-btn active" role="tab" aria-selected="true" data-ai="ollama">Local Ollama</button>
              <button type="button" class="live-ai-btn" role="tab" aria-selected="false" data-ai="byok">Cloud BYOK Relay</button>
              <button type="button" class="live-ai-btn" role="tab" aria-selected="false" data-ai="mcp">MCP &amp; Tools</button>
            </div>
            <div class="live-ai-stage" id="home-ai-output">
              <p class="live-ai-lead">Run embeddings and completions locally via <code>http://localhost:11434</code> with Llama, Qwen, or Mistral.</p>
              <pre class="live-ai-snippet" translate="no"><code>new DocmdAssistantEngine({
  provider: 'ollama',
  model: 'llama3.3',
  baseUrl: 'http://localhost:11434'
});</code></pre>
              <div class="live-ai-sources">
                <span>Sources</span>
                <code translate="no">/assistant/ollama.md</code>
                <code translate="no">/aiplug/providers.md</code>
              </div>
            </div>
          </div>

          <div class="intel-card-foot">
            <span>4.0 KB lazy shell · Powered by aiplug</span>
            <code translate="no">npm i docmd-assistant</code>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. MEASURED ENGINEERING BENCHMARKS (#benchmarks) -->
  <section class="section-block" id="benchmarks" aria-label="Performance benchmarks and comparison">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="eyebrow" data-i18n="compare.kicker">Benchmarks</span>
          <h2 class="section-h2" data-i18n-html="compare.heading">Engineered like a bundler.<br><span class="display-sub">Measured against SPA documentation tools.</span></h2>
        </div>
        <a href="https://docs.docmd.io/comparison/" class="text-arrow" data-i18n="compare.link">Full comparison →</a>
      </div>

      <div class="charts-grid">
        <div class="chart-card arch-cell--dots">
          <div class="chart-head">
            <h3 data-i18n="chart.js.title">Framework JS shipped to readers</h3>
            <span class="chart-unit" data-i18n="chart.js.unit">Lower is faster</span>
          </div>
          <div class="bar-chart" role="img" aria-label="docmd ships 0 KB framework JS compared to Starlight, VitePress, Docusaurus, and Mintlify">
            <div class="bar-row is-hero">
              <span class="bar-label" translate="no">docmd</span>
              <div class="bar-track"><div class="bar-fill bar-fill--hero" style="--w: 3%;"></div></div>
              <span class="bar-val">0 KB</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">Starlight</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 16%;"></div></div>
              <span class="bar-val">~18 KB</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">VitePress</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 38%;"></div></div>
              <span class="bar-val">~48 KB</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">Docusaurus</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 72%;"></div></div>
              <span class="bar-val">~95 KB</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">Mintlify</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 96%;"></div></div>
              <span class="bar-val">~140 KB</span>
            </div>
          </div>
        </div>

        <div class="chart-card">
          <div class="chart-head">
            <h3 data-i18n="chart.speed.title">Incremental dev rebuild</h3>
            <span class="chart-unit" data-i18n="chart.speed.unit">Milliseconds per edit</span>
          </div>
          <div class="bar-chart" role="img" aria-label="docmd rebuilds in 45 ms compared to VitePress, Starlight, and Docusaurus">
            <div class="bar-row is-hero">
              <span class="bar-label" translate="no">docmd</span>
              <div class="bar-track"><div class="bar-fill bar-fill--hero" style="--w: 8%;"></div></div>
              <span class="bar-val">45 ms</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">VitePress</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 22%;"></div></div>
              <span class="bar-val">120 ms</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">Starlight</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 42%;"></div></div>
              <span class="bar-val">240 ms</span>
            </div>
            <div class="bar-row">
              <span class="bar-label" translate="no">Docusaurus</span>
              <div class="bar-track"><div class="bar-fill" style="--w: 94%;"></div></div>
              <span class="bar-val">680 ms</span>
            </div>
          </div>
          <p class="chart-foot-note" data-i18n="chart.speed.note">Measured on single-file Markdown edits with warm compiler cache.</p>
        </div>

        <div class="chart-card chart-card--wide">
          <div class="chart-head">
            <h3 data-i18n="chart.cov.title">Native capabilities included out of the box</h3>
            <div class="chart-legend">
              <span><i class="dot-yes"></i> Built-in</span>
              <span><i class="dot-part"></i> Plugin / Paid</span>
              <span><i class="dot-no"></i> None</span>
            </div>
          </div>
          <div class="ring-matrix">
            <div class="rm-row rm-row--head">
              <span></span>
              <span class="rm-docmd" translate="no">docmd</span>
              <span translate="no">Docusaurus</span>
              <span translate="no">VitePress</span>
              <span translate="no">Starlight</span>
              <span translate="no">Mintlify</span>
            </div>
            <div class="rm-row">
              <strong>Offline semantic vector search</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-part" title="Plugin / Paid"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Paid cloud"></i></span>
            </div>
            <div class="rm-row">
              <strong>Local MCP server, llms.txt &amp; OKF</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-part" title="Paid tier"></i></span>
            </div>
            <div class="rm-row">
              <strong>Zero-config &amp; file:// offline builds</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Partial"></i></span>
              <span><i class="dot-no" title="Cloud only"></i></span>
            </div>
            <div class="rm-row">
              <strong>MIT licence &amp; unrestricted self-hosting</strong>
              <span class="rm-docmd"><i class="dot-yes" title="MIT"></i></span>
              <span><i class="dot-yes" title="MIT"></i></span>
              <span><i class="dot-yes" title="MIT"></i></span>
              <span><i class="dot-yes" title="MIT"></i></span>
              <span><i class="dot-no" title="Proprietary"></i></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. MIGRATION & STANDALONE MICRO-LIBRARIES (#migrate) -->
  <section class="section-block section-melt" id="migrate" aria-label="Migration and standalone libraries">
    <div class="container">
      <div class="foundation-split">
        <div class="migrate-card arch-cell--dots">
          <span class="eyebrow" data-i18n="migrate.kicker">Migration</span>
          <h2 class="section-h2" data-i18n-html="migrate.heading">Switch in one command.<br><span class="display-sub">Keep your Markdown and URLs.</span></h2>
          <p class="migrate-desc" id="mig-desc" data-i18n="migrate.desc">Converts sidebars, preserves static assets, rewrites admonitions to native callouts, and generates a clean config.</p>

          <div class="migrate-tabs" role="tablist" aria-label="Source framework">
            <button type="button" class="mig-tab active" role="tab" aria-selected="true" data-mig="docusaurus">Docusaurus</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="vitepress">VitePress</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="mkdocs">MkDocs</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="starlight">Starlight</button>
          </div>

          <button type="button" class="cmd-pill cmd-pill--wide" onclick="copyCmd(this)" data-cmd="npx @docmd/core migrate" aria-label="Copy npx @docmd/core migrate">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" translate="no">npx @docmd/core migrate</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>

          <ul class="migrate-checks" id="mig-checks">
            <li>Preserves <code>static/</code> assets and image paths</li>
            <li>Converts <code>sidebars.js</code> into clean navigation</li>
            <li>Maps Docusaurus admonitions to native callouts</li>
          </ul>
        </div>

        <div class="libs-card">
          <div class="libs-card-head">
            <div>
              <span class="eyebrow" data-i18n="libs.kicker">Open-Source Primitives</span>
              <h3 data-i18n="libs.title">Independent micro-libraries that power docmd</h3>
            </div>
            <a href="https://docs.docmd.io/supporting-libraries/" class="text-arrow" data-i18n="libs.link">Overview →</a>
          </div>
          <p class="libs-card-sub" data-i18n="libs.sub">Every parser, template compiler, highlighter, and LLM transport layer ships standalone under MIT.</p>

          <div class="libs-spec-list">
            <a href="https://docs.docmd.io/lite-template/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-template</code>
              <span>LRU-cached EJS compiler</span>
              <strong>470k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-matter/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-matter</code>
              <span>Zero-dep YAML frontmatter</span>
              <strong>114k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-hl/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-hl</code>
              <span>Compile-time syntax highlighter</span>
              <strong>250k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-mdx/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-mdx</code>
              <span>Hardened zero-runtime MDX</span>
              <strong>877k/s</strong>
            </a>
            <a href="https://docs.docmd.io/embed-lite/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">embed-lite</code>
              <span>Privacy-first media embeds</span>
              <strong>Zero-cookie</strong>
            </a>
            <a href="https://docs.docmd.io/aiplug/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">aiplug</code>
              <span>Unified multi-LLM transport</span>
              <strong>TypeScript</strong>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. COMMUNITY, FAQ & COMMANDING CLOSING -->
  <section class="section-block" aria-label="Community and FAQ">
    <div class="container">
      <div class="community-row">
        <div class="community-contributors">
          <h3 data-i18n="community.contributors">Built by open-source contributors</h3>
          <div class="contributors-grid" id="contributors-grid"></div>
        </div>
        <div class="community-sponsors">
          <div class="sponsors-head">
            <h3 data-i18n="community.sponsors">Backed by sponsors</h3>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="text-arrow" data-i18n="community.becomeSponsor">Sponsor →</a>
          </div>
          <div class="sponsors-grid" id="sponsors-grid"></div>
        </div>
      </div>

      <div class="faq-split">
        <div class="faq-intro">
          <span class="eyebrow">FAQ</span>
          <h2 class="section-h2" data-i18n="faq.title">Common questions.</h2>
          <p data-i18n="faq.sub">Have an architectural question? Join the discussion on GitHub.</p>
          <a href="https://github.com/orgs/docmd-io/discussions" target="_blank" rel="noopener" class="text-arrow">GitHub Discussions →</a>
        </div>

        <div class="faq-list">
          <details class="faq-item">
            <summary data-i18n="faq.q1">How does docmd differ from Docusaurus, VitePress, or Starlight?</summary>
            <div class="faq-answer" data-i18n-html="faq.a1">Those tools ship a client framework runtime and rely on external services for vector search and MCP. docmd compiles every human and agent surface from one Markdown folder with 0 KB of framework JS.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q2">Do I need a configuration file to get started?</summary>
            <div class="faq-answer" data-i18n-html="faq.a2">No. Run <code>npx @docmd/core dev</code> in any directory with Markdown files. Navigation, themes, and search indexes build automatically.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q3">How do Cursor, Claude Code, and Windsurf connect to my docs?</summary>
            <div class="faq-answer" data-i18n-html="faq.a3">Add <code>npx @docmd/core mcp</code> to your IDE's MCP settings to query your Markdown locally in under 2 ms, alongside generated <code>llms.txt</code> and <code>OKF</code> bundles.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q4">Does it support air-gapped networks and offline builds?</summary>
            <div class="faq-answer" data-i18n-html="faq.a4">Yes. Sites open directly over <code>file://</code>, vector search runs in browser memory, and docmd Assistant connects straight to local Ollama.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q5">Is docmd free for commercial use?</summary>
            <div class="faq-answer" data-i18n-html="faq.a5">Yes. The compiler, official plugins, and companion micro-libraries are all open source under the MIT licence.</div>
          </details>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. CLOSING CALLOUT -->
  <section class="closing-stage" aria-label="Get started with docmd">
    <div class="container">
      <div class="closing-panel arch-cell--dots">
        <div class="closing-content">
          <h2 class="section-h2" data-i18n="closing.title">Ship documentation that ages well.</h2>
          <p data-i18n="closing.sub">Point docmd at a Markdown folder and compile every knowledge surface in seconds. Open source under MIT.</p>
          <div class="hero-actions">
            <a href="https://docs.docmd.io/getting-started/quick-start" class="btn-solid" data-i18n="hero.cta">Get started</a>
            <button type="button" class="cmd-pill" onclick="copyCmd(this)" data-cmd="npx @docmd/core init" aria-label="Copy npx @docmd/core init">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <span class="cmd-text" translate="no">npx @docmd/core init</span>
              <span class="copy-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
            <a href="https://cloud.docmd.io/#early-access" target="_blank" rel="noopener" class="text-arrow" data-i18n="nav.cloudAccess">docmd Cloud →</a>
          </div>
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
          <span class="nav-logo-icon" aria-hidden="true">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
          </span>
          <span class="nav-logo-word" translate="no">docmd</span>
        </a>
        <p class="footer-tagline" data-i18n="footer.tagline">Open-source documentation compiler built for readers and machines.</p>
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
      <span>© 2026 docmd · <span data-i18n="footer.license">Released under the MIT Licence.</span></span>
      <span class="footer-build-spec" translate="no">0 KB framework JS · Built with docmd</span>
    </div>
  </div>
</footer>
<script src="/assets/js/script.js"></script>

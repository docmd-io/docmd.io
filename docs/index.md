---
title: "docmd — One source. Every knowledge surface."
description: "Documentation for humans and machines. Point docmd at a Markdown folder to compile static docs, offline semantic search, grounded AI context, and a local MCP server in milliseconds."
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
  <meta property="og:title" content="docmd — One source. Every knowledge surface.">
  <meta property="og:description" content="Documentation for humans and machines. Compile fast static docs, offline vector search, llms.txt, MCP tools, and OKF graphs from plain Markdown.">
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
      <a href="https://docs.docmd.io/release-notes/0-10-3-beta-0" class="nav-version-badge" translate="no" aria-label="docmd release notes">v{{docmd.version}}</a>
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
      <a href="/plugins/" class="nav-link" data-i18n="nav.plugins">Plugins</a>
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

<main class="home-main">

  <!-- 1. HERO: Sharp Proposition + Top-Anchored 3x3 Compiler Tree (Zero Jitter) -->
  <section class="home-hero">
    <div class="container home-hero-grid">
      <div class="home-hero-copy">
        <h1 class="home-title" data-i18n-html="hero.title">One source.<br><span class="title-accent">Every knowledge surface.</span></h1>

        <p class="home-sub" data-i18n="hero.sub">Documentation for humans and machines. Point docmd at Markdown files to compile static docs, offline vector search, AI feeds, and a local MCP server in milliseconds.</p>

        <div class="hero-cta-row">
          <a href="https://docs.docmd.io/getting-started/quick-start" class="btn-primary btn-primary--accent" data-i18n="hero.cta">Get Started</a>
          <button type="button" class="cmd-pill" onclick="copyCmd(this)" data-cmd="npx @docmd/core dev" aria-label="Copy npx @docmd/core dev">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" translate="no">npx @docmd/core dev</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>
        </div>

        <div class="hero-meta-row">
          <span data-i18n="hero.metaMit">MIT open source</span>
          <span class="meta-sep" aria-hidden="true">/</span>
          <span data-i18n="hero.metaZeroJs">0 KB framework JS</span>
          <span class="meta-sep" aria-hidden="true">/</span>
          <a href="https://live.docmd.io" target="_blank" rel="noopener" class="hero-meta-link" data-i18n="hero.tryLive">Try live editor ↗</a>
        </div>
      </div>

      <!-- Top-Anchored 3x3 Architectural Tree (9 Surfaces, Zero Crossing Lines, Fixed Caption Height) -->
      <div class="hero-tree-col" aria-label="Markdown compiles downward into nine knowledge surfaces">
        <div class="hero-tree hero-tree--3x3" id="hero-tree">
          <svg class="hero-tree-svg" viewBox="0 0 540 430" fill="none" aria-hidden="true">
            <!-- Trunk & three clean vertical columns -->
            <path class="tree-track" d="M 270 50 L 270 84" />
            <path class="tree-track" d="M 270 84 C 270 106, 90 90, 90 120" />
            <path class="tree-track" d="M 270 84 L 270 120" />
            <path class="tree-track" d="M 270 84 C 270 106, 450 90, 450 120" />

            <!-- Row 1 -> Row 2 -->
            <path class="tree-track" d="M 90 184 L 90 232" />
            <path class="tree-track" d="M 270 184 L 270 232" />
            <path class="tree-track" d="M 450 184 L 450 232" />

            <!-- Row 2 -> Row 3 -->
            <path class="tree-track" d="M 90 296 L 90 344" />
            <path class="tree-track" d="M 270 296 L 270 344" />
            <path class="tree-track" d="M 450 296 L 450 344" />

            <!-- Smooth downward light streams -->
            <path id="beam-html" class="tree-beam tree-beam--sky is-lit" pathLength="100" d="M 270 50 L 270 84 C 270 106, 90 90, 90 120" />
            <path id="beam-search" class="tree-beam tree-beam--violet" pathLength="100" d="M 270 50 L 270 120" />
            <path id="beam-assistant" class="tree-beam tree-beam--indigo" pathLength="100" d="M 270 50 L 270 84 C 270 106, 450 90, 450 120" />

            <path id="beam-llms" class="tree-beam tree-beam--emerald tree-beam--d2" pathLength="100" d="M 270 50 L 270 84 C 270 106, 90 90, 90 120 M 90 184 L 90 232" />
            <path id="beam-mcp" class="tree-beam tree-beam--amber tree-beam--d3" pathLength="100" d="M 270 50 L 270 120 M 270 184 L 270 232" />
            <path id="beam-okf" class="tree-beam tree-beam--teal tree-beam--d4" pathLength="100" d="M 270 50 L 270 84 C 270 106, 450 90, 450 120 M 450 184 L 450 232" />

            <path id="beam-openapi" class="tree-beam tree-beam--sky tree-beam--d2" pathLength="100" d="M 90 184 L 90 232 M 90 296 L 90 344" />
            <path id="beam-pwa" class="tree-beam tree-beam--teal tree-beam--d3" pathLength="100" d="M 270 184 L 270 232 M 270 296 L 270 344" />
            <path id="beam-seo" class="tree-beam tree-beam--emerald tree-beam--d4" pathLength="100" d="M 450 184 L 450 232 M 450 296 L 450 344" />
          </svg>

          <div class="tree-root">
            <span class="tree-root-badge" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            </span>
            <span class="tree-root-text">
              <span class="tree-label" translate="no">Markdown</span>
              <span class="tree-caption" data-i18n="tree.source">Single source</span>
            </span>
          </div>

          <!-- Row 1 -->
          <button type="button" class="tree-node tree-node--sky is-active" style="--nx: 16.7%; --ny: 36%;" data-beam="beam-html">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" translate="no">HTML / SPA</span></span>
            <span class="tree-caption" data-i18n="tree.html">Static docs</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.html">Static HTML and instant SPA navigation with 0 KB of React or Vue runtime.</span>
          </button>

          <button type="button" class="tree-node tree-node--violet" style="--nx: 50%; --ny: 36%;" data-beam="beam-search">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" data-i18n="tree.searchLabel">Search</span></span>
            <span class="tree-caption" data-i18n="tree.search">Offline vectors</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.search">Offline hybrid vector and keyword search running locally in a 3.2 KB client.</span>
          </button>

          <button type="button" class="tree-node tree-node--indigo" style="--nx: 83.3%; --ny: 36%;" data-beam="beam-assistant">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" data-i18n="tree.aiLabel">AI Assistant</span></span>
            <span class="tree-caption" data-i18n="tree.ai">Grounded RAG</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.assistant">Grounded AI assistant loading a 4.0 KB shell with BYOK relay or local Ollama.</span>
          </button>

          <!-- Row 2 -->
          <button type="button" class="tree-node tree-node--emerald" style="--nx: 16.7%; --ny: 62%;" data-beam="beam-llms">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" data-i18n="tree.feedsLabel">AI Feeds</span></span>
            <span class="tree-caption" translate="no">llms.txt</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.llms">Auto-generated llms.txt and llms-full.txt feeds cleaned for LLM context windows.</span>
          </button>

          <button type="button" class="tree-node tree-node--amber" style="--nx: 50%; --ny: 62%;" data-beam="beam-mcp">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" translate="no">MCP Server</span></span>
            <span class="tree-caption" data-i18n="tree.mcp">IDE &amp; agents</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.mcp">Built-in JSON-RPC MCP server answering IDE queries from cache in under 2 ms.</span>
          </button>

          <button type="button" class="tree-node tree-node--teal" style="--nx: 83.3%; --ny: 62%;" data-beam="beam-okf">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" translate="no">OKF Graph</span></span>
            <span class="tree-caption" data-i18n="tree.okf">Structured YAML</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.okf">Deterministic Open Knowledge Format YAML graph linking concepts and anchors.</span>
          </button>

          <!-- Row 3 -->
          <button type="button" class="tree-node tree-node--sky" style="--nx: 16.7%; --ny: 88%;" data-beam="beam-openapi">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" translate="no">OpenAPI</span></span>
            <span class="tree-caption" data-i18n="tree.openapi">REST explorer</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.openapi">Interactive OpenAPI and Swagger endpoint documentation rendered directly from YAML or JSON.</span>
          </button>

          <button type="button" class="tree-node tree-node--teal" style="--nx: 50%; --ny: 88%;" data-beam="beam-pwa">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" translate="no">PWA &amp; Offline</span></span>
            <span class="tree-caption" data-i18n="tree.pwa">Installable app</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.pwa">Service worker, web manifest, and file:// offline builds that work without a network.</span>
          </button>

          <button type="button" class="tree-node tree-node--emerald" style="--nx: 83.3%; --ny: 88%;" data-beam="beam-seo">
            <span class="tree-node-top"><span class="tree-dot" aria-hidden="true"></span><span class="tree-label" data-i18n="tree.seoLabel">SEO &amp; Skills</span></span>
            <span class="tree-caption" translate="no">JSON-LD · SKILL.md</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.seo">Automatic Open Graph tags, JSON-LD structured data, sitemaps, and SKILL.md agent rules.</span>
          </button>
        </div>

        <p class="hero-tree-caption" id="hero-tree-whisper" data-i18n="hero.whisper.html">Static HTML and instant SPA navigation with 0 KB of React or Vue runtime.</p>
      </div>
    </div>
  </section>


  <!-- 1B. GRAND PRODUCT PREVIEW STAGE (Split Light/Dark docmd Showcase) -->
  <section class="preview-horizon" aria-label="docmd interface preview">
    <div class="container">
      <div class="preview-stage-wrap">
        <div class="preview-frame">
          <img src="/assets/images/preview.webp" alt="docmd documentation interface in light and dark modes with workspace switcher, version selector, copy context button, and floating AI assistant bar" width="1600" height="940" loading="eager" decoding="async" />
        </div>
      </div>
    </div>

    <!-- Full-Bleed Edge-to-Edge Moving Logo Strip (Placeholder entries ready to swap) -->
    <div class="logo-horizon" aria-label="Teams and open-source tools using docmd">
      <p class="logo-horizon-label" data-i18n="logos.label">Powering docs for developer tools &amp; open-source teams</p>
      <div class="logo-marquee">
        <div class="logo-marquee-track">
          <!-- Real adopter + placeholder developer tool wordmarks (replace with confirmed logos anytime) -->
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a4 4 0 0 0-4 4v8a4 4 0 0 1-8 0"/><circle cx="18" cy="4" r="2"/></svg> <span translate="no">Lefthook</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg> <span translate="no">Kestrel DB</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg> <span translate="no">Northstar CLI</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> <span translate="no">Aether Runtime</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17 10 5l4 8 6-6"/></svg> <span translate="no">Vektor SDK</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg> <span translate="no">Stratum Cloud</span></span>
          <span class="brand-mark"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg> <span translate="no">Pulse Grid</span></span>
          <!-- Seamless loop duplicate -->
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a4 4 0 0 0-4 4v8a4 4 0 0 1-8 0"/><circle cx="18" cy="4" r="2"/></svg> <span translate="no">Lefthook</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg> <span translate="no">Kestrel DB</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg> <span translate="no">Northstar CLI</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> <span translate="no">Aether Runtime</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17 10 5l4 8 6-6"/></svg> <span translate="no">Vektor SDK</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg> <span translate="no">Stratum Cloud</span></span>
          <span class="brand-mark" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg> <span translate="no">Pulse Grid</span></span>
        </div>
      </div>
    </div>
  </section>

  <!-- 1C. BEYOND-THE-HORIZON USER STORIES CAROUSEL -->
  <section class="home-section stories-section reveal-on-scroll" aria-label="User stories">
    <div class="container">
      <div class="section-top-row">
        <div>
          <span class="section-kicker section-kicker--sky" data-i18n="stories.kicker">In Production</span>
          <h2 class="editorial-heading" data-i18n-html="stories.heading">Shipped in the open.<br><span class="title-muted">How developer teams run on docmd.</span></h2>
        </div>
        <div class="stories-nav">
          <button type="button" class="story-arrow" id="story-prev" aria-label="Previous stories">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </button>
          <button type="button" class="story-arrow" id="story-next" aria-label="Next stories">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </div>

    <div class="stories-horizon" id="stories-track">
      <article class="story-card">
        <div class="story-cover"><img src="/assets/images/stories/lefthook.svg" alt="Lefthook documentation showcase" loading="lazy" /></div>
        <div class="story-body">
          <span class="story-tag" translate="no">Lefthook · Git Hooks</span>
          <h3>Instant static docs with zero build bloat</h3>
          <p>Fast Markdown authoring with crisp navigation and instant local rebuilds for contributors.</p>
        </div>
      </article>

      <article class="story-card">
        <div class="story-cover"><img src="/assets/images/stories/kestrel.svg" alt="Kestrel DB documentation showcase" loading="lazy" /></div>
        <div class="story-body">
          <span class="story-tag" translate="no">Kestrel DB · Sample Story</span>
          <h3>Air-gapped intranet docs over file://</h3>
          <p>Ships self-contained HTML and offline semantic search directly inside enterprise bundles.</p>
        </div>
      </article>

      <article class="story-card">
        <div class="story-cover"><img src="/assets/images/stories/northstar.svg" alt="Northstar CLI documentation showcase" loading="lazy" /></div>
        <div class="story-body">
          <span class="story-tag" translate="no">Northstar CLI · Sample Story</span>
          <h3>One repo feeding readers and coding agents</h3>
          <p>Publishes versioned docs alongside llms.txt feeds and local MCP queries in a single CI pass.</p>
        </div>
      </article>

      <article class="story-card">
        <div class="story-cover"><img src="/assets/images/stories/aether.svg" alt="Aether Runtime documentation showcase" loading="lazy" /></div>
        <div class="story-body">
          <span class="story-tag" translate="no">Aether Runtime · Sample Story</span>
          <h3>Multi-project workspaces across languages</h3>
          <p>Unified navigation, OpenAPI specs, and full RTL layouts from plain Markdown folders.</p>
        </div>
      </article>

      <article class="story-card">
        <div class="story-cover"><img src="/assets/images/stories/stratum.svg" alt="Stratum Cloud documentation showcase" loading="lazy" /></div>
        <div class="story-body">
          <span class="story-tag" translate="no">Stratum Cloud · Sample Story</span>
          <h3>Grounded AI answers with KMS key privacy</h3>
          <p>Runs docmd Assistant on static pages without exposing provider API keys to the browser.</p>
        </div>
      </article>
    </div>
  </section>

  <!-- 2. VISUAL COMPONENT BENTO GALLERY (Tactile Mini-UI Scenes, Dot-Matrix Textures, Minimal Prose) -->
  <section class="home-section band-melt band-melt--ocean reveal-on-scroll" aria-label="Built-in components and authoring">
    <div class="container">
      <div class="section-top-row">
        <div>
          <span class="section-kicker section-kicker--sky" data-i18n="builtin.kicker">Authoring &amp; Built-Ins</span>
          <h2 class="editorial-heading" data-i18n-html="builtin.heading">Every component built in.<br><span class="title-muted">Write plain Markdown, ship rich UI.</span></h2>
        </div>
        <a href="/plugins/" class="section-corner-link" data-i18n="builtin.link">Browse all plugins ↗</a>
      </div>

      <!-- Visual Asymmetric Bento Grid of Live Mini-UI Scenes -->
      <div class="visual-bento">

        <!-- Tile A (Wide): Live Markdown UI Containers on Subtle Dot-Matrix Canvas -->
        <div class="bento-tile bento-tile--wide bento-tile--dots">
          <div class="bento-tile-head">
            <h3 data-i18n="bento.containers.title">Rich Markdown containers</h3>
            <p data-i18n="bento.containers.sub">Callouts, tabs, steps, cards, collapsibles, buttons, and changelogs with nothing to import.</p>
          </div>
          <div class="mini-ui-canvas">
            <div class="mini-tabs-bar">
              <span class="is-on" translate="no">npm</span>
              <span translate="no">pnpm</span>
              <span translate="no">bun</span>
            </div>
            <div class="mini-callout-demo">
              <span class="mini-callout-dot" aria-hidden="true"></span>
              <div>
                <strong>Auto-pruned per page</strong>
                <span>Unused assets never ship in your HTML bundle.</span>
              </div>
            </div>
            <div class="mini-steps-line">
              <span><b>1</b> Init</span>
              <i></i>
              <span><b>2</b> Write</span>
              <i></i>
              <span><b>3</b> Ship</span>
            </div>
          </div>
        </div>

        <!-- Tile B (Teal Tinted): Diagrams, Math & OpenAPI -->
        <div class="bento-tile bento-tile--teal">
          <div class="bento-tile-head">
            <h3 data-i18n="bento.tech.title">Diagrams, math &amp; OpenAPI</h3>
            <p data-i18n="bento.tech.sub">Mermaid, server-rendered KaTeX, REST specs, and zero-runtime MDX.</p>
          </div>
          <div class="mini-tech-visual">
            <div class="mini-api-pill"><span class="http-get">GET</span> <code translate="no">/v1/docs/search</code></div>
            <div class="mini-api-pill"><span class="http-post">POST</span> <code translate="no">/v1/ai/chat</code></div>
            <div class="mini-math-line" translate="no">cos(θ) = (A · B) / (‖A‖ ‖B‖)</div>
          </div>
        </div>

        <!-- Tile C (Warm Amber Tinted): Threads Inline Review -->
        <div class="bento-tile bento-tile--amber">
          <div class="bento-tile-head">
            <h3 data-i18n="bento.threads.title">Git-synced Threads</h3>
            <p data-i18n="bento.threads.sub">Inline review discussions stored straight alongside your Markdown.</p>
          </div>
          <div class="mini-thread-card">
            <div class="mini-thread-row">
              <span class="mini-avatar">P</span>
              <div>
                <strong>@priya</strong>
                <span>Verified RTL routes — ready to merge.</span>
              </div>
            </div>
            <div class="mini-thread-foot">
              <span class="mini-status-ok">Resolved</span>
              <code translate="no">.docmd/threads/rtl.md</code>
            </div>
          </div>
        </div>

        <!-- Tile D (Sky Tinted): Workspaces, Versioning & RTL -->
        <div class="bento-tile bento-tile--sky">
          <div class="bento-tile-head">
            <h3 data-i18n="bento.scale.title">Workspaces, versions &amp; RTL</h3>
            <p data-i18n="bento.scale.sub">Multi-project hubs, version switchers, and native bidirectional layouts.</p>
          </div>
          <div class="mini-rtl-visual">
            <div class="mini-ws-pills">
              <span class="is-on" translate="no">Core</span>
              <span translate="no">Search</span>
              <span translate="no">Assistant</span>
              <span class="mini-ver" translate="no">v0.10</span>
            </div>
            <div class="mini-rtl-sample" dir="rtl" lang="ar">
              <strong>توثيق متعدد اللغات</strong>
              <span>تخطيط كامل من اليمين إلى اليسار تلقائياً.</span>
            </div>
          </div>
        </div>

        <!-- Tile E (Emerald Tinted): Instant Add-Ons via CLI -->
        <div class="bento-tile bento-tile--emerald bento-tile--dots">
          <div class="bento-tile-head">
            <h3 data-i18n="bento.add.title">Extend in one command</h3>
            <p data-i18n="bento.add.sub">Core capabilities ship built-in. Add optional extensions anytime.</p>
          </div>
          <div class="mini-cli-card">
            <div class="mini-cli-line"><span class="cmd-prompt">$</span> <code translate="no">docmd add math pwa threads</code></div>
            <div class="mini-cli-out">✓ Registered in docmd.config.json</div>
          </div>
        </div>

      </div>

      <!-- Silky-Slow Ambient Capability Strip (Hover to Pause, Zero Buttons) -->
      <div class="cap-marquee" aria-label="Included docmd capabilities">
        <div class="cap-marquee-track">
          <span class="cap-chip">Callouts</span>
          <span class="cap-chip">Tabs</span>
          <span class="cap-chip">Steps</span>
          <span class="cap-chip">Cards &amp; Grids</span>
          <span class="cap-chip">Buttons</span>
          <span class="cap-chip">Collapsible</span>
          <span class="cap-chip">Changelog</span>
          <span class="cap-chip">Hero Blocks</span>
          <span class="cap-chip">Mermaid Diagrams</span>
          <span class="cap-chip">KaTeX Math</span>
          <span class="cap-chip">OpenAPI Explorer</span>
          <span class="cap-chip">Zero-Runtime MDX</span>
          <span class="cap-chip">Threads</span>
          <span class="cap-chip">Workspaces</span>
          <span class="cap-chip">Versioning</span>
          <span class="cap-chip">Native i18n &amp; RTL</span>
          <span class="cap-chip">PWA Offline</span>
          <span class="cap-chip">Git History</span>
          <span class="cap-chip">SEO &amp; JSON-LD</span>
          <span class="cap-chip">Iconify Icons</span>
          <!-- Seamless loop duplicate -->
          <span class="cap-chip" aria-hidden="true">Callouts</span>
          <span class="cap-chip" aria-hidden="true">Tabs</span>
          <span class="cap-chip" aria-hidden="true">Steps</span>
          <span class="cap-chip" aria-hidden="true">Cards &amp; Grids</span>
          <span class="cap-chip" aria-hidden="true">Buttons</span>
          <span class="cap-chip" aria-hidden="true">Collapsible</span>
          <span class="cap-chip" aria-hidden="true">Changelog</span>
          <span class="cap-chip" aria-hidden="true">Hero Blocks</span>
          <span class="cap-chip" aria-hidden="true">Mermaid Diagrams</span>
          <span class="cap-chip" aria-hidden="true">KaTeX Math</span>
          <span class="cap-chip" aria-hidden="true">OpenAPI Explorer</span>
          <span class="cap-chip" aria-hidden="true">Zero-Runtime MDX</span>
          <span class="cap-chip" aria-hidden="true">Threads</span>
          <span class="cap-chip" aria-hidden="true">Workspaces</span>
          <span class="cap-chip" aria-hidden="true">Versioning</span>
          <span class="cap-chip" aria-hidden="true">Native i18n &amp; RTL</span>
          <span class="cap-chip" aria-hidden="true">PWA Offline</span>
          <span class="cap-chip" aria-hidden="true">Git History</span>
          <span class="cap-chip" aria-hidden="true">SEO &amp; JSON-LD</span>
          <span class="cap-chip" aria-hidden="true">Iconify Icons</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. DUAL-READER ARCHITECTURE (Open Canvas, Tight Captions) -->
  <section class="home-section reveal-on-scroll" aria-label="Human and machine outputs">
    <div class="container">
      <div class="section-top-row">
        <div>
          <span class="section-kicker section-kicker--teal" data-i18n="stage.kicker">Dual Output Compiler</span>
          <h2 class="editorial-heading" data-i18n-html="stage.heading">Readable by people.<br><span class="title-muted">Queryable by coding agents.</span></h2>
        </div>
        <a href="https://docs.docmd.io/guides/ai/mcp-and-agent-skills" class="section-corner-link" data-i18n="stage.link">Explore AI surfaces ↗</a>
      </div>

      <div class="dual-window">
        <div class="dual-pane dual-pane--human">
          <div class="dual-pane-bar">
            <span class="dual-pane-title" data-i18n="stage.humanLabel">Human View</span>
            <span class="dual-pane-meta" translate="no">/configuration/zero-config/</span>
          </div>
          <div class="dual-human-body">
            <div class="dual-human-sidebar" aria-hidden="true">
              <div class="dh-search"><span>Search</span><kbd>⌘K</kbd></div>
              <span class="dh-item">Quick start</span>
              <span class="dh-item is-current">Zero-config</span>
              <span class="dh-item">Workspaces</span>
              <span class="dh-item">Localisation</span>
              <span class="dh-item">MCP server</span>
            </div>
            <div class="dual-human-doc">
              <h3>Zero-config routing</h3>
              <p>Drop Markdown into <code>docs/</code>. Navigation, themes, RTL layout, and search indexes build automatically.</p>
              <div class="dh-callout">
                <strong>Smart ownership</strong>
                <span>Auto-generated <code>docmd.config.json</code> tracks updates until edited by hand.</span>
              </div>
              <div class="dh-meta-strip">
                <span>45 ms rebuild</span>
                <span>0 KB framework JS</span>
                <span>file:// offline</span>
              </div>
            </div>
          </div>
        </div>

        <div class="dual-pane dual-pane--agent">
          <div class="dual-pane-bar">
            <div class="agent-tabs" role="tablist" aria-label="Machine output formats">
              <button type="button" class="agent-tab active" role="tab" aria-selected="true" data-agent="llms" translate="no">llms.txt</button>
              <button type="button" class="agent-tab" role="tab" aria-selected="false" data-agent="mcp" translate="no">MCP</button>
              <button type="button" class="agent-tab" role="tab" aria-selected="false" data-agent="okf" translate="no">OKF</button>
            </div>
            <span class="dual-pane-meta" id="agent-pane-file" translate="no">site/llms-full.txt</span>
          </div>

          <div class="agent-panel active" id="agent-llms">
            <div class="machine-kv">
              <div class="mkv-row"><span class="mkv-k"># Title</span><span class="mkv-v">Zero-config routing</span></div>
              <div class="mkv-row"><span class="mkv-k">Source</span><span class="mkv-v" translate="no">docs/configuration/zero-config.md</span></div>
              <div class="mkv-row"><span class="mkv-k">Tokens</span><span class="mkv-v">Clean Markdown — 68% fewer tokens than HTML</span></div>
            </div>
          </div>

          <div class="agent-panel" id="agent-mcp">
            <div class="machine-kv">
              <div class="mkv-row"><span class="mkv-k">Command</span><span class="mkv-v" translate="no">docmd mcp (stdio JSON-RPC)</span></div>
              <div class="mkv-row"><span class="mkv-k">Tools</span><span class="mkv-v" translate="no">search_docs · read_doc · list_docs</span></div>
              <div class="mkv-row"><span class="mkv-k">Latency</span><span class="mkv-v">1.4 ms from in-memory cache</span></div>
            </div>
          </div>

          <div class="agent-panel" id="agent-okf">
            <div class="machine-kv">
              <div class="mkv-row"><span class="mkv-k">Bundle</span><span class="mkv-v" translate="no">site/okf/index.yaml</span></div>
              <div class="mkv-row"><span class="mkv-k">Concept</span><span class="mkv-v" translate="no">zero-config-routing</span></div>
              <div class="mkv-row"><span class="mkv-k">Anchors</span><span class="mkv-v" translate="no">workspaces · versioning · ownership</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="four-col-strip">
        <div class="strip-col">
          <h3 data-i18n="stage.c1.title">llms.txt feeds</h3>
          <p data-i18n="stage.c1.desc">Clean Markdown streams emitted on every build.</p>
        </div>
        <div class="strip-col">
          <h3 data-i18n="stage.c2.title">Local MCP server</h3>
          <p data-i18n="stage.c2.desc">Cursor &amp; Claude query your docs in under 2 ms.</p>
        </div>
        <div class="strip-col">
          <h3 data-i18n="stage.c3.title">OKF knowledge graph</h3>
          <p data-i18n="stage.c3.desc">Structured YAML concepts for RAG pipelines.</p>
        </div>
        <div class="strip-col">
          <h3 data-i18n="stage.c4.title">Agent skills</h3>
          <p data-i18n="stage.c4.desc">Ship <code>SKILL.md</code> rules for AI contributors.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. INDEPENDENT SECTION: docmd Search (Dotted Violet Canvas, Metric Pills, Live Palette) -->
  <section class="home-section band-search reveal-on-scroll" id="search-engine" aria-label="docmd Search">
    <div class="container">
      <div class="product-section-grid">
        <div class="product-section-copy">
          <span class="section-kicker section-kicker--violet" translate="no">docmd Search</span>
          <h2 class="editorial-heading" data-i18n-html="searchSec.heading">Search by meaning,<br><span class="title-muted">right inside the browser.</span></h2>
          <p class="section-lead" data-i18n="searchSec.desc">Compile int8 vectors at build time and fuse them with keyword search in a tiny client — zero cloud APIs, zero query logs, full offline support.</p>

          <div class="metric-row">
            <div class="metric-chip metric-chip--violet">
              <strong>&lt; 1 ms</strong>
              <span>In-memory query</span>
            </div>
            <div class="metric-chip metric-chip--violet">
              <strong>3.2 KB</strong>
              <span>Gzipped client</span>
            </div>
            <div class="metric-chip metric-chip--violet">
              <strong>Offline</strong>
              <span>Multilingual &amp; private</span>
            </div>
          </div>

          <div class="product-section-actions">
            <button type="button" class="cmd-pill cmd-pill--violet" onclick="copyCmd(this)" data-cmd="npm install docmd-search" aria-label="Copy npm install docmd-search">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <span class="cmd-text" translate="no">npm install docmd-search</span>
              <span class="copy-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
            <a href="https://docs.docmd.io/search/" class="section-corner-link section-corner-link--violet" data-i18n="searchSec.link">Read Search docs ↗</a>
          </div>
        </div>

        <div class="product-section-demo">
          <div class="live-search-box live-search-box--violet">
            <div class="live-search-input-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="search" id="home-live-search" value="offline vector" aria-label="Try live semantic search" placeholder="Try: mcp, rtl, docusaurus…">
              <span class="live-search-ms" id="home-live-ms">0.3 ms</span>
            </div>
            <div class="search-preset-chips" aria-label="Sample search queries">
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
            <div class="demo-panel-foot">
              <span>Hybrid BM25 + Cosine Vector</span>
              <span>Zero telemetry</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. INDEPENDENT SECTION: docmd Assistant (Indigo/Emerald Reversed Visual Stage) -->
  <section class="home-section band-assistant reveal-on-scroll" id="ai-assistant" aria-label="docmd Assistant">
    <div class="container">
      <div class="product-section-grid product-section-grid--reverse">
        <div class="product-section-demo">
          <div class="live-ai-box live-ai-box--indigo">
            <div class="live-ai-top">
              <span class="live-ai-status"><span class="status-pulse" aria-hidden="true"></span> Grounded RAG Console</span>
              <span class="live-ai-size" translate="no">4.0 KB lazy shell</span>
            </div>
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
        </div>

        <div class="product-section-copy">
          <span class="section-kicker section-kicker--indigo" translate="no">docmd Assistant</span>
          <h2 class="editorial-heading" data-i18n-html="assistantSec.heading">Grounded AI answers.<br><span class="title-muted">Your keys never touch the browser.</span></h2>
          <p class="section-lead" data-i18n="assistantSec.desc">Retrieves exact passages from your compiled index and cites every reply back to source pages — locally with Ollama or across cloud providers via <code>aiplug</code>.</p>

          <div class="metric-row">
            <div class="metric-chip metric-chip--indigo">
              <strong>4.0 KB</strong>
              <span>Lazy initial shell</span>
            </div>
            <div class="metric-chip metric-chip--indigo">
              <strong>BYOK KMS</strong>
              <span>Static host relay</span>
            </div>
            <div class="metric-chip metric-chip--indigo">
              <strong>Local</strong>
              <span>Ollama &amp; custom APIs</span>
            </div>
          </div>

          <div class="product-section-actions">
            <button type="button" class="cmd-pill cmd-pill--indigo" onclick="copyCmd(this)" data-cmd="npm install docmd-assistant" aria-label="Copy npm install docmd-assistant">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <span class="cmd-text" translate="no">npm install docmd-assistant</span>
              <span class="copy-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
            <a href="https://docs.docmd.io/assistant/" class="section-corner-link section-corner-link--indigo" data-i18n="assistantSec.link">Read Assistant docs ↗</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. VISUAL CHARTS & GRAPHS COMPARISON (#compare — NO BORING TABLE!) -->
  <section class="home-section band-melt band-melt--slate reveal-on-scroll" id="compare" aria-label="Visual comparison charts">
    <div class="container">
      <div class="section-top-row">
        <div>
          <span class="section-kicker section-kicker--sky" data-i18n="compare.kicker">Visual Comparison</span>
          <h2 class="editorial-heading" data-i18n-html="compare.heading">How docmd stacks up.<br><span class="title-muted">Purpose-built compiler, measured side by side.</span></h2>
        </div>
        <a href="https://docs.docmd.io/comparison/" class="section-corner-link" data-i18n="compare.link">Full comparison report ↗</a>
      </div>

      <div class="charts-grid">
        <!-- Chart 1: Client JS Runtime Shipped -->
        <div class="chart-card chart-card--dots">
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

        <!-- Chart 2: Incremental Dev Rebuild -->
        <div class="chart-card">
          <div class="chart-head">
            <h3 data-i18n="chart.speed.title">Incremental dev rebuild</h3>
            <span class="chart-unit" data-i18n="chart.speed.unit">Milliseconds per edit</span>
          </div>
          <div class="bar-chart" role="img" aria-label="docmd rebuilds in 45 ms compared to VitePress, Starlight, and Docusaurus">
            <div class="bar-row is-hero">
              <span class="bar-label" translate="no">docmd</span>
              <div class="bar-track"><div class="bar-fill bar-fill--emerald" style="--w: 8%;"></div></div>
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
          <p class="chart-foot-note" data-i18n="chart.speed.note">Measured locally on incremental Markdown edits with cold-boot cache warmed.</p>
        </div>

        <!-- Chart 3: Native Built-In Capabilities Ring Matrix -->
        <div class="chart-card chart-card--wide">
          <div class="chart-head">
            <h3 data-i18n="chart.cov.title">What ships built-in out of the box</h3>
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
              <strong>Offline vector search</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-part" title="Plugin / Paid"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Paid cloud"></i></span>
            </div>
            <div class="rm-row">
              <strong>Local MCP, llms.txt &amp; OKF</strong>
              <span class="rm-docmd"><i class="dot-yes" title="All built-in"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-part" title="Paid tier"></i></span>
            </div>
            <div class="rm-row">
              <strong>Zero-config &amp; file:// offline</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Partial"></i></span>
              <span><i class="dot-no" title="Cloud only"></i></span>
            </div>
            <div class="rm-row">
              <strong>MIT self-hosted freedom</strong>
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

  <!-- 7. ONE-COMMAND MIGRATION + INDEPENDENT MICRO-LIBRARIES -->
  <section class="home-section reveal-on-scroll" aria-label="Migration and independent micro-libraries">
    <div class="container">
      <div class="migrate-banner bento-tile--dots">
        <div class="migrate-left">
          <span class="section-kicker section-kicker--emerald" data-i18n="migrate.kicker">Zero-Friction Switch</span>
          <h2 class="editorial-heading" data-i18n-html="migrate.heading">Bring your existing docs.<br><span class="title-muted">Keep your Markdown, history, and URLs.</span></h2>
          <p class="migrate-desc" id="mig-desc" data-i18n="migrate.desc">Converts sidebars, preserves assets, rewrites admonitions to callouts, and writes a clean config.</p>
          <div class="migrate-tabs" role="tablist" aria-label="Migrate from">
            <button type="button" class="mig-tab active" role="tab" aria-selected="true" data-mig="docusaurus">Docusaurus</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="vitepress">VitePress</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="mkdocs">MkDocs</button>
            <button type="button" class="mig-tab" role="tab" aria-selected="false" data-mig="starlight">Starlight</button>
          </div>
        </div>

        <div class="migrate-right">
          <button type="button" class="cmd-pill cmd-pill--wide" onclick="copyCmd(this)" data-cmd="npx @docmd/core migrate" id="mig-cmd-btn" aria-label="Copy migration command">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" id="mig-cmd-text" translate="no">npx @docmd/core migrate</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>
          <ul class="migrate-checks" id="mig-checks">
            <li>Preserves <code>static/</code> assets and image paths</li>
            <li>Converts <code>sidebars.js</code> into clean navigation</li>
            <li>Maps Docusaurus admonitions to native callouts</li>
          </ul>
          <a href="https://docs.docmd.io/migration/overview" class="section-corner-link" data-i18n="migrate.link">Migration guides ↗</a>
        </div>
      </div>

      <div class="libs-directory">
        <div class="libs-dir-head">
          <div>
            <h3 data-i18n="libs.title">Independent micro-libraries that power docmd</h3>
            <p data-i18n="libs.sub">Published standalone under MIT — use them inside docmd or directly in your own stack.</p>
          </div>
          <a href="https://docs.docmd.io/supporting-libraries/" class="section-corner-link" data-i18n="libs.link">All libraries ↗</a>
        </div>
        <div class="libs-grid">
          <a href="https://docs.docmd.io/lite-template/" class="lib-row lib-row--sky" target="_blank" rel="noopener">
            <strong translate="no">lite-template</strong>
            <span>470k renders/sec · LRU-cached EJS</span>
          </a>
          <a href="https://docs.docmd.io/lite-matter/" class="lib-row lib-row--violet" target="_blank" rel="noopener">
            <strong translate="no">lite-matter</strong>
            <span>114k docs/sec · O(1) frontmatter</span>
          </a>
          <a href="https://docs.docmd.io/lite-hl/" class="lib-row lib-row--amber" target="_blank" rel="noopener">
            <strong translate="no">lite-hl</strong>
            <span>250k blocks/sec · Zero-dep highlighter</span>
          </a>
          <a href="https://docs.docmd.io/lite-mdx/" class="lib-row lib-row--teal" target="_blank" rel="noopener">
            <strong translate="no">lite-mdx</strong>
            <span>877k pages/sec · Hardened MDX</span>
          </a>
          <a href="https://docs.docmd.io/embed-lite/" class="lib-row lib-row--emerald" target="_blank" rel="noopener">
            <strong translate="no">embed-lite</strong>
            <span>Privacy-first media embeds</span>
          </a>
          <a href="https://docs.docmd.io/aiplug/" class="lib-row lib-row--indigo" target="_blank" rel="noopener">
            <strong translate="no">aiplug</strong>
            <span>Unified LLM SDK &amp; server</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. COMMUNITY, FAQ & CLOSING -->
  <section class="home-section band-melt band-melt--quiet reveal-on-scroll" aria-label="Community and FAQ">
    <div class="container">
      <div class="community-row">
        <div class="community-contributors">
          <h3 data-i18n="community.contributors">Built with open-source contributors</h3>
          <div class="contributors-grid" id="contributors-container"></div>
        </div>
        <div class="community-sponsors">
          <div class="sponsors-head">
            <h3 data-i18n="community.sponsors">Supported by sponsors</h3>
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" data-i18n="community.becomeSponsor">Sponsor on GitHub ↗</a>
          </div>
          <div class="sponsors-grid" id="sponsors-container"></div>
        </div>
      </div>

      <div class="faq-block">
        <h2 class="editorial-heading" data-i18n="faq.title">Frequently asked questions</h2>
        <div class="faq-list">
          <details class="faq-item">
            <summary data-i18n="faq.q1">How is docmd different from Docusaurus, VitePress, or Starlight?</summary>
            <div class="faq-answer" data-i18n-html="faq.a1">Those tools bundle a React, Vue, or Astro runtime and lean on external services for semantic search and AI. docmd compiles every surface from one Markdown folder with its own fast engine and 0 KB of framework JS.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q2">Do I need a config file to start?</summary>
            <div class="faq-answer" data-i18n-html="faq.a2">No. Run <code>npx @docmd/core dev</code> in any folder containing Markdown files. Navigation, themes, and search build automatically.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q3">How do Cursor, Claude Code, and Windsurf read my docs?</summary>
            <div class="faq-answer" data-i18n-html="faq.a3">Point your IDE at <code>npx @docmd/core mcp</code> to query your Markdown locally in under 2 ms, alongside generated <code>llms.txt</code> and <code>OKF</code> bundles.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q4">Can my site run completely offline or air-gapped?</summary>
            <div class="faq-answer" data-i18n-html="faq.a4">Yes. Compiled sites open over <code>file://</code>, semantic search runs in browser memory, and docmd Assistant connects straight to local Ollama.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q5">Is docmd free for commercial projects?</summary>
            <div class="faq-answer" data-i18n-html="faq.a5">Yes. The compiler, plugins, and companion micro-libraries are all open source under MIT.</div>
          </details>
        </div>
      </div>
    </div>
  </section>

  <!-- 9. CLOSING BANNER -->
  <section class="home-closing" aria-label="Get started">
    <div class="container">
      <div class="closing-box bento-tile--dots">
        <div class="closing-copy">
          <h2 class="editorial-heading" data-i18n="closing.title">Start from a single Markdown folder.</h2>
          <p data-i18n="closing.sub">Compile static docs, offline semantic search, llms.txt feeds, and a local MCP server in seconds. Free and open source under MIT.</p>
          <div class="hero-cta-row">
            <a href="https://docs.docmd.io/getting-started/quick-start" class="btn-primary btn-primary--accent" data-i18n="hero.cta">Get Started</a>
            <button type="button" class="cmd-pill" onclick="copyCmd(this)" data-cmd="npx @docmd/core init" aria-label="Copy npx @docmd/core init">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <span class="cmd-text" translate="no">npx @docmd/core init</span>
              <span class="copy-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
            <a href="https://cloud.docmd.io/#early-access" class="hero-text-link" target="_blank" rel="noopener" data-i18n="nav.cloudAccess">Join Cloud Access ↗</a>
          </div>
        </div>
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

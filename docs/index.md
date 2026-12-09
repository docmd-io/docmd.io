---
title: "docmd — Documentation for Humans & AI Agents"
description: "One source. Every surface. Turn plain Markdown into fast docs for humans, offline vector search, llms.txt feeds, OKF knowledge graphs, and an IDE MCP server."
titleAppend: false
noStyle: true
keywords:
  - "docmd"
  - "markdown documentation"
  - "documentation for AI agents"
  - "knowledge surface"
  - "documentation compiler"
  - "offline vector search"
  - "mcp documentation server"
  - "llms.txt generator"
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
  <meta property="og:title" content="docmd — Documentation for Humans & AI Agents">
  <meta property="og:description" content="One source. Every surface. Turn plain Markdown into fast docs for humans, offline vector search, llms.txt feeds, OKF knowledge graphs, and an IDE MCP server.">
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
                <strong data-i18n="nav.editor">Live Playground</strong>
                <small data-i18n="nav.editorDesc">Test Markdown in the browser</small>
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

  <!-- 1. HERO + VISUAL 3x3 COMPILER GRAPH -->
  <section class="hero-stage">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 class="hero-display" data-i18n-html="hero.title">Compile Markdown into<br><span class="display-sub">fast docs, search, and AI.</span></h1>

        <p class="hero-lead" data-i18n="hero.sub">One source for zero-framework HTML, offline vector search, and local MCP tools.</p>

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
          <span aria-hidden="true">·</span>
          <span data-i18n="hero.metaOffline">Offline ready</span>
          <span aria-hidden="true">·</span>
          <a href="https://live.docmd.io" target="_blank" rel="noopener" data-i18n="hero.tryLive">Live playground</a>
        </div>
      </div>

      <!-- Locked-Height 3x3 Visual Compiler Schematic (0px Shift) -->
      <div class="hero-schematic" aria-label="One Markdown source compiles into nine documentation surfaces">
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
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.html">Instant static HTML with 0 KB of client framework JS.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 36%;" data-beam="beam-search">
            <span class="tree-label" data-i18n="tree.searchLabel">Search</span>
            <span class="tree-caption" data-i18n="tree.search">Int8 vectors</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.search">Offline hybrid vector and BM25 search in a 3.2 KB client.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 36%;" data-beam="beam-assistant">
            <span class="tree-label" data-i18n="tree.aiLabel">Assistant</span>
            <span class="tree-caption" data-i18n="tree.ai">Grounded RAG</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.assistant">Grounded answers via local Ollama or encrypted BYOK relay.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 16.5%; --ny: 62%;" data-beam="beam-llms">
            <span class="tree-label" translate="no">llms.txt</span>
            <span class="tree-caption" data-i18n="tree.feedsLabel">LLM streams</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.llms">Clean Markdown streams emitted on every build.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 62%;" data-beam="beam-mcp">
            <span class="tree-label" translate="no">MCP Server</span>
            <span class="tree-caption" data-i18n="tree.mcp">JSON-RPC</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.mcp">Local JSON-RPC tools answering IDE queries in under 2 ms.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 62%;" data-beam="beam-okf">
            <span class="tree-label" translate="no">OKF Graph</span>
            <span class="tree-caption" data-i18n="tree.okf">YAML schema</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.okf">Structured YAML concept graph for downstream RAG pipelines.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 16.5%; --ny: 88%;" data-beam="beam-openapi">
            <span class="tree-label" translate="no">OpenAPI</span>
            <span class="tree-caption" data-i18n="tree.openapi">REST specs</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.openapi">Interactive REST explorers compiled directly from YAML or JSON.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 50%; --ny: 88%;" data-beam="beam-pwa">
            <span class="tree-label" translate="no">Offline PWA</span>
            <span class="tree-caption" data-i18n="tree.pwa">Service worker</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.pwa">Installable PWA cache and self-contained file:// builds.</span>
          </button>

          <button type="button" class="tree-node" style="--nx: 83.5%; --ny: 88%;" data-beam="beam-seo">
            <span class="tree-label" data-i18n="tree.seoLabel">SEO &amp; Skills</span>
            <span class="tree-caption" translate="no">JSON-LD · SKILL.md</span>
            <span class="sr-only" data-whisper-text data-i18n="hero.whisper.seo">Open Graph metadata, sitemaps, and SKILL.md agent instructions.</span>
          </button>
        </div>

        <p class="hero-tree-caption" id="hero-tree-whisper" data-i18n="hero.whisper.html">Instant static HTML with 0 KB of client framework JS.</p>
      </div>
    </div>

    <!-- Product Showcase Frame (preview.webp) -->
    <div class="container showcase-container">
      <div class="browser-bezel">
        <div class="browser-topbar" aria-hidden="true">
          <div class="bezel-brand">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path><line x1="16" y1="8" x2="2" y2="22"></line><line x1="17.5" y1="15" x2="9" y2="15"></line></svg>
            <span translate="no">docs.docmd.io</span>
            <span class="bezel-status"><i></i><span translate="no">0 KB FRAMEWORK JS</span></span>
          </div>
          <div class="browser-meta" translate="no">45 ms rebuild · Light &amp; Dark</div>
        </div>
        <div class="browser-viewport">
          <img src="/assets/images/preview.webp" alt="docmd documentation interface in light and dark modes with workspace switcher, version selector, copy context button, and AI assistant" width="1600" height="940" loading="eager" decoding="async" />
        </div>
      </div>
    </div>

    <!-- Adopters Horizon -->
    <div class="adopter-strip" aria-label="Projects and teams building with docmd">
      <div class="logo-marquee">
        <div class="logo-marquee-track">
          <span class="adopter-label" data-i18n="logos.label">Powering docs for</span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 4a4 4 0 0 0-4 4v8a4 4 0 0 1-8 0"/><circle cx="18" cy="4" r="2"/></svg> <span translate="no">Lefthook</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"/></svg> <span translate="no">Kestrel DB</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></svg> <span translate="no">Northstar CLI</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/></svg> <span translate="no">Aether Runtime</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 17 10 5l4 8 6-6"/></svg> <span translate="no">Vektor SDK</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="5" rx="1.5"/><rect x="3" y="15" width="18" height="5" rx="1.5"/></svg> <span translate="no">Stratum Cloud</span></span>
          <span class="brand-mark"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 12h4l3-7 4 14 3-7h4"/></svg> <span translate="no">Pulse Grid</span></span>
          <span class="adopter-label" aria-hidden="true" data-i18n="logos.label">Powering docs for</span>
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

  <!-- 2. CENTRED HEADER + LOCKED-PROPORTION VISUAL MULTI-SURFACE WORKBENCH -->
  <section class="section-block section-melt" aria-label="One source every surface">
    <div class="container">
      <div class="section-head section-head--center">
        <h2 class="section-h2" data-i18n="stage.heading">One source. Every surface.</h2>
        <p class="section-sub" data-i18n="stage.sub">Edit a single Markdown file to update your web docs, LLM stream, IDE MCP server, and concept graph.</p>
      </div>

      <div class="workbench" id="compiler-workbench">
        <!-- Left: Minimal 7-Line Source Mockup -->
        <div class="wb-pane wb-pane--src">
          <div class="wb-bar">
            <span class="wb-file" translate="no">docs/routing.md</span>
            <span class="wb-tag" data-i18n="wb.source">Markdown</span>
          </div>
          <div class="wb-minimal-src" translate="no">
            <div class="wb-line wb-line--dim">---</div>
            <div class="wb-line"><span class="c-key">title:</span> Zero-config routing</div>
            <div class="wb-line wb-line--dim">---</div>
            <div class="wb-line wb-line--gap">Drop files into <span class="c-acc">`docs/`</span> to build routes and search.</div>
            <div class="wb-line wb-line--gap"><span class="c-key">::: callout info</span> Smart config</div>
            <div class="wb-line">Tracks new locales until edited by hand.</div>
            <div class="wb-line"><span class="c-key">:::</span></div>
          </div>
        </div>

        <!-- Right: 4 Graphical Surface Mockups in Locked CSS Grid Stack (0.0px Height Shift) -->
        <div class="wb-pane wb-pane--out">
          <div class="wb-bar">
            <div class="agent-tabs" role="tablist" aria-label="Compiled surfaces">
              <button type="button" class="agent-tab active" id="tab-agent-ui" role="tab" aria-selected="true" data-agent="ui" data-i18n="wb.tabUi">Site UI</button>
              <button type="button" class="agent-tab" id="tab-agent-llms" role="tab" aria-selected="false" tabindex="-1" data-agent="llms" translate="no">llms.txt</button>
              <button type="button" class="agent-tab" id="tab-agent-mcp" role="tab" aria-selected="false" tabindex="-1" data-agent="mcp" translate="no">MCP</button>
              <button type="button" class="agent-tab" id="tab-agent-okf" role="tab" aria-selected="false" tabindex="-1" data-agent="okf" translate="no">OKF</button>
            </div>
            <span class="wb-file" id="agent-pane-file" translate="no">site/routing/index.html</span>
          </div>

          <div class="stage-stack wb-stage-stack">
            <!-- Panel 1: Minimal Doc UI Mockup -->
            <div class="stage-pane is-active" id="agent-ui" role="tabpanel" aria-labelledby="tab-agent-ui">
              <div class="mock-doc-ui">
                <div class="mock-doc-nav" aria-hidden="true">
                  <span class="sk-line sk-w60"></span>
                  <span class="sk-line sk-w85 is-hi"></span>
                  <span class="sk-line sk-w70"></span>
                  <span class="sk-line sk-w50"></span>
                </div>
                <div class="mock-doc-main">
                  <span class="mock-crumb" translate="no">Guides / Routing</span>
                  <h3>Zero-config routing</h3>
                  <p>Drop files into <code>docs/</code> to build routes and search.</p>
                  <div class="mock-callout-bar">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    <span><strong>Smart config</strong> — Tracks new locales automatically.</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Panel 2: Visual Token-Compression Mockup (llms.txt) -->
            <div class="stage-pane" id="agent-llms" role="tabpanel" aria-labelledby="tab-agent-llms">
              <div class="mock-llms">
                <div class="mock-llms-head">
                  <span class="mock-pill" translate="no">/llms.txt</span>
                  <span class="mock-pill" translate="no">/llms-full.txt</span>
                  <span class="mock-stat-accent">−71% tokens</span>
                </div>
                <div class="mock-bars">
                  <div class="mock-bar-row">
                    <span>Raw HTML</span>
                    <div class="mock-bar-track"><i style="width: 94%"></i></div>
                    <code translate="no">14.2k</code>
                  </div>
                  <div class="mock-bar-row is-accent">
                    <span translate="no">llms.txt</span>
                    <div class="mock-bar-track"><i style="width: 27%"></i></div>
                    <code translate="no">4.1k</code>
                  </div>
                </div>
                <p class="mock-caption">Navigation chrome stripped automatically on every build.</p>
              </div>
            </div>

            <!-- Panel 3: Visual IDE MCP Tool Call Mockup -->
            <div class="stage-pane" id="agent-mcp" role="tabpanel" aria-labelledby="tab-agent-mcp">
              <div class="mock-mcp">
                <div class="mock-mcp-flow">
                  <div class="mock-mcp-node">
                    <span class="mock-node-k">IDE Agent</span>
                    <strong translate="no">search_docs("routing")</strong>
                  </div>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  <div class="mock-mcp-node is-hit">
                    <span class="mock-node-k">Local index</span>
                    <strong translate="no">1.4 ms · 3 matches</strong>
                  </div>
                </div>
                <button type="button" class="cmd-pill cmd-pill--wide" onclick="copyCmd(this)" data-cmd="npx @docmd/core mcp" aria-label="Copy npx @docmd/core mcp">
                  <span class="cmd-prompt" aria-hidden="true">$</span>
                  <span class="cmd-text" translate="no">npx @docmd/core mcp</span>
                  <span class="copy-icon" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  </span>
                </button>
              </div>
            </div>

            <!-- Panel 4: Visual OKF Concept Graph SVG -->
            <div class="stage-pane" id="agent-okf" role="tabpanel" aria-labelledby="tab-agent-okf">
              <div class="mock-okf">
                <svg class="mock-okf-svg" viewBox="0 0 380 132" fill="none" aria-hidden="true">
                  <line x1="190" y1="66" x2="74" y2="28" class="okf-edge"/>
                  <line x1="190" y1="66" x2="306" y2="28" class="okf-edge"/>
                  <line x1="190" y1="66" x2="74" y2="104" class="okf-edge"/>
                  <line x1="190" y1="66" x2="306" y2="104" class="okf-edge"/>
                  <rect x="20" y="12" width="108" height="30" rx="7" class="okf-leaf"/>
                  <text x="74" y="31" text-anchor="middle" class="okf-txt">workspaces</text>
                  <rect x="252" y="12" width="108" height="30" rx="7" class="okf-leaf"/>
                  <text x="306" y="31" text-anchor="middle" class="okf-txt">i18n-rtl</text>
                  <rect x="20" y="88" width="108" height="30" rx="7" class="okf-leaf"/>
                  <text x="74" y="107" text-anchor="middle" class="okf-txt">vector-index</text>
                  <rect x="252" y="88" width="108" height="30" rx="7" class="okf-leaf"/>
                  <text x="306" y="107" text-anchor="middle" class="okf-txt">smart-config</text>
                  <rect x="132" y="48" width="116" height="36" rx="9" class="okf-hub"/>
                  <text x="190" y="70" text-anchor="middle" class="okf-txt okf-txt--hub">routing</text>
                </svg>
                <p class="mock-caption" translate="no">site/okf/index.yaml · Deterministic concept graph</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 3. GRAPHICAL 3x2 COMPONENT BENTO (ZERO NESTED BORDERS, ZERO SHIFT) -->
  <section class="section-block" aria-label="Built-in authoring capabilities">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-h2" data-i18n="builtin.heading">Built-in components. Zero imports.</h2>
          <p class="section-sub" data-i18n="builtin.sub">Author rich interactive layouts in plain Markdown without React boilerplate.</p>
        </div>
        <a href="/plugins/" class="text-arrow" data-i18n="builtin.link">Browse extensions</a>
      </div>

      <div class="arch-grid">
        <!-- Cell 1: Containers -->
        <div class="arch-cell arch-cell--dots" id="cell-containers">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.containers.title">Markdown UI containers</h3>
            <p data-i18n="bento.containers.sub">Synced tabs, callouts, steps, cards, and changelogs.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-tabs-bar" role="group" aria-label="Package manager tabs">
              <button type="button" class="mini-tab-btn is-on" data-pkg-cmd="npx @docmd/core dev" translate="no">npm</button>
              <button type="button" class="mini-tab-btn" data-pkg-cmd="pnpm dlx @docmd/core dev" translate="no">pnpm</button>
              <button type="button" class="mini-tab-btn" data-pkg-cmd="bunx @docmd/core dev" translate="no">bun</button>
            </div>
            <div class="visual-cmd-strip"><code id="cell-pkg-code" translate="no">$ npx @docmd/core dev</code></div>
            <div class="mini-steps-line" aria-hidden="true">
              <span><b>1</b> Init</span><i></i><span><b>2</b> Write</span><i></i><span><b>3</b> Ship</span>
            </div>
          </div>
        </div>

        <!-- Cell 2: Diagrams & Math -->
        <div class="arch-cell" id="cell-diagrams">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.tech.title">Diagrams &amp; server math</h3>
            <p data-i18n="bento.tech.sub">Code-split Mermaid graphs and build-time KaTeX.</p>
          </div>
          <div class="cell-stage">
            <svg class="mini-flow-svg" viewBox="0 0 280 44" fill="none" aria-hidden="true">
              <rect x="2" y="8" width="68" height="28" rx="6" class="mf-node"/>
              <text x="36" y="26" text-anchor="middle" class="mf-txt">.md</text>
              <path d="M 72 22 L 104 22" class="mf-edge"/>
              <rect x="106" y="8" width="68" height="28" rx="6" class="mf-node mf-node--hi"/>
              <text x="140" y="26" text-anchor="middle" class="mf-txt mf-txt--hi">docmd</text>
              <path d="M 176 22 L 208 22" class="mf-edge"/>
              <rect x="210" y="8" width="68" height="28" rx="6" class="mf-node"/>
              <text x="244" y="26" text-anchor="middle" class="mf-txt">HTML</text>
            </svg>
            <div class="visual-math-strip" translate="no">α · BM25 + (1 − α) · cos(θ)</div>
          </div>
        </div>

        <!-- Cell 3: OpenAPI & MDX -->
        <div class="arch-cell arch-cell--dots" id="cell-openapi">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.api.title">OpenAPI &amp; static MDX</h3>
            <p data-i18n="bento.api.sub">Interactive REST explorers and build-time JSX.</p>
          </div>
          <div class="cell-stage">
            <div class="visual-api-row">
              <span class="http-get" translate="no">GET</span>
              <code translate="no">/v1/docs/search</code>
              <span class="api-ms">200 · 0.4 ms</span>
            </div>
            <div class="visual-api-row">
              <span class="http-post" translate="no">POST</span>
              <code translate="no">/v1/ai/chat</code>
              <span class="api-ms">200 · stream</span>
            </div>
          </div>
        </div>

        <!-- Cell 4: Workspaces & Versions -->
        <div class="arch-cell" id="cell-workspaces">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.scale.title">Workspaces &amp; versioning</h3>
            <p data-i18n="bento.scale.sub">Multiple products and releases in one shell.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-ws-pills" role="group" aria-label="Workspace switcher">
              <button type="button" class="mini-ws-btn is-on" data-ws="core" translate="no">Core</button>
              <button type="button" class="mini-ws-btn" data-ws="search" translate="no">Search</button>
              <button type="button" class="mini-ws-btn" data-ws="ai" translate="no">AI</button>
              <button type="button" class="mini-ver-btn" id="cell-ver-btn" data-ver="v0.10" aria-label="Toggle version">
                <span id="cell-ver-label" translate="no">v0.10</span>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
              </button>
            </div>
            <div class="visual-route-strip" id="cell-ws-route" translate="no">docs.docmd.io/v0.10/core/</div>
          </div>
        </div>

        <!-- Cell 5: Visual LTR <-> RTL Layout Mirror Mockup -->
        <div class="arch-cell arch-cell--dots" id="cell-i18n">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.rtl.title">Localisation &amp; native RTL</h3>
            <p data-i18n="bento.rtl.sub">Automatic layout mirroring across locales.</p>
          </div>
          <div class="cell-stage">
            <div class="mini-tabs-bar" role="group" aria-label="Direction preview">
              <button type="button" class="mini-tab-btn is-on" data-rtl-mode="rtl" translate="no">AR · RTL</button>
              <button type="button" class="mini-tab-btn" data-rtl-mode="ltr" translate="no">EN · LTR</button>
              <button type="button" class="mini-tab-btn" data-rtl-mode="ltr-zh" translate="no">中文</button>
            </div>
            <div class="visual-rtl-frame is-rtl" id="cell-rtl-frame" aria-hidden="true">
              <div class="vrtl-side">
                <i></i><i class="is-hi"></i><i></i>
              </div>
              <div class="vrtl-body">
                <b id="cell-rtl-tag" translate="no">dir="rtl"</b>
                <span></span><span class="w70"></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Cell 6: Git-Synced Threads & CLI Add-ons -->
        <div class="arch-cell" id="cell-threads">
          <div class="arch-cell-copy">
            <h3 data-i18n="bento.threads.title">Inline Threads &amp; add-ons</h3>
            <p data-i18n="bento.threads.sub">Review discussions synced to Git plus CLI extensions.</p>
          </div>
          <div class="cell-stage">
            <div class="visual-thread-pill">
              <span class="vt-avatar" aria-hidden="true">M</span>
              <span class="vt-text">Clarify offline flag</span>
              <button type="button" class="mini-resolve-btn is-resolved" id="cell-resolve-btn" aria-pressed="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Resolved</span>
              </button>
            </div>
            <button type="button" class="visual-cli-btn" onclick="copyCmd(this)" data-cmd="docmd add math pwa threads" aria-label="Copy docmd add math pwa threads">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <code translate="no">docmd add math pwa threads</code>
              <span class="copy-icon" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. CENTRED HEADER + VISUAL SEARCH & GROUNDED AI MOCKUPS -->
  <section class="section-block section-melt" aria-label="Offline vector search and grounded AI">
    <div class="container">
      <div class="section-head section-head--center">
        <h2 class="section-h2" data-i18n="intel.heading">Private vector search and grounded AI.</h2>
        <p class="section-sub" data-i18n="intel.sub">In-browser semantic ranking paired with local Ollama or KMS-encrypted BYOK chat.</p>
      </div>

      <div class="intel-duo">
        <!-- Left: Visual Search Spotlight Mockup -->
        <div class="intel-card">
          <div class="intel-card-top">
            <div>
              <h3 data-i18n="searchSec.headingClean">Offline semantic search</h3>
              <p data-i18n="searchSec.short">Int8 vector embeddings fused with BM25 in a 3.2 KB client.</p>
            </div>
            <a href="https://docs.docmd.io/search/" class="text-arrow" data-i18n="intel.docs">Docs</a>
          </div>

          <div class="intel-widget">
            <div class="live-search-input-row">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <label for="home-live-search" class="sr-only">Test semantic search</label>
              <input type="search" id="home-live-search" value="offline vector" placeholder="Try: mcp, rtl, docusaurus…">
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
                <div class="ls-hit-copy"><strong>Offline semantic vector search</strong><span>/plugins/search</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:98%"></i></div><span class="ls-score">98%</span></div>
              </div>
              <div class="ls-hit">
                <div class="ls-hit-copy"><strong>Air-gapped &amp; file:// builds</strong><span>/deployment/offline</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:92%"></i></div><span class="ls-score">92%</span></div>
              </div>
              <div class="ls-hit">
                <div class="ls-hit-copy"><strong>Multilingual embedding models</strong><span>/search/models</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:87%"></i></div><span class="ls-score">87%</span></div>
              </div>
            </div>
          </div>

          <div class="intel-card-foot">
            <span>Zero cloud telemetry</span>
            <button type="button" class="inline-copy-cmd" onclick="copyCmd(this)" data-cmd="npm i docmd-search"><code translate="no">$ npm i docmd-search</code></button>
          </div>
        </div>

        <!-- Right: Graphical Assistant Chat Mockup (Locked .stage-stack, Zero Code Dump!) -->
        <div class="intel-card">
          <div class="intel-card-top">
            <div>
              <h3 data-i18n="assistantSec.headingClean">Grounded RAG assistant</h3>
              <p data-i18n="assistantSec.short">Cites exact passages via Ollama or encrypted Cloud BYOK.</p>
            </div>
            <a href="https://docs.docmd.io/assistant/" class="text-arrow" data-i18n="intel.docs">Docs</a>
          </div>

          <div class="intel-widget">
            <div class="live-ai-prompts" role="tablist" aria-label="Assistant deployment modes">
              <button type="button" class="live-ai-btn active" id="ai-tab-ollama" role="tab" aria-selected="true" data-ai="ollama">Local Ollama</button>
              <button type="button" class="live-ai-btn" id="ai-tab-byok" role="tab" aria-selected="false" tabindex="-1" data-ai="byok">Cloud BYOK</button>
              <button type="button" class="live-ai-btn" id="ai-tab-mcp" role="tab" aria-selected="false" tabindex="-1" data-ai="mcp">MCP Tools</button>
            </div>

            <div class="stage-stack ai-stage-stack">
              <!-- Visual Chat Mockup 1: Ollama -->
              <div class="stage-pane is-active" id="ai-pane-ollama" role="tabpanel" aria-labelledby="ai-tab-ollama">
                <div class="mock-chat">
                  <div class="mock-chat-q">How do I run docs offline?</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">localhost:11434 · llama3.3 · 100% air-gapped</span>
                  </div>
                  <div class="mock-chat-a">
                    Build with <code>docmd build --offline</code> for self-contained HTML and local vector indexes.
                    <div class="mock-cites">
                      <span translate="no">/deployment/offline.md</span>
                      <span translate="no">/assistant/ollama.md</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Visual Chat Mockup 2: Cloud BYOK -->
              <div class="stage-pane" id="ai-pane-byok" role="tabpanel" aria-labelledby="ai-tab-byok">
                <div class="mock-chat">
                  <div class="mock-chat-q">Are API keys exposed on GitHub Pages?</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">KMS Envelope · Domain allowlist · 0 client secrets</span>
                  </div>
                  <div class="mock-chat-a">
                    Never. Keys stay encrypted in hardware KMS on docmd Cloud and stream over your allowlisted domain.
                    <div class="mock-cites">
                      <span translate="no">/assistant/cloud-relay.md</span>
                      <span translate="no">/plugins/ai.md</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Visual Chat Mockup 3: MCP Tools -->
              <div class="stage-pane" id="ai-pane-mcp" role="tabpanel" aria-labelledby="ai-tab-mcp">
                <div class="mock-chat">
                  <div class="mock-chat-q">Connect Cursor to my project docs</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">JSON-RPC 2.0 · search_docs · read_doc · 1.4 ms</span>
                  </div>
                  <div class="mock-chat-a">
                    Point your IDE MCP config at <code>npx @docmd/core mcp</code> for instant cached passage retrieval.
                    <div class="mock-cites">
                      <span translate="no">/reference/mcp-server.md</span>
                      <span translate="no">/guides/agent-skills.md</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="intel-card-foot">
            <span>4.0 KB lazy shell</span>
            <button type="button" class="inline-copy-cmd" onclick="copyCmd(this)" data-cmd="npm i docmd-assistant"><code translate="no">$ npm i docmd-assistant</code></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. VISUAL PERFORMANCE BENCHMARKS (#benchmarks) -->
  <section class="section-block" id="benchmarks" aria-label="Performance benchmarks">
    <div class="container">
      <div class="section-head">
        <div>
          <h2 class="section-h2" data-i18n="compare.heading">Built for speed.</h2>
          <p class="section-sub" data-i18n="compare.sub">Zero client framework runtime and sub-50 ms incremental rebuilds.</p>
        </div>
        <a href="https://docs.docmd.io/comparison/" class="text-arrow" data-i18n="compare.link">Full comparison</a>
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
        </div>

        <div class="chart-card chart-card--wide">
          <div class="chart-head">
            <h3 data-i18n="chart.cov.title">Included out of the box</h3>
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

  <!-- 6. VISUAL MIGRATION MAP & MICRO-LIBRARIES (#migrate) -->
  <section class="section-block section-melt" id="migrate" aria-label="Migration and standalone libraries">
    <div class="container">
      <div class="foundation-split">
        <div class="migrate-card arch-cell--dots">
          <h2 class="section-h2" data-i18n="migrate.heading">Switch in one command.</h2>
          <p class="migrate-desc" data-i18n="migrate.sub">Keep your Markdown files, assets, and URL structure intact.</p>

          <div class="migrate-tabs" role="tablist" aria-label="Source framework">
            <button type="button" class="mig-tab active" id="mig-tab-docusaurus" role="tab" aria-selected="true" data-mig="docusaurus" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#25C2A0" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.4 14.2c-.8.5-2.1.8-3.5.8-2.9 0-4.9-1.8-4.9-4.6 0-2.7 2-4.8 4.9-4.8 2.4 0 4.3 1.4 4.6 3.5h-2.3c-.3-.9-1.1-1.5-2.3-1.5-1.6 0-2.6 1.2-2.6 2.8s1 2.7 2.7 2.7c.9 0 1.6-.2 2-.5v-1.2h-2v-1.7h4.2v4.5z"/></svg>
              <span>Docusaurus</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-mintlify" role="tab" aria-selected="false" tabindex="-1" data-mig="mintlify" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#18E299" d="M19.5 3.5C13.5 3.5 8.5 7 6.5 12.5c-.8 2.2-.8 4.4-.5 6.5 2.1.3 4.3.3 6.5-.5C18 16.5 21.5 11.5 21.5 5.5c0-.7-.1-1.4-.2-2-.6 0-1.2 0-1.8 0zm-9.2 12.2c2-2 4.3-4.3 7.2-6.2-2.9 2.9-5.2 5.2-6.2 7.2-.3-.3-.7-.7-1-1z"/></svg>
              <span>Mintlify</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-gitbook" role="tab" aria-selected="false" tabindex="-1" data-mig="gitbook" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3884FF" d="M4.5 5.5A2.5 2.5 0 0 1 7 3h11.5a1 1 0 0 1 1 1v14.5a1 1 0 0 1-1 1H7a2.5 2.5 0 0 1-2.5-2.5V5.5zm2.5-.5a.5.5 0 0 0-.5.5v11a.5.5 0 0 0 .5.5h10.5V5H7zm1.5 11a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm6 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></svg>
              <span>GitBook</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-mkdocs" role="tab" aria-selected="false" tabindex="-1" data-mig="mkdocs" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#526CFE" d="M3 5.5 12 2l9 3.5v13L12 22l-9-3.5v-13zm2.2 2v9.4L11 19.2V9.8L5.2 7.5zm13.6 0L13 9.8v9.4l5.8-2.3V7.5z"/></svg>
              <span>MkDocs</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-vitepress" role="tab" aria-selected="false" tabindex="-1" data-mig="vitepress" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#646CFF" d="M13.6 2 4.5 13.4h6.1L9.6 22l9.9-12h-6.2L13.6 2z"/></svg>
              <span>VitePress</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-starlight" role="tab" aria-selected="false" tabindex="-1" data-mig="starlight" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#A855F7" d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z"/></svg>
              <span>Starlight</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-nextra" role="tab" aria-selected="false" tabindex="-1" data-mig="nextra" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 4h4.2l8.1 11.4V4H20v16h-4.1L7.7 8.4V20H4V4z"/></svg>
              <span>Nextra</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-fumadocs" role="tab" aria-selected="false" tabindex="-1" data-mig="fumadocs" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#F97316" d="M12 2.5 3.5 7.4v9.2L12 21.5l8.5-4.9V7.4L12 2.5zm0 2.7 5.8 3.3-5.8 3.4-5.8-3.4L12 5.2zm-6.2 5.5 5.2 3v5.2l-5.2-3v-5.2zm12.4 0v5.2l-5.2 3v-5.2l5.2-3z"/></svg>
              <span>Fumadocs</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-vocs" role="tab" aria-selected="false" tabindex="-1" data-mig="vocs" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#8B5CF6" d="M3.5 4.5h4.3L12 15.2 16.2 4.5h4.3L14 20h-4L3.5 4.5z"/></svg>
              <span>Vocs</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-rspress" role="tab" aria-selected="false" tabindex="-1" data-mig="rspress" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#F59E0B" d="M5 4h9a5 5 0 0 1 1.6 9.7L20 20h-4.5l-3.8-5.5H8.8V20H5V4zm3.8 3.4v4h4.7a2 2 0 1 0 0-4H8.8z"/></svg>
              <span>Rspress</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-docsify" role="tab" aria-selected="false" tabindex="-1" data-mig="docsify" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#42B983" d="M5 3h8.5a6.5 6.5 0 0 1 0 13H9v5H5V3zm4 3.5v6h4.4a3 3 0 1 0 0-6H9z"/></svg>
              <span>Docsify</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-mdbook" role="tab" aria-selected="false" tabindex="-1" data-mig="mdbook" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA580C" d="M4 4.5A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 18.5v-14zm2.5-.5a.5.5 0 0 0-.5.5V16a2.5 2.5 0 0 1 1.5-.5H18V4H6.5zm1 13.5a1 1 0 0 0 0 2H18v-2H7.5z"/></svg>
              <span>mdBook</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-hugo" role="tab" aria-selected="false" tabindex="-1" data-mig="hugo" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#FF4088" d="M12 2 3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm-3.5 5.5h2.4v3.4h2.2V7.5h2.4v9h-2.4v-3.5h-2.2v3.5H8.5v-9z"/></svg>
              <span>Hugo</span>
            </button>
            <button type="button" class="mig-tab" id="mig-tab-readme" role="tab" aria-selected="false" tabindex="-1" data-mig="readme" translate="no">
              <svg class="mig-logo" viewBox="0 0 24 24" aria-hidden="true"><path fill="#018EF5" d="M3 6.5A2.5 2.5 0 0 1 5.5 4H11a2 2 0 0 1 2 2v13.5c-.8-.6-1.9-1-3-1H5.5A2.5 2.5 0 0 1 3 16V6.5zm18 0A2.5 2.5 0 0 0 18.5 4H13a2 2 0 0 0-2 2v13.5c.8-.6 1.9-1 3-1h4.5A2.5 2.5 0 0 0 21 16V6.5z"/></svg>
              <span>ReadMe</span>
            </button>
          </div>

          <!-- Visual File-Mapping Mockup in Locked .stage-stack (0.0px Height Shift!) -->
          <div class="stage-stack mig-stage-stack">
            <div class="stage-pane is-active" id="mig-pane-docusaurus" role="tabpanel" aria-labelledby="mig-tab-docusaurus">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>docusaurus.config.js</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>:::tip[Title] / sidebar_label</code><span>→</span><code class="is-to">::: callout / nav_title</code></div>
                <div class="mig-map-row"><code>docs/*.mdx + static/*</code><span>→</span><code class="is-to">docs/* + static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-mintlify" role="tabpanel" aria-labelledby="mig-tab-mintlify">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>docs.json / mint.json</code><span>→</span><code class="is-to">docmd.config.js (nav + logo)</code></div>
                <div class="mig-map-row"><code>&lt;Note&gt; / &lt;Check&gt; / &lt;CardGroup&gt;</code><span>→</span><code class="is-to">&lt;Callout&gt; / &lt;Cards&gt;</code></div>
                <div class="mig-map-row"><code>*.mdx + logo/* + favicon</code><span>→</span><code class="is-to">docs/* + static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-gitbook" role="tabpanel" aria-labelledby="mig-tab-gitbook">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>.gitbook.yaml + SUMMARY.md</code><span>→</span><code class="is-to">docmd.config.js (nav)</code></div>
                <div class="mig-map-row"><code>{% hint style="info" %}</code><span>→</span><code class="is-to">::: callout info</code></div>
                <div class="mig-map-row"><code>README.md + .gitbook/assets</code><span>→</span><code class="is-to">docs/index.md + static/</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-mkdocs" role="tabpanel" aria-labelledby="mig-tab-mkdocs">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>mkdocs.yml (nav + site_dir)</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>!!! note / ??? details</code><span>→</span><code class="is-to">::: callout / collapsible</code></div>
                <div class="mig-map-row"><code>docs/*</code><span>→</span><code class="is-to">docs/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-vitepress" role="tabpanel" aria-labelledby="mig-tab-vitepress">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>.vitepress/config.mts</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>::: details / ::: tip</code><span>→</span><code class="is-to">::: collapsible / callout</code></div>
                <div class="mig-map-row"><code>public/*</code><span>→</span><code class="is-to">static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-starlight" role="tabpanel" aria-labelledby="mig-tab-starlight">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>astro.config.mjs</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>&lt;CardGrid&gt; / &lt;Aside&gt;</code><span>→</span><code class="is-to">&lt;Cards&gt; / &lt;Callout&gt;</code></div>
                <div class="mig-map-row"><code>src/content/docs/* + public/</code><span>→</span><code class="is-to">docs/* + static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-nextra" role="tabpanel" aria-labelledby="mig-tab-nextra">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>theme.config.tsx + _meta.json</code><span>→</span><code class="is-to">docmd.config.js (nav)</code></div>
                <div class="mig-map-row"><code>pages/*.mdx / content/*</code><span>→</span><code class="is-to">docs/* (plugins.mdx)</code></div>
                <div class="mig-map-row"><code>public/*</code><span>→</span><code class="is-to">static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-fumadocs" role="tabpanel" aria-labelledby="mig-tab-fumadocs">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>source.config.ts + meta.json</code><span>→</span><code class="is-to">docmd.config.js (nav)</code></div>
                <div class="mig-map-row"><code>content/docs/*.mdx</code><span>→</span><code class="is-to">docs/* (plugins.mdx)</code></div>
                <div class="mig-map-row"><code>public/*</code><span>→</span><code class="is-to">static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-vocs" role="tabpanel" aria-labelledby="mig-tab-vocs">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>vocs.config.ts</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>:::info / :::tip / :::warning</code><span>→</span><code class="is-to">::: callout</code></div>
                <div class="mig-map-row"><code>docs/pages/* + public/*</code><span>→</span><code class="is-to">docs/* + static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-rspress" role="tabpanel" aria-labelledby="mig-tab-rspress">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>rspress.config.ts + _meta.json</code><span>→</span><code class="is-to">docmd.config.js (nav)</code></div>
                <div class="mig-map-row"><code>:::tip{title="..."}</code><span>→</span><code class="is-to">::: callout tip "..."</code></div>
                <div class="mig-map-row"><code>docs/public/*</code><span>→</span><code class="is-to">static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-docsify" role="tabpanel" aria-labelledby="mig-tab-docsify">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>index.html + _sidebar.md</code><span>→</span><code class="is-to">docmd.config.js (nav)</code></div>
                <div class="mig-map-row"><code>?&gt; / !&gt; blockquotes</code><span>→</span><code class="is-to">::: callout tip / warning</code></div>
                <div class="mig-map-row"><code>README.md + *.md</code><span>→</span><code class="is-to">docs/index.md + docs/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-mdbook" role="tabpanel" aria-labelledby="mig-tab-mdbook">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>book.toml</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>src/SUMMARY.md</code><span>→</span><code class="is-to">navigation tree</code></div>
                <div class="mig-map-row"><code>src/*.md</code><span>→</span><code class="is-to">docs/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-hugo" role="tabpanel" aria-labelledby="mig-tab-hugo">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>hugo.toml / config.toml</code><span>→</span><code class="is-to">docmd.config.js</code></div>
                <div class="mig-map-row"><code>{{&lt; callout &gt;}} / _index.md</code><span>→</span><code class="is-to">::: callout / index.md</code></div>
                <div class="mig-map-row"><code>content/docs/* + static/*</code><span>→</span><code class="is-to">docs/* + static/*</code></div>
              </div>
            </div>
            <div class="stage-pane" id="mig-pane-readme" role="tabpanel" aria-labelledby="mig-tab-readme">
              <div class="mig-map" translate="no">
                <div class="mig-map-row"><code>_order.yaml + excerpt</code><span>→</span><code class="is-to">navigation + description</code></div>
                <div class="mig-map-row"><code>&gt; 📘 / &gt; 🚧 / &gt; ❗️</code><span>→</span><code class="is-to">::: callout info/warn/danger</code></div>
                <div class="mig-map-row"><code>docs/*.md</code><span>→</span><code class="is-to">docs/*</code></div>
              </div>
            </div>
          </div>

          <button type="button" class="cmd-pill cmd-pill--wide" id="mig-cmd-btn" onclick="copyCmd(this)" data-cmd="npx @docmd/core migrate --docusaurus" aria-label="Copy npx @docmd/core migrate --docusaurus">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" id="mig-cmd-text" translate="no">npx @docmd/core migrate --docusaurus</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>

          <div class="mig-flags" translate="no" aria-label="Migration CLI flags">
            <button type="button" class="mig-flag-chip" data-mig-flag="auto"><code>--auto</code><span>detect</span></button>
            <button type="button" class="mig-flag-chip" data-mig-flag="dry-run"><code>--dry-run</code><span>preview</span></button>
            <button type="button" class="mig-flag-chip" data-mig-flag="upgrade"><code>--upgrade</code><span>config</span></button>
          </div>
        </div>

        <div class="libs-card">
          <div class="libs-card-head">
            <h3 data-i18n="libs.title">Standalone MIT micro-libraries</h3>
            <a href="https://docs.docmd.io/supporting-libraries/" class="text-arrow" data-i18n="libs.link">Overview</a>
          </div>
          <p class="libs-card-sub" data-i18n="libs.sub">Every parser, highlighter, and LLM transport ships as an independent package.</p>

          <div class="libs-spec-list">
            <a href="https://docs.docmd.io/lite-template/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-template</code>
              <span>LRU EJS compiler</span>
              <strong>470k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-matter/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-matter</code>
              <span>YAML frontmatter</span>
              <strong>114k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-hl/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-hl</code>
              <span>Syntax highlighter</span>
              <strong>250k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-mdx/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-mdx</code>
              <span>Static MDX compiler</span>
              <strong>877k/s</strong>
            </a>
            <a href="https://docs.docmd.io/embed-lite/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">embed-lite</code>
              <span>Privacy media embeds</span>
              <strong>0-cookie</strong>
            </a>
            <a href="https://docs.docmd.io/aiplug/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">aiplug</code>
              <span>Multi-LLM transport</span>
              <strong>TypeScript</strong>
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 7. COMMUNITY & COMPACT FAQ -->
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
            <a href="https://github.com/sponsors/docmd-io" target="_blank" rel="noopener" class="text-arrow" data-i18n="community.becomeSponsor">Sponsor</a>
          </div>
          <div class="sponsors-grid" id="sponsors-grid"></div>
        </div>
      </div>

      <div class="faq-split">
        <div class="faq-intro">
          <h2 class="section-h2" data-i18n="faq.title">Common questions.</h2>
          <p data-i18n="faq.sub">Ask architectural questions on GitHub Discussions.</p>
          <a href="https://github.com/orgs/docmd-io/discussions" target="_blank" rel="noopener" class="text-arrow">GitHub Discussions</a>
        </div>

        <div class="faq-list">
          <details class="faq-item">
            <summary data-i18n="faq.q1">How does docmd differ from Docusaurus, VitePress, or Starlight?</summary>
            <div class="faq-answer" data-i18n-html="faq.a1">docmd ships 0 KB of client framework JS while compiling your static site, offline vector search, <code>llms.txt</code>, and local MCP server in a single pass.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q2">Do I need a config file to start?</summary>
            <div class="faq-answer" data-i18n-html="faq.a2">No. Run <code>npx @docmd/core dev</code> in any Markdown folder — navigation, themes, and search build automatically.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q3">How do Cursor and Claude Code read my docs?</summary>
            <div class="faq-answer" data-i18n-html="faq.a3">Add <code>npx @docmd/core mcp</code> to your IDE MCP settings for sub-2 ms local queries alongside built-in <code>llms.txt</code> and <code>OKF</code> outputs.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q4">Does it run offline or on air-gapped networks?</summary>
            <div class="faq-answer" data-i18n-html="faq.a4">Yes. <code>docmd build --offline</code> emits self-contained <code>file://</code> pages with in-browser vector search and local Ollama support.</div>
          </details>
          <details class="faq-item">
            <summary data-i18n="faq.q5">Is docmd free for commercial projects?</summary>
            <div class="faq-answer" data-i18n-html="faq.a5">Yes. The compiler, official plugins, and standalone micro-libraries are MIT-licensed with zero telemetry.</div>
          </details>
        </div>
      </div>
    </div>
  </section>

  <!-- 8. CLOSING COMMAND BAR -->
  <section class="closing-stage" aria-label="Get started with docmd">
    <div class="container">
      <div class="closing-panel arch-cell--dots">
        <div class="closing-content">
          <h2 class="section-h2" data-i18n="closing.title">Ready to compile?</h2>
          <p data-i18n="closing.sub">Point docmd at any Markdown folder and ship in seconds.</p>
          <div class="hero-actions">
            <a href="https://docs.docmd.io/getting-started/quick-start" class="btn-solid" data-i18n="hero.cta">Get started</a>
            <button type="button" class="cmd-pill" onclick="copyCmd(this)" data-cmd="npx @docmd/core init" aria-label="Copy npx @docmd/core init">
              <span class="cmd-prompt" aria-hidden="true">$</span>
              <span class="cmd-text" translate="no">npx @docmd/core init</span>
              <span class="copy-icon" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              </span>
            </button>
            <a href="https://cloud.docmd.io/#early-access" target="_blank" rel="noopener" class="text-arrow" data-i18n="nav.cloudAccess">docmd Cloud</a>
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

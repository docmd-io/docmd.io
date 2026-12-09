---
title: "docmd - Documentation for humans and AI agents"
description: "Documentation for humans and AI agents. Turn plain Markdown into fast docs, offline vector search, llms.txt feeds, OKF knowledge graphs, and an IDE MCP server."
titleAppend: false
noStyle: true
keywords:
  - "docmd"
  - "markdown documentation"
  - "documentation for humans and ai agents"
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
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "name": "docmd",
        "url": "https://docmd.io",
        "applicationCategory": "DeveloperApplication",
        "operatingSystem": "macOS, Linux, Windows",
        "license": "https://opensource.org/licenses/MIT",
        "description": "Open-source Markdown documentation compiler and knowledge surface engine generating fast docs for humans, offline vector search, llms.txt feeds, OKF knowledge graphs, and an IDE MCP server.",
        "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
        "codeRepository": "https://github.com/docmd-io/docmd"
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What makes docmd different from traditional documentation generators?",
            "acceptedAnswer": { "@type": "Answer", "text": "docmd compiles a single folder of plain Markdown into every knowledge surface at once: fast zero-framework HTML docs, offline Int8 vector search, llms.txt streams, a local MCP server for AI IDEs, and OKF concept graphs." }
          },
          {
            "@type": "Question",
            "name": "Does docmd work completely offline without external search or hosting APIs?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Both semantic vector search and BM25 search run locally in the browser with zero external API calls, and --offline produces self-contained file:// builds." }
          },
          {
            "@type": "Question",
            "name": "Can I migrate an existing documentation site from Docusaurus, Mintlify, GitBook, or MkDocs?",
            "acceptedAnswer": { "@type": "Answer", "text": "Yes. Run npx @docmd/core migrate --auto (or pass any of 20 supported tool flags) to convert navigation, frontmatter, static assets, and callout syntax into a clean docmd workspace." }
          }
        ]
      }
    ]
  }
  </script>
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

    <!-- Minimal Floating Documentation Preview (Authentic docmd Layout, Categorical Demo Brand: Project Docs) -->
    <div class="container showcase-container">
      <div class="preview-stage arch-cell--dots">
        <div class="live-doc-preview" id="hero-doc-preview" data-preview-theme="light" aria-label="Interactive preview of a documentation site built with docmd">
          <!-- Left Fixed Sidebar (Authentic docmd Sidebar + Workspace Switcher) -->
          <aside class="ldp-sidebar" aria-label="Preview documentation navigation">
            <div class="ldp-brand-head">
              <span class="ldp-brand-mark" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M13.2 2 4.5 13.4h6.1L9.6 22l9.9-11.8h-6.3L13.2 2Z"/></svg>
              </span>
              <span class="ldp-brand-name" data-i18n="preview.brand">Project Docs</span>
            </div>

            <div class="ldp-ws-switcher" translate="no" aria-hidden="true">
              <span class="ldp-ws-dot"></span>
              <span>Core API</span>
              <span class="ldp-ws-ver">v2.4</span>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/></svg>
            </div>

            <div class="ldp-nav-group">
              <div class="ldp-nav-section">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                <span data-i18n="preview.secStart">Getting Started</span>
              </div>
              <div class="ldp-nav-list">
                <button type="button" class="ldp-nav-item is-active" data-ldp="quickstart" data-title="Quick Start" data-i18n="preview.nav.qs" data-i18n-data-title="preview.nav.qs">Quick Start</button>
                <button type="button" class="ldp-nav-item" data-ldp="mcp" data-title="MCP & Agents" data-i18n="preview.nav.mcp" data-i18n-data-title="preview.nav.mcp">MCP &amp; Agents</button>
                <button type="button" class="ldp-nav-item" data-ldp="search" data-title="Vector Search" data-i18n="preview.nav.search" data-i18n-data-title="preview.nav.search">Vector Search</button>
              </div>
            </div>

            <!-- Calm static placeholder navigation (leaves room to imagination) -->
            <div class="ldp-nav-group ldp-nav-group--muted" aria-hidden="true">
              <div class="ldp-nav-section">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg>
                <span data-i18n="preview.secGuides">Guides</span>
              </div>
              <div class="ldp-skel-nav">
                <span class="ldp-skel-bar" style="width: 74%"></span>
                <span class="ldp-skel-bar" style="width: 58%"></span>
                <span class="ldp-skel-bar" style="width: 68%"></span>
              </div>
            </div>

            <div class="ldp-nav-group ldp-nav-group--muted" aria-hidden="true">
              <div class="ldp-skel-nav">
                <span class="ldp-skel-bar ldp-skel-bar--head" style="width: 52%"></span>
                <span class="ldp-skel-bar" style="width: 66%"></span>
                <span class="ldp-skel-bar" style="width: 54%"></span>
                <span class="ldp-skel-bar" style="width: 72%"></span>
              </div>
            </div>
          </aside>

          <!-- Main Content Shell (Authentic docmd Page Header + Content + Right TOC) -->
          <div class="ldp-shell">
            <header class="ldp-page-header">
              <div class="ldp-header-left">
                <span class="ldp-collapse-icon" aria-hidden="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
                </span>
                <span class="ldp-header-title" id="ldp-header-title" data-i18n="preview.nav.qs">Quick Start</span>
              </div>
              <div class="ldp-header-right">
                <button type="button" class="ldp-search-btn" id="ldp-search-trigger" aria-label="Open preview search">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                  <span data-i18n="preview.search">Search</span>
                  <kbd translate="no">⌘K</kbd>
                </button>
                <span class="ldp-hdr-pill" aria-hidden="true" data-i18n="preview.localeCode">EN</span>
                <button type="button" class="ldp-theme-btn" id="ldp-theme-toggle" aria-label="Toggle preview light or dark theme" title="Toggle preview theme">
                  <svg class="ldp-icon-sun" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>
                  <svg class="ldp-icon-moon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
                </button>
              </div>
            </header>

            <div class="ldp-body">
              <!-- Center Article (Locked Grid Stack: 0px height shift, min-width:0 prevents overlap) -->
              <div class="ldp-main stage-stack">
                <article class="stage-pane is-active ldp-article" id="ldp-pane-quickstart">
                  <div class="ldp-crumb-row">
                    <span class="ldp-crumb" data-i18n-html="preview.qs.crumb">Getting Started <i>›</i> Quick Start</span>
                    <button type="button" class="ldp-copy-pill" data-ldp-copy>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      <span data-i18n="preview.copyContext">Copy Context</span>
                    </button>
                  </div>
                  <h3 data-i18n="preview.nav.qs">Quick Start</h3>
                  <p data-i18n="preview.qs.p">Point the CLI at any Markdown folder to launch a local preview with automatic navigation, theming, and offline search.</p>
                  <div class="ldp-callout">
                    <span class="ldp-callout-title" data-i18n="preview.note">Note</span>
                    <p data-i18n="preview.qs.callout">Defaults work out of the box. Add a config file only when you need custom domains, versions, or locales.</p>
                  </div>
                  <div class="ldp-code" translate="no">
                    <div class="ldp-code-bar"><span>bash</span><span>Terminal</span></div>
                    <pre><code><span class="c-dim">$</span> npx project-docs dev
<span class="c-ok">✓</span> Built 140 pages, search index &amp; llms.txt in <b>45 ms</b></code></pre>
                  </div>
                  <div class="ldp-skel-block" aria-hidden="true">
                    <span class="ldp-skel-bar ldp-skel-bar--title" style="width: 34%"></span>
                    <span class="ldp-skel-bar" style="width: 92%"></span>
                    <span class="ldp-skel-bar" style="width: 82%"></span>
                    <span class="ldp-skel-bar" style="width: 68%"></span>
                  </div>
                </article>

                <article class="stage-pane ldp-article" id="ldp-pane-mcp">
                  <div class="ldp-crumb-row">
                    <span class="ldp-crumb" data-i18n-html="preview.mcp.crumb">Getting Started <i>›</i> MCP &amp; Agents</span>
                    <button type="button" class="ldp-copy-pill" data-ldp-copy>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      <span data-i18n="preview.copyContext">Copy Context</span>
                    </button>
                  </div>
                  <h3 data-i18n="preview.nav.mcp">MCP &amp; Agents</h3>
                  <p data-i18n-html="preview.mcp.p">Expose <code>search_docs</code>, <code>read_doc</code>, and <code>get_llms_context</code> over local stdio so coding agents query exact documentation.</p>
                  <div class="ldp-callout ldp-callout--tip">
                    <span class="ldp-callout-title" data-i18n="preview.tip">Tip</span>
                    <p data-i18n="preview.mcp.callout">Agents read clean Markdown chunks directly instead of scraping rendered HTML chrome.</p>
                  </div>
                  <div class="ldp-code" translate="no">
                    <div class="ldp-code-bar"><span>.cursor/mcp.json</span><span>Stdio</span></div>
                    <pre><code>{ "mcpServers": { "docs": { "command": "npx", "args": ["@docmd/core", "mcp"] } } }</code></pre>
                  </div>
                  <div class="ldp-skel-block" aria-hidden="true">
                    <span class="ldp-skel-bar ldp-skel-bar--title" style="width: 38%"></span>
                    <span class="ldp-skel-bar" style="width: 88%"></span>
                    <span class="ldp-skel-bar" style="width: 76%"></span>
                    <span class="ldp-skel-bar" style="width: 60%"></span>
                  </div>
                </article>

                <article class="stage-pane ldp-article" id="ldp-pane-search">
                  <div class="ldp-crumb-row">
                    <span class="ldp-crumb" data-i18n-html="preview.search.crumb">Getting Started <i>›</i> Vector Search</span>
                    <button type="button" class="ldp-copy-pill" data-ldp-copy>
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      <span data-i18n="preview.copyContext">Copy Context</span>
                    </button>
                  </div>
                  <h3 data-i18n="preview.nav.search">Vector Search</h3>
                  <p data-i18n="preview.search.p">Compile Int8 semantic embeddings alongside BM25 chunks at build time for instant offline queries in the browser.</p>
                  <div class="ldp-callout">
                    <span class="ldp-callout-title" data-i18n="preview.note">Note</span>
                    <p data-i18n-html="preview.search.callout">Zero external API keys, crawlers, or query logs. Works air-gapped and over <code>file://</code>.</p>
                  </div>
                  <div class="ldp-code" translate="no">
                    <div class="ldp-code-bar"><span>docmd.config.json</span><span>Hybrid</span></div>
                    <pre><code>{ "plugins": { "search": { "semantic": true, "quantization": "int8" } } }</code></pre>
                  </div>
                  <div class="ldp-skel-block" aria-hidden="true">
                    <span class="ldp-skel-bar ldp-skel-bar--title" style="width: 36%"></span>
                    <span class="ldp-skel-bar" style="width: 86%"></span>
                    <span class="ldp-skel-bar" style="width: 72%"></span>
                    <span class="ldp-skel-bar" style="width: 58%"></span>
                  </div>
                </article>
              </div>

              <!-- Right On-This-Page TOC Rail -->
              <aside class="ldp-toc" aria-hidden="true">
                <span class="ldp-toc-label" data-i18n="preview.toc">On this page</span>
                <div class="ldp-toc-list">
                  <span class="ldp-toc-item is-active" data-i18n="preview.toc1">Overview</span>
                  <span class="ldp-toc-item" data-i18n="preview.toc2">Configuration</span>
                  <span class="ldp-toc-item" data-i18n="preview.toc3">CLI usage</span>
                </div>
                <div class="ldp-skel-toc">
                  <span class="ldp-skel-bar" style="width: 78%"></span>
                  <span class="ldp-skel-bar" style="width: 60%"></span>
                  <span class="ldp-skel-bar" style="width: 68%"></span>
                </div>
              </aside>
            </div>
          </div>

          <!-- Floating In-Preview Ask AI Dock (Hover or Click to Expand Input) -->
          <div class="ldp-ai-dock" id="ldp-ai-dock">
            <div class="ldp-ai-popover" id="ldp-ai-popover" aria-label="Preview AI assistant input">
              <div class="ldp-ai-pop-head">
                <span data-i18n="preview.aiTitle">Ask Docs AI</span>
                <button type="button" class="ldp-ai-close" id="ldp-ai-close" aria-label="Close AI preview">×</button>
              </div>
              <div class="ldp-ai-chips">
                <button type="button" class="ldp-ai-chip" data-ai-fill="How do I configure MCP?" data-i18n="preview.aiChip1">Configure MCP</button>
                <button type="button" class="ldp-ai-chip" data-ai-fill="Run an offline build" data-i18n="preview.aiChip2">Offline build</button>
              </div>
              <div class="ldp-ai-input-row">
                <input type="text" class="ldp-ai-input" id="ldp-ai-input" placeholder="Ask anything about these docs..." data-i18n-placeholder="preview.aiPlaceholder" autocomplete="off" />
                <span class="ldp-ai-send" aria-hidden="true">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
                </span>
              </div>
            </div>
            <button type="button" class="ldp-ai-fab" id="ldp-ai-fab" aria-expanded="false" aria-controls="ldp-ai-popover">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>
              <span data-i18n="preview.askAi">Ask AI</span>
            </button>
          </div>

          <!-- In-Preview Search Modal (Confined Inside Preview Card) -->
          <div class="ldp-search-overlay" id="ldp-search-modal" aria-hidden="true" role="dialog" aria-label="Preview documentation search">
            <div class="ldp-search-dialog">
              <div class="ldp-search-top">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                <input type="search" id="ldp-search-input" placeholder="Search docs..." data-i18n-placeholder="preview.searchPlaceholder" autocomplete="off" />
                <button type="button" class="ldp-search-esc" id="ldp-search-close" aria-label="Close search">ESC</button>
              </div>
              <div class="ldp-search-results" id="ldp-search-results">
                <button type="button" class="ldp-sr-item" data-ldp-jump="quickstart">
                  <strong data-i18n="preview.nav.qs">Quick Start</strong>
                  <span translate="no">/getting-started/quick-start</span>
                </button>
                <button type="button" class="ldp-sr-item" data-ldp-jump="mcp">
                  <strong data-i18n="preview.nav.mcp">MCP &amp; Agents</strong>
                  <span translate="no">/getting-started/mcp</span>
                </button>
                <button type="button" class="ldp-sr-item" data-ldp-jump="search">
                  <strong data-i18n="preview.nav.search">Vector Search</strong>
                  <span translate="no">/getting-started/vector-search</span>
                </button>
                <div class="ldp-sr-skel" aria-hidden="true">
                  <span class="ldp-skel-bar" style="width: 44%"></span>
                  <span class="ldp-skel-bar" style="width: 28%"></span>
                </div>
              </div>
            </div>
          </div>

          <div class="ldp-bottom-fade" aria-hidden="true"></div>
        </div>
      </div>
    </div>

    <!-- Adopters Horizon - uncomment once official brand logos are added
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
    -->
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

        <!-- Right: 5 Accurate Graphical Surface Previews in Locked CSS Grid Stack (0.0px Height Shift) -->
        <div class="wb-pane wb-pane--out">
          <div class="wb-bar">
            <div class="agent-tabs" role="tablist" aria-label="Compiled surfaces">
              <button type="button" class="agent-tab active" id="tab-agent-ui" role="tab" aria-selected="true" data-agent="ui" data-i18n="wb.tabUi">Site UI</button>
              <button type="button" class="agent-tab" id="tab-agent-llms" role="tab" aria-selected="false" tabindex="-1" data-agent="llms" translate="no">llms.txt</button>
              <button type="button" class="agent-tab" id="tab-agent-mcp" role="tab" aria-selected="false" tabindex="-1" data-agent="mcp" translate="no">MCP</button>
              <button type="button" class="agent-tab" id="tab-agent-okf" role="tab" aria-selected="false" tabindex="-1" data-agent="okf" translate="no">OKF</button>
              <button type="button" class="agent-tab" id="tab-agent-search" role="tab" aria-selected="false" tabindex="-1" data-agent="search" data-i18n="wb.tabSearch">Search</button>
            </div>
            <span class="wb-file" id="agent-pane-file" translate="no">site/routing/index.html</span>
          </div>

          <div class="stage-stack wb-stage-stack">
            <!-- Panel 1: Accurate Rendered docmd Page UI -->
            <div class="stage-pane is-active" id="agent-ui" role="tabpanel" aria-labelledby="tab-agent-ui">
              <div class="mock-doc-ui">
                <div class="mock-doc-nav" aria-hidden="true">
                  <span class="sk-line sk-w60"></span>
                  <span class="sk-line sk-w85 is-hi"></span>
                  <span class="sk-line sk-w70"></span>
                  <span class="sk-line sk-w50"></span>
                </div>
                <div class="mock-doc-main">
                  <span class="mock-crumb" data-i18n="wb.ui.crumb">Guides › Routing</span>
                  <h3 data-i18n="wb.ui.title">Zero-config routing</h3>
                  <p data-i18n-html="wb.ui.p">Drop files into <code>docs/</code> to build routes and search.</p>
                  <div class="mock-callout-bar">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                    <span data-i18n-html="wb.ui.callout"><strong>Smart config:</strong> Tracks new locales automatically.</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Panel 2: Accurate llms.txt & llms-full.txt Directory Feed -->
            <div class="stage-pane" id="agent-llms" role="tabpanel" aria-labelledby="tab-agent-llms">
              <div class="mock-llms-feed">
                <div class="mock-feed-top">
                  <span class="mock-pill is-hi" translate="no">/llms.txt</span>
                  <span class="mock-pill" translate="no">/llms-full.txt</span>
                  <span class="mock-stat-accent" data-i18n="wb.llms.badge">Clean Markdown</span>
                </div>
                <div class="mock-llms-card" translate="no">
                  <div class="mock-llms-h"># Project Docs <span>&gt; Generated by docmd</span></div>
                  <div class="mock-llms-entry is-active">
                    <strong>[Zero-config routing](/routing/)</strong>
                    <span data-i18n="wb.llms.e1">Drop files into docs/ to build routes and search.</span>
                  </div>
                  <div class="mock-llms-entry">
                    <strong>[Smart config](/configuration/)</strong>
                    <span data-i18n="wb.llms.e2">Tracks new locales until edited by hand.</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Panel 3: Accurate Local MCP Server & Registered Tools -->
            <div class="stage-pane" id="agent-mcp" role="tabpanel" aria-labelledby="tab-agent-mcp">
              <div class="mock-mcp">
                <div class="mock-mcp-tools" translate="no" aria-label="Registered MCP tools">
                  <span class="mock-tool-chip is-active">search_docs</span>
                  <span class="mock-tool-chip">read_doc</span>
                  <span class="mock-tool-chip">list_docs</span>
                  <span class="mock-tool-chip">get_config</span>
                  <span class="mock-tool-chip">validate_docs</span>
                  <span class="mock-tool-chip">get_llms_context</span>
                </div>
                <div class="mock-mcp-flow">
                  <div class="mock-mcp-node">
                    <span class="mock-node-k">JSON-RPC stdio</span>
                    <strong translate="no">search_docs("routing")</strong>
                  </div>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  <div class="mock-mcp-node is-hit">
                    <span class="mock-node-k">docs/routing.md</span>
                    <strong translate="no">1.4 ms · grounded</strong>
                  </div>
                </div>
              </div>
            </div>

            <!-- Panel 4: Accurate OKF Bundle (okf.yaml + concepts/*.md + _meta/) -->
            <div class="stage-pane" id="agent-okf" role="tabpanel" aria-labelledby="tab-agent-okf">
              <div class="mock-okf-bundle" translate="no">
                <div class="mock-okf-tree">
                  <span class="mock-tree-file is-active">okf.yaml</span>
                  <span class="mock-tree-file">index.md</span>
                  <span class="mock-tree-file">concepts/routing.md</span>
                  <span class="mock-tree-file">_meta/bundle.json</span>
                </div>
                <div class="mock-okf-card">
                  <div class="mock-okf-head">
                    <span class="mock-pill is-hi">okf_version: 1.0.0</span>
                    <span class="mock-okf-type">type: concept</span>
                  </div>
                  <div class="mock-okf-kv">
                    <span>id</span><code>routing</code>
                    <span>path</span><code>/routing/</code>
                    <span>file</span><code>concepts/routing.md</code>
                  </div>
                  <div class="mock-okf-tags">
                    <span>routing</span><span>zero-config</span><span>i18n</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Panel 5: Accurate Offline Search Index (BM25 + Int8 Vectors) -->
            <div class="stage-pane" id="agent-search" role="tabpanel" aria-labelledby="tab-agent-search">
              <div class="mock-search-out" translate="no">
                <div class="mock-feed-top">
                  <span class="mock-pill is-hi">search-index.json</span>
                  <span class="mock-pill">vectors.int8.bin</span>
                  <span class="mock-stat-accent">3.2 KB client</span>
                </div>
                <div class="mock-search-hit">
                  <div class="mock-sh-head">
                    <strong>Zero-config routing</strong>
                    <span>/routing/ · 0.6 ms</span>
                  </div>
                  <p>Indexed headings: <code># Zero-config routing</code>, <code>Smart config</code></p>
                  <div class="mock-sh-bar"><i style="width: 96%"></i><span>0.96 hybrid RRF</span></div>
                </div>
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
              <span><b>1</b> <span data-i18n="bento.step1">Init</span></span><i></i><span><b>2</b> <span data-i18n="bento.step2">Write</span></span><i></i><span><b>3</b> <span data-i18n="bento.step3">Ship</span></span>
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
              <span class="vt-text" data-i18n="bento.threads.sample">Clarify offline flag</span>
              <button type="button" class="mini-resolve-btn is-resolved" id="cell-resolve-btn" aria-pressed="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
                <span data-i18n="bento.threads.resolved">Resolved</span>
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
              <input type="search" id="home-live-search" value="offline vector" placeholder="Try: mcp, rtl, docusaurus…" data-i18n-placeholder="intel.searchPlaceholder">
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
                <div class="ls-hit-copy"><strong data-i18n="intel.sr1">Offline semantic vector search</strong><span>/plugins/search</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:98%"></i></div><span class="ls-score">98%</span></div>
              </div>
              <div class="ls-hit">
                <div class="ls-hit-copy"><strong data-i18n="intel.sr2">Air-gapped &amp; file:// builds</strong><span>/deployment/offline</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:92%"></i></div><span class="ls-score">92%</span></div>
              </div>
              <div class="ls-hit">
                <div class="ls-hit-copy"><strong data-i18n="intel.sr3">Multilingual embedding models</strong><span>/search/models</span></div>
                <div class="ls-score-wrap"><div class="ls-meter"><i style="width:87%"></i></div><span class="ls-score">87%</span></div>
              </div>
            </div>
          </div>

          <div class="intel-card-foot">
            <span data-i18n="intel.zeroTelemetry">Zero cloud telemetry</span>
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
              <button type="button" class="live-ai-btn active" id="ai-tab-ollama" role="tab" aria-selected="true" data-ai="ollama" data-i18n="intel.aiTabOllama">Local Ollama</button>
              <button type="button" class="live-ai-btn" id="ai-tab-byok" role="tab" aria-selected="false" tabindex="-1" data-ai="byok" data-i18n="intel.aiTabByok">Cloud BYOK</button>
              <button type="button" class="live-ai-btn" id="ai-tab-mcp" role="tab" aria-selected="false" tabindex="-1" data-ai="mcp" data-i18n="intel.aiTabMcp">MCP Tools</button>
            </div>

            <div class="stage-stack ai-stage-stack">
              <!-- Visual Chat Mockup 1: Ollama -->
              <div class="stage-pane is-active" id="ai-pane-ollama" role="tabpanel" aria-labelledby="ai-tab-ollama">
                <div class="mock-chat">
                  <div class="mock-chat-q" data-i18n="intel.ai1.q">How do I run docs offline?</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">localhost:11434 · llama3.3 · 100% air-gapped</span>
                  </div>
                  <div class="mock-chat-a">
                    <span data-i18n-html="intel.ai1.a">Build with <code>docmd build --offline</code> for self-contained HTML and local vector indexes.</span>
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
                  <div class="mock-chat-q" data-i18n="intel.ai2.q">Are API keys exposed on GitHub Pages?</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">KMS Envelope · Domain allowlist · 0 client secrets</span>
                  </div>
                  <div class="mock-chat-a">
                    <span data-i18n="intel.ai2.a">Never. Keys stay encrypted in hardware KMS on docmd Cloud and stream over your allowlisted domain.</span>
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
                  <div class="mock-chat-q" data-i18n="intel.ai3.q">Connect Cursor to my project docs</div>
                  <div class="mock-chat-route">
                    <span class="route-dot"></span>
                    <span translate="no">JSON-RPC 2.0 · search_docs · read_doc · 1.4 ms</span>
                  </div>
                  <div class="mock-chat-a">
                    <span data-i18n-html="intel.ai3.a">Point your IDE MCP config at <code>npx @docmd/core mcp</code> for instant cached passage retrieval.</span>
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
            <span data-i18n="intel.lazyShell">4.0 KB lazy shell</span>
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
              <span><i class="dot-yes"></i> <span data-i18n="chart.leg.yes">Built-in</span></span>
              <span><i class="dot-part"></i> <span data-i18n="chart.leg.part">Plugin / Paid</span></span>
              <span><i class="dot-no"></i> <span data-i18n="chart.leg.no">None</span></span>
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
              <strong data-i18n="chart.cov.r1">Offline semantic vector search</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-part" title="Plugin / Paid"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Paid cloud"></i></span>
            </div>
            <div class="rm-row">
              <strong data-i18n="chart.cov.r2">Local MCP server, llms.txt &amp; OKF</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Plugin"></i></span>
              <span><i class="dot-part" title="Paid tier"></i></span>
            </div>
            <div class="rm-row">
              <strong data-i18n="chart.cov.r3">Zero-config &amp; file:// offline builds</strong>
              <span class="rm-docmd"><i class="dot-yes" title="Built-in"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-no" title="None"></i></span>
              <span><i class="dot-part" title="Partial"></i></span>
              <span><i class="dot-no" title="Cloud only"></i></span>
            </div>
            <div class="rm-row">
              <strong data-i18n="chart.cov.r4">MIT licence &amp; unrestricted self-hosting</strong>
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
          <div class="mig-card-head">
            <h2 class="section-h2" data-i18n="migrate.heading">Switch in one command.</h2>
            <span class="mig-count-pill" data-i18n="migrate.count">20 platforms</span>
          </div>
          <p class="migrate-desc" data-i18n="migrate.sub">Keep your Markdown files, assets, and URL structure intact.</p>

          <!-- Architectural Dropdown Selector + Quick-Pick Real Brand Logos (20 Platforms) -->
          <div class="mig-selector-bar">
            <div class="mig-dropdown" id="mig-dropdown">
              <button type="button" class="mig-trigger" id="mig-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="mig-menu">
                <span class="mig-trigger-logo" id="mig-trigger-logo" aria-hidden="true">
                  <svg viewBox="-2.7 0 24 24" fill="none"><path fill="#18E299" d="M18.4725 9.60528V3.91396C18.4725 3.30323 17.977 2.81641 17.3754 2.81641H11.6867C10.7931 2.81641 9.90842 2.99342 9.08564 3.32977C8.26285 3.67497 7.51085 4.17064 6.88271 4.80793L6.83847 4.85219C6.00684 5.69305 5.41408 6.73749 5.11328 7.88815C5.65296 7.74653 6.2103 7.67572 6.76767 7.66687C8.25399 7.64916 9.71378 8.12713 10.8993 9.02111C11.9698 9.81771 12.7837 10.9153 13.2261 12.181C13.6861 13.4644 13.7392 14.8629 13.3942 16.1817C14.5354 15.8808 15.5883 15.2878 16.4288 14.4558L16.473 14.4115C17.1011 13.7831 17.6054 13.0307 17.9504 12.2075C18.2955 11.3844 18.4636 10.4993 18.4636 9.60528H18.4725Z"/><path fill="#0C8C5E" d="M4.9434 9.50941C4.95221 7.76347 5.64849 6.08807 6.87361 4.83594L2.14058 9.57113C2.12296 9.58876 2.10532 9.59758 2.08769 9.61522C0.933084 10.7615 0.23681 12.2959 0.122231 13.9183C0.0164654 15.435 0.413078 16.934 1.2592 18.1862C1.33991 18.3056 1.5589 18.3449 1.68229 18.2303L4.58202 15.338C5.48985 14.4298 5.7719 13.0806 5.34002 11.8726C5.06679 11.1231 4.93459 10.3207 4.9434 9.50941Z"/><path fill="#0C8C5E" d="M16.4445 14.4121C15.5367 15.3027 14.3997 15.92 13.1658 16.1933C11.923 16.4667 10.6362 16.3873 9.43757 15.9641C9.43757 15.9641 9.42874 15.9641 9.41992 15.9641C8.21243 15.532 6.86394 15.8141 5.95612 16.7136L3.05634 19.6058C2.93295 19.7293 2.95057 19.9321 3.10041 20.0291C4.35197 20.8668 5.85035 21.2724 7.36632 21.1666C8.98806 21.052 10.5128 20.3553 11.6674 19.2002L11.7115 19.1561L16.4445 14.4209V14.4121Z"/></svg>
                </span>
                <span class="mig-trigger-label" id="mig-trigger-label" translate="no">Mintlify</span>
                <svg class="mig-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>

              <div class="mig-menu" id="mig-menu" role="listbox" aria-label="Choose a docs tool to migrate from">
                <button type="button" class="mig-opt is-selected" role="option" aria-selected="true" data-mig="mintlify" data-label="Mintlify">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="-2.7 0 24 24" fill="none"><path fill="#18E299" d="M18.4725 9.60528V3.91396C18.4725 3.30323 17.977 2.81641 17.3754 2.81641H11.6867C10.7931 2.81641 9.90842 2.99342 9.08564 3.32977C8.26285 3.67497 7.51085 4.17064 6.88271 4.80793L6.83847 4.85219C6.00684 5.69305 5.41408 6.73749 5.11328 7.88815C5.65296 7.74653 6.2103 7.67572 6.76767 7.66687C8.25399 7.64916 9.71378 8.12713 10.8993 9.02111C11.9698 9.81771 12.7837 10.9153 13.2261 12.181C13.6861 13.4644 13.7392 14.8629 13.3942 16.1817C14.5354 15.8808 15.5883 15.2878 16.4288 14.4558L16.473 14.4115C17.1011 13.7831 17.6054 13.0307 17.9504 12.2075C18.2955 11.3844 18.4636 10.4993 18.4636 9.60528H18.4725Z"/><path fill="#0C8C5E" d="M4.9434 9.50941C4.95221 7.76347 5.64849 6.08807 6.87361 4.83594L2.14058 9.57113C2.12296 9.58876 2.10532 9.59758 2.08769 9.61522C0.933084 10.7615 0.23681 12.2959 0.122231 13.9183C0.0164654 15.435 0.413078 16.934 1.2592 18.1862C1.33991 18.3056 1.5589 18.3449 1.68229 18.2303L4.58202 15.338C5.48985 14.4298 5.7719 13.0806 5.34002 11.8726C5.06679 11.1231 4.93459 10.3207 4.9434 9.50941Z"/><path fill="#0C8C5E" d="M16.4445 14.4121C15.5367 15.3027 14.3997 15.92 13.1658 16.1933C11.923 16.4667 10.6362 16.3873 9.43757 15.9641C9.43757 15.9641 9.42874 15.9641 9.41992 15.9641C8.21243 15.532 6.86394 15.8141 5.95612 16.7136L3.05634 19.6058C2.93295 19.7293 2.95057 19.9321 3.10041 20.0291C4.35197 20.8668 5.85035 21.2724 7.36632 21.1666C8.98806 21.052 10.5128 20.3553 11.6674 19.2002L11.7115 19.1561L16.4445 14.4209V14.4121Z"/></svg></span>
                  <span translate="no">Mintlify</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="fumadocs" data-label="Fumadocs">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 180 180" fill="none"><defs><linearGradient id="mig-fuma-g" gradientTransform="rotate(45)"><stop offset="45%" stop-color="var(--bg-elevated)"/><stop offset="100%" stop-color="#dd7627"/></linearGradient></defs><circle cx="90" cy="90" r="84" fill="url(#mig-fuma-g)" stroke="#dd7627" stroke-width="10"/></svg></span>
                  <span translate="no">Fumadocs</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="docusaurus" data-label="Docusaurus">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 200 200"><g fill="#3ECC5F"><path d="M23 163c-7.4 0-14-4-17.3-10A20 20 0 003 163c0 11 9 20 20 20h20v-20H23zm141 20h9v-4h-8z"/><path d="M183 53V43c0-11-9-20-20-20H73c-4-8-6-8-10 0-4-8-6-8-10 0-4-8-6-8-10 0-7-9-9-5-10.3 2.3-9-3-10.3-1.7-7.3 7.3-9 2-10 3-2.4 10.4-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10-8 4-8 6 0 10 0 11 9 20 20 20h120c11 0 20-9 20-20"/></g><path fill="#FFF" d="M183 83l-70-4.3c-13.3-1.5-13.3-19.8 0-21.3l70-4.4"/><path d="M103 183h60c11 0 20-9 20-20V93h-60c-11 0-20 9-20 20v70z" fill="#FFFF50"/><circle cx="143" cy="39.3" r="3.5"/><circle cx="163" cy="38" r="3.5"/><path d="M83 123h40v-20H83zm0 60h40v-40H83z" fill="#3ECC5F"/></svg></span>
                  <span translate="no">Docusaurus</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="starlight" data-label="Starlight">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 25 26" fill="none"><defs><linearGradient id="mig-sl-g" x1="2.5" x2="21.61" y1="2.65" y2="25.4" gradientUnits="userSpaceOnUse"><stop stop-color="#FBD57F"/><stop offset="1" stop-color="#D17F0D"/></linearGradient></defs><path fill="url(#mig-sl-g)" fill-rule="evenodd" d="M15.22 7.77 12.06.94 8.91 7.77l-.15.29L7 6.3a1.18 1.18 0 1 0-1.68 1.68l1.75 1.74-.2.1-.04.02L0 13l6.83 3.16.24.11-1.75 1.76A1.18 1.18 0 1 0 7 19.7l1.76-1.76.15.3 3.15 6.82 3.16-6.83.12-.24 1.71 1.71a1.18 1.18 0 1 0 1.68-1.67L17 16.3l.29-.15L24.13 13 17.3 9.84 17 9.7l1.73-1.73a1.18 1.18 0 1 0-1.68-1.67L15.35 8a4.15 4.15 0 0 1-.12-.21l-.01-.03Zm-3.17.36-.42.9a7.27 7.27 0 0 1-3.55 3.55l-.9.42.9.42a7.27 7.27 0 0 1 3.55 3.55l.42.9.42-.9a7.27 7.27 0 0 1 3.55-3.55l.9-.42-.9-.42a7.27 7.27 0 0 1-3.55-3.55l-.42-.9Z" clip-rule="evenodd"/></svg></span>
                  <span translate="no">Starlight</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="nextra" data-label="Nextra">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M22.68 21.031c-4.98-4.98-4.98-13.083 0-18.063l.978-.978c.22-.22.342-.513.342-.825 0-.311-.122-.604-.342-.824-.44-.441-1.207-.44-1.648 0l-.979.978c-4.98 4.98-13.084 4.98-18.063 0L1.99.34a1.17 1.17 0 0 0-1.649 0 1.168 1.168 0 0 0 0 1.649l.978.978c4.98 4.98 4.98 13.083 0 18.063l-.977.978c-.221.22-.342.513-.342.825 0 .31.121.604.341.824.442.443 1.21.441 1.65 0l.977-.977c4.98-4.983 13.083-4.98 18.064 0l.978.977c.22.22.513.342.824.342.312 0 .605-.122.824-.342.22-.22.342-.512.342-.824 0-.313-.122-.605-.342-.825l-.977-.978z"/></svg></span>
                  <span translate="no">Nextra</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="gitbook" data-label="GitBook">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12.513 1.097c-.645 0-1.233.34-2.407 1.017L3.675 5.82A7.233 7.233 0 0 0 0 12.063v.236a7.233 7.233 0 0 0 3.667 6.238L7.69 20.86c2.354 1.36 3.531 2.042 4.824 2.042 1.292.001 2.47-.678 4.825-2.038l4.251-2.453c1.177-.68 1.764-1.02 2.087-1.579.323-.56.324-1.24.323-2.6v-2.63a1.04 1.04 0 0 0-1.558-.903l-8.728 5.024c-.587.337-.88.507-1.201.507-.323 0-.616-.168-1.204-.506l-5.904-3.393c-.297-.171-.446-.256-.565-.271a.603.603 0 0 0-.634.368c-.045.111-.045.282-.043.625.002.252 0 .378.025.494.053.259.189.493.387.667.089.077.198.14.416.266l6.315 3.65c.589.34.884.51 1.207.51.324 0 .617-.17 1.206-.509l7.74-4.469c.202-.116.302-.172.377-.13.075.044.075.16.075.392v1.193c0 .34.001.51-.08.649-.08.14-.227.224-.522.394l-6.382 3.685c-1.178.68-1.767 1.02-2.413 1.02-.646 0-1.236-.34-2.412-1.022l-5.97-3.452-.043-.025a4.106 4.106 0 0 1-2.031-3.52V11.7c0-.801.427-1.541 1.12-1.944a1.979 1.979 0 0 1 1.982-.001l4.946 2.858c1.174.679 1.762 1.019 2.407 1.02.645 0 1.233-.34 2.41-1.017l7.482-4.306a1.091 1.091 0 0 0 0-1.891L14.92 2.11c-1.175-.675-1.762-1.013-2.406-1.013Z"/></svg></span>
                  <span translate="no">GitBook</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="mkdocs" data-label="MkDocs">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#526CFE" d="m17.029 18.772.777 1.166-5.417 2.709L0 16.451V4.063l5.417-2.709 5.298 7.948 7.867-5.24L24 1.354V16.84l-5.417 2.709zm2.023-13.827v13.253l3.949-1.975V2.97zM5.076 2.642 1.458 4.45 12.73 21.358l3.618-1.809z"/></svg></span>
                  <span translate="no">MkDocs</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="readme" data-label="ReadMe">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#018EF5" d="M22.0113 3.269h-5.8219a4.2894 4.2894 0 0 0-4.1854 3.3452A4.2894 4.2894 0 0 0 7.8186 3.269h-5.818A2.0007 2.0007 0 0 0 0 5.2697v10.2434a2.0007 2.0007 0 0 0 2.0007 2.0007h3.7372c4.2574 0 5.5299 1.0244 6.138 3.133a.112.112 0 0 0 .1121.084h.024a.112.112 0 0 0 .112-.084c.6122-2.1086 1.8847-3.133 6.138-3.133h3.7373A2.0007 2.0007 0 0 0 24 15.5131V5.2697a2.0007 2.0007 0 0 0-1.9887-2.0006Zm-11.928 11.0557a.144.144 0 0 1-.144.144H3.2571a.144.144 0 0 1-.144-.144v-.9523a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144zm0-2.5368a.144.144 0 0 1-.144.144H3.2571a.144.144 0 0 1-.144-.144v-.9523a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144zm0-2.5368a.144.144 0 0 1-.144.144H3.2571a.144.144 0 0 1-.144-.144v-.9524a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144zm10.8037 5.0696a.144.144 0 0 1-.144.144h-6.6823a.144.144 0 0 1-.144-.144v-.9523a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144zm0-2.5368a.144.144 0 0 1-.144.144h-6.6823a.144.144 0 0 1-.144-.144v-.9523a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144zm0-2.5368a.144.144 0 0 1-.144.144h-6.6823a.144.144 0 0 1-.144-.144v-.9484a.144.144 0 0 1 .144-.144h6.6822a.144.144 0 0 1 .144.144v.9524z"/></svg></span>
                  <span translate="no">ReadMe</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="vitepress" data-label="VitePress">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none"><defs><linearGradient id="mig-vp-a" x1="6.48" y1="1.98" x2="39.05" y2="48.2" gradientUnits="userSpaceOnUse"><stop stop-color="#49C7FF"/><stop offset="1" stop-color="#BD36FF"/></linearGradient><linearGradient id="mig-vp-b" x1="11.88" y1="16.43" x2="26.72" y2="31.42" gradientUnits="userSpaceOnUse"><stop stop-color="#41D1FF"/><stop offset="1" stop-color="#BD34FE"/></linearGradient><linearGradient id="mig-vp-c" x1="21.81" y1="13.7" x2="26.25" y2="28.81" gradientUnits="userSpaceOnUse"><stop stop-color="#FFEA83"/><stop offset="1" stop-color="#FFA800"/></linearGradient></defs><path fill="url(#mig-vp-a)" d="M5.04 7.88C4.75 5.84 6.16 3.95 8.17 3.67L33.68.04c2.01-.29 3.87 1.13 4.16 3.17l5.12 36.91c.28 2.04-1.12 3.92-3.13 4.21l-25.51 3.63c-2.01.29-3.87-1.13-4.16-3.17L5.04 7.88Z"/><path fill="#fff" d="M6.86 7.62c-.14-1.02.56-1.96 1.57-2.1l25.51-3.64c1.01-.14 1.94.57 2.08 1.59l5.12 36.91c.14 1.02-.56 1.96-1.57 2.1l-25.51 3.64c-1.01.14-1.94-.57-2.08-1.59L6.86 7.62Z"/><path fill="url(#mig-vp-b)" d="M33.19 14.92 25.85 34.16c-.15.4-.67.47-.93.13L12.33 17.83c-.28-.37-.01-.9.45-.88l10.13.41c.06 0 .13-.01.19-.03l9.41-3.13c.43-.14.84.29.68.72Z"/><path fill="url(#mig-vp-c)" d="M27.03 12.58l-7.09 2.46c-.12.04-.19.16-.18.28l.63 7.74c.02.18.2.3.37.23l1.96-.76c.19-.07.38.07.37.27l-.18 3.08c-.01.21.2.35.38.27l1.2-.56c.19-.09.4.06.39.27l-.29 4.84c-.02.3.39.41.51.13l4.33-13.03c.07-.21-.13-.42-.35-.35l-2.03.7c-.19.07-.38-.09-.35-.3l.69-4.98c.03-.2-.17-.36-.36-.29Z"/></svg></span>
                  <span translate="no">VitePress</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="fern" data-label="Fern">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 -3.2 486.4 486.4"><path fill="#51C233" d="M437.327 234.854C405.742 208.151 358.16 197.446 315.988 228.619C314.047 230.031 311.636 227.619 313.106 225.737C323.105 212.856 334.692 198.976 344.044 185.036C353.572 170.744 367.806 160.51 384.216 155.51C471.558 129.043 445.326 0 445.326 0C445.326 0 310.401 8.70482 327.046 125.102C329.81 144.571 324.634 164.392 312.459 179.86C297.52 198.74 280.169 216.797 267.582 229.854C264.936 232.56 260.466 229.972 261.524 226.325C273.699 185.33 282.581 121.926 240.409 81.0489L181.063 31.7608L169.653 46.8178C135.716 91.577 145.656 154.687 190.474 188.565C216.177 207.975 227.822 229.09 225.999 252.263C224.882 266.144 218.588 279.142 209.178 289.435C191.474 308.845 174.946 329.666 162.183 353.78C160.419 357.133 155.302 355.839 155.478 352.016C157.301 312.197 153.478 222.443 86.4274 190.388L11.3775 161.392L5.55465 178.743C-13.3255 234.736 17.5532 294.552 73.4878 313.55C122.129 330.077 139.48 361.426 127.775 408.421C127.246 410.126 118.776 458.532 119.953 480H173.888C175.711 446.71 210.648 424.83 240.938 438.417C249.467 442.24 258.231 447.71 267.229 454.768C315.459 492.763 386.509 483.764 424.446 435.476L435.268 421.713L367.041 372.719C320.223 335.9 257.76 352.545 211.53 384.071C207.648 386.717 202.708 382.483 204.884 378.248C260.76 268.614 333.398 268.849 361.865 293.199C396.391 322.725 448.678 317.432 477.969 282.789L486.38 272.849L437.268 234.854H437.327Z"/></svg></span>
                  <span translate="no">Fern</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="redocly" data-label="Redocly">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 18 18"><path fill="currentColor" d="M14.625 6.2C14.625 8.69 12.62 10.71 10.14 10.71H2.81v-.44c2.24 0 4.05-1.82 4.05-4.07S5.05 2.13 2.81 2.13v-.44h7.33c2.48 0 4.49 2.02 4.49 4.51Z"/><path fill="currentColor" d="M14.625 16.875c0-2.49-2.01-4.51-4.48-4.51H2.81v.44c2.24 0 4.05 1.82 4.05 4.07h7.76Z"/></svg></span>
                  <span translate="no">Redocly</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="vuepress" data-label="VuePress">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><path d="M4.5 5.1 21 2.7c.5-.1 1 .2 1.1.6l7 20.4c.2.5-.1 1-.6 1.1l-18.1 3.8c-.5.1-1.1-.2-1.2-.8L3.8 6c-.1-.4.2-.8.7-.9Z" fill="#3EAF7C"/><path d="M6.3 2.4 22.7 0c.4-.1.9.2 1 .6l7.1 20c.2.5-.1 1-.6 1.1l-17.8 3.6c-.5.1-1.1-.2-1.2-.7L5.6 3.2c-.1-.4.2-.8.7-.8Z" fill="#EAF4EF"/><path d="M12.9 5.4 10.8 5.7l7.5 7 2.7-8.6-2 .3-1.6 5.1-4.5-4.1Z" fill="#41B883"/><path d="M12.9 5.4l1.9-.3 1.7 1.5.7-1.9 1.8-.3-1.6 5.1-4.5-4.1Z" fill="#35495E"/></svg></span>
                  <span translate="no">VuePress</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="docsify" data-label="Docsify">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 122 94"><g transform="translate(-98 2)"><path fill="#2ECE53" stroke="#0E1320" stroke-width="4" d="M159 104c32.6 0 59-26.4 59-59s-26.4-59-59-59c-32.6 0-29.9 27.7-29.9 60.3S126.4 104 159 104Z" transform="translate(159 45) rotate(-90) translate(-159 -45)"/><circle fill="#000" cx="139" cy="38" r="7"/><circle fill="#000" cx="183" cy="38" r="7"/><path d="M159.5 78.3c9.7 0 17.5-7.8 17.5-17.5s-7.3-4.3-17-4.3-18-5.3-18 4.3 7.8 17.5 17.5 17.5Z" fill="#000"/></g></svg></span>
                  <span translate="no">Docsify</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="docus" data-label="Docus">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 33 32"><path fill="currentColor" fill-rule="evenodd" clip-rule="evenodd" d="M16.0752 0C7.21095 0 0 7.18587 0 16.0501V30.3853C0 31.2771 0.722918 32 1.61468 32H16.1002C24.9367 32 32.1002 24.8366 32.1002 16C32.1002 7.16344 24.9117 0 16.0752 0ZM24.802 19.402C26.697 19.402 28.2332 17.8658 28.2332 15.9708C28.2332 14.0758 26.697 12.5396 24.802 12.5396C22.907 12.5396 21.3708 14.0758 21.3708 15.9708C21.3708 17.8658 22.907 19.402 24.802 19.402ZM14.6182 19.4022C16.5133 19.4022 18.0494 17.866 18.0494 15.971C18.0494 14.076 16.5133 12.5398 14.6182 12.5398C12.7233 12.5398 11.1871 14.076 11.1871 15.971C11.1871 17.866 12.7233 19.4022 14.6182 19.4022Z"/></svg></span>
                  <span translate="no">Docus</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="mdbook" data-label="mdBook">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M22.77 5.343c.023.337 0 .613-.073.817l-4.314 14.227c-.072.252-.24.445-.504.6a1.67 1.67 0 0 1-.805.23H3.772c-1.154 0-1.839-.337-2.079-1.01-.096-.264-.096-.469.012-.625.108-.144.288-.216.553-.216h12.52c.89 0 1.514-.168 1.85-.493.337-.324.686-1.07 1.034-2.21l3.954-13.05c.216-.71.12-1.334-.265-1.875-.384-.54-.937-.817-1.646-.817H8.735c-.12 0-.373.048-.734.132l.012-.048A2.458 2.458 0 0 0 7.33.933c-.19.01-.36.07-.517.168a1.79 1.79 0 0 0-.385.337c-.096.12-.18.264-.276.456L2.04 16.4c-.216.576-.204 1.19.024 1.826.264.745.745 1.382 1.43 1.899.685.516 1.406.769 2.139.769H17.05c.625 0 1.214-.205 1.767-.625.553-.42.925-.937 1.105-1.55l3.966-13.05c.216-.696.12-1.31-.265-1.862-.204-.3-.48-.505-.853-.649Z"/></svg></span>
                  <span translate="no">mdBook</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="jekyll" data-label="Jekyll">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#CC0000" d="M8.073 24c-.348 0-.689-.063-1.02-.189-1.375-.525-2.104-2.02-1.726-3.402L12.399 2.01c.105-.27.057-.91.006-1.267.108-.292.45-.439 1.008-.439.673 0 1.602.21 2.551.573.797.307 1.523.689 2.033 1.075.602.45.842.854.707 1.2-.314.271-.764.735-.84.945l-7.063 18.421c-.494.948-1.457 1.557-2.543 1.561H8.073zm6.76-15.225s-.964 1.109-1.843 1.509c-.88.398-1.529.293-2.32.756-.789.461-1.188 1.103-1.188 1.103L6.27 20.505c-.348.944.168 2.05 1.125 2.42.96.369 2.04-.12 2.412-1.056l5.029-13.094z"/></svg></span>
                  <span translate="no">Jekyll</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="github-wiki" data-label="GitHub Wiki">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg></span>
                  <span translate="no">GitHub Wiki</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="vocs" data-label="Vocs">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path fill="#8B5CF6" d="M2 5.5 7.2 19h2.9L15.3 5.5h-2.8L8.7 15.8 4.8 5.5H2Z"/><path fill="#C4B5FD" d="M12.2 5.5 16 15.8 19.8 5.5H22L17.4 19h-2.8l-4.6-13.5h2.2Z"/></svg></span>
                  <span translate="no">Vocs</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="rspress" data-label="Rspress">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><defs><linearGradient id="mig-rsp-g" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stop-color="#FFCA28"/><stop offset="1" stop-color="#FF6D00"/></linearGradient></defs><path fill="url(#mig-rsp-g)" d="M13.5 2 3.5 12.2l5.2 2.4L6.8 22l13.7-11.2-5.4-2.1L13.5 2Z"/></svg></span>
                  <span translate="no">Rspress</span>
                </button>
                <button type="button" class="mig-opt" role="option" aria-selected="false" data-mig="hugo" data-label="Hugo">
                  <span class="mig-opt-logo" aria-hidden="true"><svg viewBox="0 0 24 24"><path fill="#FF4088" d="M12 1.2 2.6 6.6v10.8L12 22.8l9.4-5.4V6.6L12 1.2Z"/><path fill="#fff" d="M8.3 7h2.4v3.8h2.6V7h2.4v10h-2.4v-4h-2.6v4H8.3V7Z"/></svg></span>
                  <span translate="no">Hugo</span>
                </button>
              </div>
            </div>

            <div class="mig-quick-strip" aria-label="Popular migration sources">
              <button type="button" class="mig-quick-btn is-active" data-mig-quick="mintlify" title="Mintlify" aria-label="Mintlify"></button>
              <button type="button" class="mig-quick-btn" data-mig-quick="fumadocs" title="Fumadocs" aria-label="Fumadocs"></button>
              <button type="button" class="mig-quick-btn" data-mig-quick="docusaurus" title="Docusaurus" aria-label="Docusaurus"></button>
              <button type="button" class="mig-quick-btn" data-mig-quick="gitbook" title="GitBook" aria-label="GitBook"></button>
              <button type="button" class="mig-quick-btn" data-mig-quick="mkdocs" title="MkDocs" aria-label="MkDocs"></button>
              <button type="button" class="mig-quick-btn" data-mig-quick="vitepress" title="VitePress" aria-label="VitePress"></button>
            </div>
          </div>

          <!-- Fixed 3-Row File/Syntax Mapping Preview (0.0px Height Shift!) -->
          <div class="mig-map mig-map--live" id="mig-map" translate="no">
            <div class="mig-map-row"><code data-mig-from="0">docs.json / mint.json</code><span>→</span><code class="is-to" data-mig-to="0">docmd.config.js (nav + logo)</code></div>
            <div class="mig-map-row"><code data-mig-from="1">&lt;Note&gt; / &lt;Check&gt; / &lt;CardGroup&gt;</code><span>→</span><code class="is-to" data-mig-to="1">&lt;Callout&gt; / &lt;Cards&gt;</code></div>
            <div class="mig-map-row"><code data-mig-from="2">*.mdx + logo/* + favicon</code><span>→</span><code class="is-to" data-mig-to="2">docs/* + static/*</code></div>
          </div>

          <button type="button" class="cmd-pill cmd-pill--wide" id="mig-cmd-btn" onclick="copyCmd(this)" data-cmd="npx @docmd/core migrate --mintlify" aria-label="Copy npx @docmd/core migrate --mintlify">
            <span class="cmd-prompt" aria-hidden="true">$</span>
            <span class="cmd-text" id="mig-cmd-text" translate="no">npx @docmd/core migrate --mintlify</span>
            <span class="copy-icon" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            </span>
          </button>

          <div class="mig-flags" aria-label="Migration CLI flags">
            <button type="button" class="mig-flag-chip" data-mig-flag="auto"><code translate="no">--auto</code><span data-i18n="migrate.flag.auto">detect</span></button>
            <button type="button" class="mig-flag-chip" data-mig-flag="dry-run"><code translate="no">--dry-run</code><span data-i18n="migrate.flag.dryRun">preview</span></button>
            <button type="button" class="mig-flag-chip" data-mig-flag="upgrade"><code translate="no">--upgrade</code><span data-i18n="migrate.flag.upgrade">config</span></button>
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
              <span data-i18n="libs.r1">LRU EJS compiler</span>
              <strong>470k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-matter/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-matter</code>
              <span data-i18n="libs.r2">YAML frontmatter</span>
              <strong>114k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-hl/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-hl</code>
              <span data-i18n="libs.r3">Syntax highlighter</span>
              <strong>250k/s</strong>
            </a>
            <a href="https://docs.docmd.io/lite-mdx/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">lite-mdx</code>
              <span data-i18n="libs.r4">Static MDX compiler</span>
              <strong>877k/s</strong>
            </a>
            <a href="https://docs.docmd.io/embed-lite/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">embed-lite</code>
              <span data-i18n="libs.r5">Privacy media embeds</span>
              <strong>0-cookie</strong>
            </a>
            <a href="https://docs.docmd.io/aiplug/" class="lib-spec-row" target="_blank" rel="noopener">
              <code translate="no">aiplug</code>
              <span data-i18n="libs.r6">Multi-LLM transport</span>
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
            <div class="faq-answer" data-i18n-html="faq.a2">No. Run <code>npx @docmd/core dev</code> in any Markdown folder. Navigation, themes, and search build automatically.</div>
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
          <div class="deploy-strip">
            <span class="deploy-strip-label" data-i18n="closing.deployLabel">Deploy anywhere:</span>
            <div class="deploy-targets" translate="no">
              <span>GitHub Pages</span>
              <span>Cloudflare Pages</span>
              <span>Vercel</span>
              <span>Netlify</span>
              <span>Docker</span>
              <span>file://</span>
            </div>
            <button type="button" class="deploy-cmd-chip" onclick="copyCmd(this)" data-cmd="npx @docmd/core deploy" aria-label="Copy npx @docmd/core deploy">
              <code translate="no">$ npx @docmd/core deploy</code>
            </button>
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

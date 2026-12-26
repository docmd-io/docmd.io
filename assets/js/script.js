document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeaderScroll();
  initEcosystemFlyout();
  initNavDropdown();
  initLangSwitcher();
  initDocsLocaleLinks();
  initPrefetchLinks();
  initScrollReveal();
  initLiveVersionBadge();
  initHeroDocPreview();
  initHeroTree();
  initStoriesCarousel();
  initMarqueeToggle();
  initVerticalShowcase();
  initAgentTabs();
  initComponentStudio();
  initAuthoringGrid();
  initMigrationPicker();
  initHomeLiveSearch();
  initHomeAiChips();
  loadSponsors();
  loadContributors();
  initMarketplace();
  initPluginInstall();
});

function initPrefetchLinks() {
  const prefetched = new Set();
  const prefetch = (href) => {
    if (!href || prefetched.has(href)) return;
    try {
      const url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      prefetched.add(href);
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = url.href;
      document.head.appendChild(link);
    } catch (_) { /* ignore */ }
  };
  document.addEventListener('pointerenter', (e) => {
    const a = e.target?.closest?.('a[href]');
    if (a) prefetch(a.getAttribute('href'));
  }, { capture: true, passive: true });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-on-scroll');
  if (!els.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.04 });
  els.forEach((el) => io.observe(el));
}

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const sync = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  sync();
  window.addEventListener('scroll', sync, { passive: true });
}

function initEcosystemFlyout() {
  const wrap = document.getElementById('nav-ecosystem-wrap');
  const btn = document.getElementById('nav-ecosystem-btn');
  if (!wrap || !btn) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = wrap.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      wrap.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

function initDocsLocaleLinks() {
  const loc = getAppLocale();
  const supportedDocsLocales = ['de', 'es', 'zh'];
  if (!supportedDocsLocales.includes(loc)) return;
  document.querySelectorAll('a[href^="https://docs.docmd.io"]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    const tail = href.slice('https://docs.docmd.io'.length);
    // Keep standalone English-only sister projects unprefixed
    if (/^\/(lite-template|lite-matter|lite-hl|lite-mdx|embed-lite|aiplug|search|assistant)(\/|$)/.test(tail)) return;
    if (tail.startsWith(`/${loc}/`) || tail === `/${loc}`) return;
    const cleanTail = tail.replace(/^\/(de|es|zh|ja|fr|ru)(\/|$)/, '$2');
    a.setAttribute('href', `https://docs.docmd.io/${loc}${cleanTail.startsWith('/') ? cleanTail : '/' + cleanTail}`);
  });
}

function initStoriesCarousel() {
  const track = document.getElementById('stories-track');
  const prev = document.getElementById('story-prev');
  const next = document.getElementById('story-next');
  if (!track || !prev || !next) return;
  const step = () => Math.min(440, track.clientWidth * 0.82);
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
}

function initHeroTree() {
  const tree = document.getElementById('hero-tree');
  const whisper = document.getElementById('hero-tree-whisper');
  const toggleBtn = document.getElementById('hero-tree-toggle');
  if (!tree) return;

  const nodes = Array.from(tree.querySelectorAll('.tree-node'));
  const beams = Array.from(tree.querySelectorAll('.tree-beam'));
  if (!nodes.length) return;

  let activeIdx = 0;
  let hoverPaused = false;
  let userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncPauseUi() {
    tree.classList.toggle('is-paused', userPaused);
    if (toggleBtn) {
      toggleBtn.textContent = userPaused ? 'Play' : 'Pause';
      toggleBtn.setAttribute('aria-label', userPaused ? 'Play diagram animation' : 'Pause diagram animation');
    }
  }
  syncPauseUi();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      userPaused = !userPaused;
      syncPauseUi();
    });
  }

  function activate(idx) {
    activeIdx = idx;
    const node = nodes[idx];
    if (!node) return;
    nodes.forEach((n, i) => n.classList.toggle('is-active', i === idx));
    const beamId = node.dataset.beam;
    beams.forEach((b) => b.classList.toggle('is-lit', b.id === beamId));
    const localizedWhisper = node.querySelector('[data-whisper-text]')?.textContent?.trim() || node.dataset.whisper;
    if (whisper && localizedWhisper) {
      whisper.textContent = localizedWhisper;
    }
  }

  nodes.forEach((node, idx) => {
    node.addEventListener('mouseenter', () => { hoverPaused = true; activate(idx); });
    node.addEventListener('mouseleave', () => { hoverPaused = false; });
    node.addEventListener('focus', () => { hoverPaused = true; activate(idx); });
    node.addEventListener('blur', () => { hoverPaused = false; });
    node.addEventListener('click', () => activate(idx));
  });

  setInterval(() => {
    if (!hoverPaused && !userPaused) activate((activeIdx + 1) % nodes.length);
  }, 3800);
}

function initMarqueeToggle() {
  const marquee = document.getElementById('cap-marquee');
  const btn = document.getElementById('marquee-toggle');
  if (!marquee || !btn) return;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sync = () => {
    marquee.classList.toggle('is-paused', paused);
    btn.textContent = paused ? 'Play' : 'Pause';
    btn.setAttribute('aria-label', paused ? 'Play capabilities ticker' : 'Pause capabilities ticker');
  };
  sync();
  btn.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
}

function initVerticalShowcase() {
  const root = document.getElementById('vertical-showcase');
  if (!root) return;
  const cards = Array.from(root.querySelectorAll('.vcard[data-vpanel]'));
  const panels = Array.from(root.querySelectorAll('.vpanel'));
  if (!cards.length) return;

  let activeIdx = 0;
  let paused = false;

  function select(idx) {
    activeIdx = idx;
    const targetId = cards[idx].dataset.vpanel;
    cards.forEach((c, i) => {
      const on = i === idx;
      c.classList.toggle('is-active', on);
      c.setAttribute('aria-selected', String(on));
    });
    panels.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
  }

  cards.forEach((card, idx) => {
    card.addEventListener('click', () => { paused = true; select(idx); });
  });
  root.addEventListener('mouseenter', () => { paused = true; });
  root.addEventListener('mouseleave', () => { paused = false; });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      if (!paused) select((activeIdx + 1) % cards.length);
    }, 6500);
  }
}

function initAgentTabs() {
  const workbench = document.getElementById('compiler-workbench');
  const tabs = Array.from(document.querySelectorAll('.agent-tab[data-agent]'));
  const panels = Array.from(document.querySelectorAll('.wb-stage-stack > .stage-pane'));
  const fileEl = document.getElementById('agent-pane-file');
  if (!tabs.length) return;

  const fileMap = {
    ui: 'site/routing/index.html',
    llms: 'site/llms.txt',
    mcp: 'docmd mcp · stdio',
    okf: 'site/okf/okf.yaml',
    search: 'site/search-index.json'
  };

  let activeIdx = 0;
  let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function syncCycleClass() {
    if (workbench) workbench.classList.toggle('is-cycling', !paused);
  }
  syncCycleClass();

  function selectTab(idx, focusTab = false) {
    activeIdx = (idx + tabs.length) % tabs.length;
    const selected = tabs[activeIdx];
    const key = selected.dataset.agent;
    const targetId = `agent-${key}`;

    tabs.forEach((t, i) => {
      const cur = i === activeIdx;
      t.classList.toggle('active', cur);
      t.setAttribute('aria-selected', String(cur));
      t.setAttribute('tabindex', cur ? '0' : '-1');
    });
    panels.forEach((p) => {
      p.classList.toggle('is-active', p.id === targetId);
    });
    if (fileEl && fileMap[key]) fileEl.textContent = fileMap[key];
    if (focusTab) selected.focus();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      paused = true;
      syncCycleClass();
      selectTab(idx);
    });
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        paused = true;
        syncCycleClass();
        selectTab(idx + 1, true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        paused = true;
        syncCycleClass();
        selectTab(idx - 1, true);
      }
    });
  });

  if (workbench) {
    workbench.addEventListener('mouseenter', () => { paused = true; syncCycleClass(); });
    workbench.addEventListener('mouseleave', () => {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        paused = false;
        syncCycleClass();
      }
    });
    workbench.addEventListener('focusin', () => { paused = true; syncCycleClass(); });
  }

  setInterval(() => {
    if (!paused) selectTab(activeIdx + 1);
  }, 5400);
}

function initComponentStudio() {
  const studio = document.getElementById('comp-studio');
  const navEl = document.getElementById('comp-nav');
  const viewport = document.getElementById('comp-viewport');
  const syntaxPill = document.getElementById('comp-syntax-pill');
  const docLink = document.getElementById('comp-doc-link');
  const copyBtn = document.getElementById('comp-copy-btn');
  const catBtns = document.querySelectorAll('.comp-cat-btn[data-comp-cat]');
  const modeBtns = document.querySelectorAll('.comp-mode-btn[data-comp-mode]');
  if (!studio || !navEl || !viewport) return;

  const ICONS = {
    code: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    diff: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v14"/><path d="M5 10h14"/><path d="M5 21h14"/></svg>',
    api: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>',
    tree: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    param: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="14" y1="12" y2="12"/><line x1="4" x2="18" y1="18" y2="18"/></svg>',
    play: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
    callout: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>',
    tile: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    colors: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
    tabs: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 3v6"/></svg>',
    acc: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    steps: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg>',
    grid: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    flow: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="6" height="6" x="2" y="9" rx="1"/><rect width="6" height="6" x="16" y="4" rx="1"/><rect width="6" height="6" x="16" y="14" rx="1"/><path d="M8 12h4"/><path d="M12 7v10"/><path d="M12 7h4"/><path d="M12 17h4"/></svg>',
    math: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 7V4H6l6 8-6 8h12v-3"/></svg>',
    hero: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><path d="M6 10h6"/><path d="M6 14h4"/></svg>',
    log: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>',
    embed: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><polygon points="10 9 15 12 10 15 10 9"/></svg>',
    tag: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z"/><path d="M7 7h.01"/></svg>',
    sparkle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    thread: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    ftDir: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg>',
    ftFile: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/></svg>',
    ftCode: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m10 13-2 2 2 2"/><path d="m14 17 2-2-2-2"/></svg>'
  };

  const CATALOG = [
    {
      id: 'code-group', cat: 'code', isNew: true, icon: 'code',
      title: 'Code Groups', desc: 'Synced code tabs remembered across pages.',
      syntax: '::: code-group', docs: '/content/containers/code-group',
      markdown: '::: code-group group:"install"\n```bash [npm]\nnpm install @docmd/core\n```\n```bash [pnpm]\npnpm add @docmd/core\n```\n```python [Python]\npip install docmd-sdk\n```\n:::',
      preview: () => `
        <div class="cs-stack">
          <div class="cs-code-box" data-cs-sync="demo-pkg">
            <div class="cs-code-tabs">
              <button type="button" class="cs-tab-btn is-on" data-cs-tab="npm" data-cs-code="$ npm install @docmd/core">npm</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="pnpm" data-cs-code="$ pnpm add @docmd/core">pnpm</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="bun" data-cs-code="$ bun add @docmd/core">bun</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="py" data-cs-code="$ pip install docmd-sdk">Python</button>
              <span class="cs-sync-tag">Synced</span>
            </div>
            <pre class="cs-code-pre" data-cs-out>$ npm install @docmd/core</pre>
          </div>
          <div class="cs-code-box" data-cs-sync="demo-pkg">
            <div class="cs-code-tabs">
              <button type="button" class="cs-tab-btn is-on" data-cs-tab="npm" data-cs-code="$ npx docmd dev">npm</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="pnpm" data-cs-code="$ pnpm exec docmd dev">pnpm</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="bun" data-cs-code="$ bunx docmd dev">bun</button>
              <button type="button" class="cs-tab-btn" data-cs-tab="py" data-cs-code="$ docmd-sdk serve">Python</button>
              <span class="cs-sync-tag">Follows above</span>
            </div>
            <pre class="cs-code-pre" data-cs-out>$ npx docmd dev</pre>
          </div>
        </div>`
    },
    {
      id: 'diff', cat: 'code', isNew: true, icon: 'diff',
      title: 'Diff Viewer', desc: 'Unified and split diffs from blocks or files.',
      syntax: '::: diff', docs: '/content/containers/diff',
      markdown: '::: diff title="docmd.config.json" view:unified\n```json [Before]\n{ "theme": { "name": "sky" } }\n```\n```json [After]\n{ "template": "default", "theme": { "palette": "ocean" } }\n```\n:::',
      preview: () => `
        <div class="cs-code-box" data-cs-diff>
          <div class="cs-diff-head">
            <strong>docmd.config.json</strong>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="cs-diff-stats"><span class="cs-diff-add-num">+2</span><span class="cs-diff-del-num">-1</span></span>
              <button type="button" class="cs-tab-btn is-on" data-cs-diff-mode="unified">Unified</button>
              <button type="button" class="cs-tab-btn" data-cs-diff-mode="split">Split</button>
            </div>
          </div>
          <div class="cs-diff-lines" data-cs-diff-pane="unified">
            <div class="cs-diff-row"><span class="cs-diff-ln">1</span><span> </span><span>{</span></div>
            <div class="cs-diff-row is-del"><span class="cs-diff-ln">2</span><span>-</span><span>  "theme": { "name": "sky" }</span></div>
            <div class="cs-diff-row is-add"><span class="cs-diff-ln">2</span><span>+</span><span>  "template": "default",</span></div>
            <div class="cs-diff-row is-add"><span class="cs-diff-ln">3</span><span>+</span><span>  "theme": { "palette": "ocean" }</span></div>
            <div class="cs-diff-row"><span class="cs-diff-ln">4</span><span> </span><span>}</span></div>
          </div>
          <div class="cs-diff-lines cs-diff-split" data-cs-diff-pane="split" style="display:none;">
            <div class="cs-diff-split-col">
              <div class="cs-diff-row"><span class="cs-diff-ln">1</span><span> </span><span>{</span></div>
              <div class="cs-diff-row is-del"><span class="cs-diff-ln">2</span><span>-</span><span>  "theme": { "name": "sky" }</span></div>
              <div class="cs-diff-row"><span class="cs-diff-ln">3</span><span> </span><span>}</span></div>
            </div>
            <div class="cs-diff-split-col">
              <div class="cs-diff-row"><span class="cs-diff-ln">1</span><span> </span><span>{</span></div>
              <div class="cs-diff-row is-add"><span class="cs-diff-ln">2</span><span>+</span><span>  "template": "default",</span></div>
              <div class="cs-diff-row is-add"><span class="cs-diff-ln">3</span><span>+</span><span>  "theme": { "palette": "ocean" }</span></div>
            </div>
          </div>
        </div>`
    },
    {
      id: 'openapi', cat: 'code', isNew: true, icon: 'api',
      title: 'OpenAPI Explorer', desc: 'REST reference with interactive API console.',
      syntax: '::: openapi', docs: '/plugins/openapi',
      markdown: '---\nlayout: reference\n---\n\n::: openapi ./api/spec.yaml GET /v1/docs/search /:::',
      preview: () => `
        <div class="cs-code-box">
          <div class="cs-oa-bar">
            <span class="http-get">GET</span>
            <code style="font-family:var(--mono);font-size:0.8rem;">/v1/docs/search?q=offline</code>
            <button type="button" class="cs-oa-run" data-cs-oa-run>Send Request</button>
          </div>
          <div class="cs-oa-res" data-cs-oa-out>
            <div class="cs-oa-status">200 OK · Mock response · 0.4 ms</div>
            <pre style="margin:0;white-space:pre-wrap;">{ "hits": [{ "title": "Offline Search", "score": 0.98 }] }</pre>
          </div>
        </div>`
    },
    {
      id: 'filetree', cat: 'code', isNew: true, icon: 'tree',
      title: 'Filetree', desc: 'Visual directory trees from Markdown lists.',
      syntax: '::: filetree', docs: '/content/containers/filetree',
      markdown: '::: filetree "Workspace"\n- docs/ # Markdown source\n  - **index.md** # Entry point\n  - containers/\n    - code-group.md\n  - ... # More pages\n- docmd.config.json\n:::',
      preview: () => `
        <div class="cs-code-box">
          <div class="cs-diff-head"><strong>Workspace</strong><span style="color:var(--text-4);">filetree</span></div>
          <ul class="cs-ft-list">
            <li class="cs-ft-row"><span class="cs-ft-ico is-dir" aria-hidden="true">${ICONS.ftDir}</span><span>docs/</span><span class="cs-ft-note">Markdown source</span></li>
            <li class="cs-ft-row l1 is-hi"><span class="cs-ft-ico" aria-hidden="true">${ICONS.ftFile}</span><span>index.md</span><span class="cs-ft-note">Entry point</span></li>
            <li class="cs-ft-row l1"><span class="cs-ft-ico is-dir" aria-hidden="true">${ICONS.ftDir}</span><span>containers/</span></li>
            <li class="cs-ft-row l2"><span class="cs-ft-ico" aria-hidden="true">${ICONS.ftFile}</span><span>code-group.md</span></li>
            <li class="cs-ft-row l1" style="color:var(--text-4);"><span class="cs-ft-ico" aria-hidden="true">…</span><span>More pages</span></li>
            <li class="cs-ft-row"><span class="cs-ft-ico" aria-hidden="true">${ICONS.ftCode}</span><span>docmd.config.json</span><span class="cs-ft-note">Manifest</span></li>
          </ul>
        </div>`
    },
    {
      id: 'param', cat: 'code', isNew: true, icon: 'param',
      title: 'Parameters & Fields', desc: 'Nested API, CLI, and config option schemas.',
      syntax: '::: param', docs: '/content/containers/param',
      markdown: '::: param name="Authorization" type="string" required in="header"\nBearer API token.\n:::\n\n::: param name="timeoutMs" type="number" optional default="5000"\nMax request wait time.\n:::',
      preview: () => `
        <div class="cs-card">
          <div class="cs-param-row">
            <div class="cs-param-head">
              <span class="cs-param-name">Authorization</span>
              <span class="cs-pill">string</span>
              <span class="cs-pill is-in">header</span>
              <span class="cs-pill is-req">required</span>
            </div>
            <p class="cs-param-desc">Bearer API token formatted as <code>Bearer &lt;token&gt;</code>.</p>
          </div>
          <div class="cs-param-row">
            <div class="cs-param-head">
              <span class="cs-param-name">options</span>
              <span class="cs-pill">object</span>
              <span class="cs-pill">optional</span>
            </div>
            <div class="cs-param-nest">
              <div class="cs-param-head">
                <span class="cs-param-name">timeoutMs</span>
                <span class="cs-pill">number</span>
                <span class="cs-pill">default: 5000</span>
              </div>
              <p class="cs-param-desc">Maximum duration in milliseconds before aborting.</p>
            </div>
          </div>
        </div>`
    },
    {
      id: 'playground', cat: 'code', isNew: false, icon: 'play',
      title: 'Live Playground', desc: 'Interactive HTML, CSS, and JS sandboxes inline.',
      syntax: '::: playground', docs: '/content/containers/playground',
      markdown: '::: playground "Interactive Counter"\n```html\n<button id="c">Clicks: 0</button>\n```\n```js\nlet n = 0;\nc.onclick = () => c.textContent = "Clicks: " + (++n);\n```\n:::',
      preview: () => `
        <div class="cs-code-box">
          <div class="cs-diff-head">
            <strong>Interactive Counter</strong>
            <span class="cs-tag is-green">Live Sandbox</span>
          </div>
          <div style="padding:20px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <span style="font-size:0.83rem;color:var(--text-3);">Click the sandbox button to test live state:</span>
            <button type="button" class="cs-btn-demo is-solid" style="border:none;cursor:pointer;" data-cs-counter="0">Clicks: 0</button>
          </div>
        </div>`
    },
    {
      id: 'colors', cat: 'visual', isNew: true, icon: 'colors',
      title: 'Color Blocks', desc: 'WCAG palette cards and compact copy pills.',
      syntax: '::: colors', docs: '/content/containers/colors',
      markdown: '::: colors\n#0369a1 "Ocean" "Primary links"\n#0d9488 "Teal" "Success states"\n#6366f1 "Indigo" "Controls"\n#f8fafc "Surface" "Canvas"\n:::',
      preview: () => `
        <div>
          <div class="cs-colors-grid">
            <button type="button" class="cs-color-btn" data-cs-copy-color="#0369a1"><span class="cs-color-chip" style="background:#0369a1;"><span class="cs-color-hint">Copy</span></span><span class="cs-color-meta"><strong>Ocean</strong><code>#0369a1</code></span></button>
            <button type="button" class="cs-color-btn" data-cs-copy-color="#0d9488"><span class="cs-color-chip" style="background:#0d9488;"><span class="cs-color-hint">Copy</span></span><span class="cs-color-meta"><strong>Teal</strong><code>#0d9488</code></span></button>
            <button type="button" class="cs-color-btn" data-cs-copy-color="#6366f1"><span class="cs-color-chip" style="background:#6366f1;"><span class="cs-color-hint">Copy</span></span><span class="cs-color-meta"><strong>Indigo</strong><code>#6366f1</code></span></button>
            <button type="button" class="cs-color-btn" data-cs-copy-color="#f8fafc"><span class="cs-color-chip is-dark-ink" style="background:#f8fafc;"><span class="cs-color-hint">Copy</span></span><span class="cs-color-meta"><strong>Surface</strong><code>#f8fafc</code></span></button>
          </div>
          <div class="cs-colors-compact">
            <button type="button" class="cs-color-pill" data-cs-copy-color="#0ea5e9"><i style="background:#0ea5e9;"></i><span>Sky</span><code>#0ea5e9</code></button>
            <button type="button" class="cs-color-pill" data-cs-copy-color="#10b981"><i style="background:#10b981;"></i><span>Emerald</span><code>#10b981</code></button>
            <button type="button" class="cs-color-pill" data-cs-copy-color="#f59e0b"><i style="background:#f59e0b;"></i><span>Amber</span><code>#f59e0b</code></button>
          </div>
        </div>`
    },
    {
      id: 'tile', cat: 'layout', isNew: true, icon: 'tile',
      title: 'Preview Tiles', desc: 'Icon or cover-banner links balanced in grids.',
      syntax: '::: tile', docs: '/content/containers/tile',
      markdown: '::: grids\n::: grid\n::: tile "Quick Start" url:"/start" icon:"rocket" badge:"Guide"\nCompile your first site in under 30 seconds.\n:::\n:::\n:::',
      preview: () => `
        <div class="cs-grid-2">
          <div class="cs-tile">
            <div class="cs-tile-top"><span class="cs-tile-ico">${ICONS.code}</span><span class="cs-tile-badge">New</span></div>
            <h4>Synced Code Groups</h4>
            <p>Tabs that remember language and package manager choices across pages.</p>
            <span class="cs-tile-cta">Explore -></span>
          </div>
          <div class="cs-tile">
            <div class="cs-tile-top"><span class="cs-tile-ico">${ICONS.api}</span><span class="cs-tile-badge">Interactive</span></div>
            <h4>OpenAPI Reference</h4>
            <p>Two-column endpoint docs with synced snippets and API console.</p>
            <span class="cs-tile-cta">Inspect OpenAPI -></span>
          </div>
        </div>`
    },
    {
      id: 'blogs', cat: 'layout', isNew: true, icon: 'doc',
      title: 'Blogs & Articles', desc: 'Filterable, paginated article grids and lists.',
      syntax: '::: blogs', docs: '/content/containers/blogs',
      markdown: '::: blogs view:grid limit:6 cols:2 filter:true /:::\n\n// Any page with `layout: article` or under `/blog/` is collected automatically.',
      preview: () => `
        <div class="cs-blogs-demo" data-cs-blogs-root>
          <div class="cs-blogs-bar">
            <div class="cs-blogs-chips" role="group" aria-label="Filter articles">
              <button type="button" class="cs-blog-chip is-on" data-cs-blog-tag="all">All</button>
              <button type="button" class="cs-blog-chip" data-cs-blog-tag="ai">AI</button>
              <button type="button" class="cs-blog-chip" data-cs-blog-tag="release">Release</button>
              <button type="button" class="cs-blog-chip" data-cs-blog-tag="eng">Engineering</button>
            </div>
            <div class="mini-tabs-bar">
              <button type="button" class="mini-tab-btn is-on" data-cs-blog-view="grid">Grid</button>
              <button type="button" class="mini-tab-btn" data-cs-blog-view="list">List</button>
            </div>
          </div>
          <div class="cs-blogs-items is-grid" data-cs-blog-items>
            <article class="cs-blog-card" data-cs-blog-tags="release,eng">
              <div class="cs-blog-thumb is-a"><span>v0.11</span></div>
              <div class="cs-blog-copy">
                <div class="cs-blog-tags"><span>Release</span><span>Engineering</span></div>
                <h4>Unified Page Layouts & Blogs</h4>
                <p>Switch cleanly between doc, reference, article, landing, and blank layouts.</p>
                <div class="cs-blog-meta">Dec 12 · 4 min read</div>
              </div>
            </article>
            <article class="cs-blog-card" data-cs-blog-tags="ai">
              <div class="cs-blog-thumb is-b"><span>OKF</span></div>
              <div class="cs-blog-copy">
                <div class="cs-blog-tags"><span>AI</span></div>
                <h4>Compiling Knowledge Bundles</h4>
                <p>Ship structured OKF concepts and MCP tools alongside static HTML docs.</p>
                <div class="cs-blog-meta">Dec 6 · 5 min read</div>
              </div>
            </article>
            <article class="cs-blog-card" data-cs-blog-tags="eng,ai">
              <div class="cs-blog-thumb is-c"><span>BM25</span></div>
              <div class="cs-blog-copy">
                <div class="cs-blog-tags"><span>Engineering</span><span>AI</span></div>
                <h4>Zero-Server Hybrid Search</h4>
                <p>Combine lexical search with local vector ranking directly in the browser.</p>
                <div class="cs-blog-meta">Nov 26 · 6 min read</div>
              </div>
            </article>
            <article class="cs-blog-card" data-cs-blog-tags="release">
              <div class="cs-blog-thumb is-d"><span>API</span></div>
              <div class="cs-blog-copy">
                <div class="cs-blog-tags"><span>Release</span></div>
                <h4>Interactive OpenAPI Console</h4>
                <p>Live fetch and automatic mock responses synthesized from your spec.</p>
                <div class="cs-blog-meta">Nov 18 · 3 min read</div>
              </div>
            </article>
          </div>
        </div>`
    },
    {
      id: 'callout', cat: 'layout', isNew: false, icon: 'callout',
      title: 'Callouts', desc: 'Semantic tip, info, warning, and danger notices.',
      syntax: '::: callout', docs: '/content/containers/callouts',
      markdown: '::: callout tip "Zero-Config Aliases"\nVitePress and Docusaurus callouts (`:::tip`, `:::warning`) work out of the box.\n:::',
      preview: () => `
        <div class="cs-stack">
          <div class="cs-callout is-tip"><strong>Tip · Zero-Config Aliases</strong><p>VitePress and Docusaurus syntax like <code>:::tip</code> and <code>:::warning</code> compiles cleanly with zero rewrites.</p></div>
          <div class="cs-callout is-warn"><strong>Warning · Project Confinement</strong><p>File-backed diffs and playgrounds strictly confine reads inside your project root.</p></div>
        </div>`
    },
    {
      id: 'tabs', cat: 'layout', isNew: false, icon: 'tabs',
      title: 'Synced Tabs', desc: 'Rich Markdown panes with optional cross-page sync.',
      syntax: '::: tabs', docs: '/content/containers/tabs',
      markdown: '::: tabs sync:"deploy"\n::: tab "Cloudflare"\nRun `docmd deploy --cloudflare`.\n:::\n::: tab "Vercel"\nRun `docmd deploy --vercel`.\n:::\n:::',
      preview: () => `
        <div class="cs-code-box" data-cs-sync="demo-tabs">
          <div class="cs-code-tabs">
            <button type="button" class="cs-tab-btn is-on" data-cs-tab="cf" data-cs-code="Generates wrangler.jsonc, site/_headers, and 301 _redirects automatically.">Cloudflare</button>
            <button type="button" class="cs-tab-btn" data-cs-tab="vc" data-cs-code="Generates vercel.json with clean URLs, caching headers, and redirects.">Vercel</button>
            <button type="button" class="cs-tab-btn" data-cs-tab="gh" data-cs-code="Generates .github/workflows/deploy.yml ready for GitHub Pages.">GitHub Pages</button>
          </div>
          <div style="padding:16px;font-size:0.83rem;color:var(--text-2);" data-cs-out>Generates wrangler.jsonc, site/_headers, and 301 _redirects automatically.</div>
        </div>`
    },
    {
      id: 'accordion', cat: 'layout', isNew: true, icon: 'acc',
      title: 'Accordions', desc: 'Collapsible blocks and exclusive FAQ stacks.',
      syntax: '::: accordion-group', docs: '/content/containers/collapsible',
      markdown: '::: accordion-group exclusive\n::: accordion open "Does docmd ship React?"\nNo. Pages compile to plain semantic HTML.\n:::\n::: accordion "Can I use offline search?"\nYes, BM25 + Int8 vectors run 100% locally.\n:::\n:::',
      preview: () => `
        <div class="cs-acc-group" data-cs-acc-group>
          <div class="cs-acc-item is-open">
            <button type="button" class="cs-acc-btn" data-cs-acc-toggle><span>Does docmd ship a framework runtime?</span><span class="cs-acc-chev">▾</span></button>
            <div class="cs-acc-body">No. Every page compiles to plain semantic HTML with zero hydration overhead.</div>
          </div>
          <div class="cs-acc-item">
            <button type="button" class="cs-acc-btn" data-cs-acc-toggle><span>Can search work on air-gapped networks?</span><span class="cs-acc-chev">▾</span></button>
            <div class="cs-acc-body">Yes. Offline BM25 + Int8 vector search runs directly in the browser with zero external API calls.</div>
          </div>
          <div class="cs-acc-item">
            <button type="button" class="cs-acc-btn" data-cs-acc-toggle><span>Are keyboard shortcuts built in?</span><span class="cs-acc-chev">▾</span></button>
            <div class="cs-acc-body">Press <code>?</code> on any docs page to open the shortcuts sheet (<code>⌘K</code>, <code>[</code>, <code>T</code>, <code>←/→</code>).</div>
          </div>
        </div>`
    },
    {
      id: 'steps', cat: 'layout', isNew: false, icon: 'steps',
      title: 'Steps Timeline', desc: 'Numbered vertical walkthroughs with Markdown content.',
      syntax: '::: steps', docs: '/content/containers/steps',
      markdown: '::: steps\n::: step "Initialize"\nRun `npx @docmd/core init`.\n:::\n::: step "Write & Preview"\nAuthor Markdown with instant hot reload.\n:::\n::: step "Ship"\nDeploy static HTML + MCP + llms.txt.\n:::\n:::',
      preview: () => `
        <div class="cs-card cs-steps">
          <div class="cs-step"><span class="cs-step-num">1</span><div><strong>Initialize</strong><p>Run <code>npx @docmd/core init</code> to scaffold your docs directory.</p></div></div>
          <div class="cs-step"><span class="cs-step-num">2</span><div><strong>Write &amp; Preview</strong><p>Author plain Markdown with live hot reload and built-in containers.</p></div></div>
          <div class="cs-step"><span class="cs-step-num">3</span><div><strong>Ship Every Surface</strong><p>Publish static HTML, <code>llms.txt</code>, OKF, and offline search in one build.</p></div></div>
        </div>`
    },
    {
      id: 'cards', cat: 'layout', isNew: false, icon: 'grid',
      title: 'Cards & Grids', desc: 'Auto-balanced multi-column responsive grids.',
      syntax: '::: grids', docs: '/content/containers/grids',
      markdown: '::: grids\n::: card "Rust & JS Engines" icon:zap\nMulti-threaded compiler with identical HTML parity.\n:::\n::: card "Balanced Rows" icon:layout-grid\nEqual-height rows with bottom-aligned CTAs.\n:::\n::: card "Zero Hydration" icon:gauge\nStatic semantic HTML with no framework bundle.\n:::\n::: card "Native Dark Mode" icon:moon\nPalette tokens adapt cleanly across themes.\n:::\n:::',
      preview: () => `
        <div class="cs-grid-2">
          <div class="cs-card"><strong style="display:block;font-size:0.85rem;margin-bottom:4px;">Rust &amp; JS Engines</strong><p style="margin:0;font-size:0.78rem;color:var(--text-3);">Compile thousands of Markdown pages in seconds with identical HTML parity.</p></div>
          <div class="cs-card"><strong style="display:block;font-size:0.85rem;margin-bottom:4px;">Balanced Row Heights</strong><p style="margin:0;font-size:0.78rem;color:var(--text-3);">Cards and bottom actions align automatically across equal-height grid rows.</p></div>
          <div class="cs-card"><strong style="display:block;font-size:0.85rem;margin-bottom:4px;">Zero Client Hydration</strong><p style="margin:0;font-size:0.78rem;color:var(--text-3);">Pure static HTML output with no runtime framework overhead on page load.</p></div>
          <div class="cs-card"><strong style="display:block;font-size:0.85rem;margin-bottom:4px;">Native Theme Palettes</strong><p style="margin:0;font-size:0.78rem;color:var(--text-3);">Switch accent palettes and light or dark appearance without writing CSS.</p></div>
        </div>`
    },
    {
      id: 'mermaid', cat: 'visual', isNew: false, icon: 'flow',
      title: 'Mermaid Diagrams', desc: 'Code-split flowcharts and architecture maps.',
      syntax: '::: mermaid', docs: '/content/containers/mermaid',
      markdown: '```mermaid\ngraph LR\n  A[docs/*.md] --> B[docmd Engine]\n  B --> C[Static HTML]\n  B --> D[MCP & llms.txt]\n  B --> E[Offline Search]\n```',
      preview: () => `
        <div class="cs-mermaid-card">
          <div class="cs-mermaid-bar">
            <span>graph LR · architecture</span>
            <span class="cs-mermaid-zoom" aria-hidden="true"><span>−</span><span>100%</span><span>+</span></span>
          </div>
          <div class="cs-mermaid-canvas">
            <svg class="cs-mermaid-svg" viewBox="0 0 540 162" fill="none" role="img" aria-label="docmd architecture flowchart">
              <defs>
                <marker id="cs-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                  <path d="M 1 1.5 L 8.5 5 L 1 8.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </marker>
              </defs>
              <g style="color:var(--border-hover);">
                <path d="M 124 81 L 178 81" class="cs-m-edge" marker-end="url(#cs-arrow)"/>
                <path d="M 314 81 C 344 81, 344 30, 376 30" class="cs-m-edge" marker-end="url(#cs-arrow)"/>
                <path d="M 314 81 L 376 81" class="cs-m-edge" marker-end="url(#cs-arrow)"/>
                <path d="M 314 81 C 344 81, 344 132, 376 132" class="cs-m-edge" marker-end="url(#cs-arrow)"/>
              </g>
              <rect x="8" y="56" width="114" height="50" rx="9" class="cs-m-node"/>
              <text x="65" y="79" text-anchor="middle" class="cs-m-txt">docs/*.md</text>
              <text x="65" y="95" text-anchor="middle" class="cs-m-sub">Single source</text>

              <rect x="182" y="52" width="132" height="58" rx="10" class="cs-m-node cs-m-node--hi"/>
              <text x="248" y="78" text-anchor="middle" class="cs-m-txt cs-m-txt--hi">docmd Engine</text>
              <text x="248" y="95" text-anchor="middle" class="cs-m-sub">Rust / JS build</text>

              <rect x="380" y="10" width="152" height="40" rx="8" class="cs-m-node"/>
              <text x="456" y="34" text-anchor="middle" class="cs-m-txt">Static HTML</text>

              <rect x="380" y="61" width="152" height="40" rx="8" class="cs-m-node cs-m-node--em"/>
              <text x="456" y="85" text-anchor="middle" class="cs-m-txt cs-m-txt--em">MCP &amp; llms.txt</text>

              <rect x="380" y="112" width="152" height="40" rx="8" class="cs-m-node"/>
              <text x="456" y="136" text-anchor="middle" class="cs-m-txt">Offline Search</text>
            </svg>
            <span style="font-size:0.74rem;color:var(--text-4);">Code-split diagram bundle loads only on pages containing diagrams.</span>
          </div>
        </div>`
    },
    {
      id: 'math', cat: 'visual', isNew: false, icon: 'math',
      title: 'KaTeX Math', desc: 'Build-time equations with zero client JS overhead.',
      syntax: '$$ ... $$', docs: '/plugins/math',
      markdown: '$$\n\\text{score}(q, d) = \\alpha \\cdot \\text{BM25}(q, d) + (1 - \\alpha) \\cdot \\cos(\\vec{q}, \\vec{d})\n$$',
      preview: () => `
        <div class="cs-card" style="text-align:center;padding:24px;">
          <div style="font-family:Georgia,'Times New Roman',serif;font-size:1.15rem;color:var(--text);letter-spacing:0.01em;">
            score(<em>q</em>, <em>d</em>) = <em>α</em> · BM25(<em>q</em>, <em>d</em>) + (1 − <em>α</em>) · cos(<em>q</em>, <em>d</em>)
          </div>
          <div style="margin-top:10px;"><span class="cs-tag is-blue">Server-rendered at build time · 0 KB JS</span></div>
        </div>`
    },
    {
      id: 'hero', cat: 'layout', isNew: false, icon: 'hero',
      title: 'Hero & Sliders', desc: 'Editorial landing headers with interactive slides.',
      syntax: '::: hero', docs: '/content/containers/hero',
      markdown: '::: hero "Ship docs faster" subtitle:"One Markdown source for humans and AI agents."\n::: button "Get Started" url:"/guide" /:::\n:::',
      preview: () => `
        <div class="cs-card" style="text-align:center;padding:24px 20px;background:linear-gradient(180deg,var(--accent-soft),var(--bg-elevated));">
          <span class="cs-tag is-blue" style="margin-bottom:8px;display:inline-block;">v0.11</span>
          <h4 style="margin:0 0 6px;font-size:1.15rem;color:var(--text);">One source. Every surface.</h4>
          <p style="margin:0 0 14px;font-size:0.82rem;color:var(--text-3);">Compile plain Markdown into static HTML, offline search, and MCP tools.</p>
          <div class="cs-btn-row" style="justify-content:center;">
            <span class="cs-btn-demo is-solid">Get Started</span>
            <span class="cs-btn-demo is-outline">Explore API</span>
          </div>
        </div>`
    },
    {
      id: 'changelog', cat: 'layout', isNew: false, icon: 'log',
      title: 'Changelogs', desc: 'Dated version timelines with structured log entries.',
      syntax: '::: changelog', docs: '/content/containers/changelogs',
      markdown: '::: changelog\n::: log "v0.11.0" date:"2026"\nNew editorial default template, color blocks, diff viewer, and OpenAPI console.\n:::\n:::',
      preview: () => `
        <div class="cs-card">
          <div class="cs-log-row">
            <span class="cs-log-ver">v0.11.0</span>
            <div class="cs-log-body"><strong>New Default Template &amp; Built-in Containers</strong><p>Added code groups, diff viewer, filetree, param schemas, colors, and OpenAPI console.</p></div>
          </div>
          <div class="cs-log-row">
            <span class="cs-log-ver">v0.10.3</span>
            <div class="cs-log-body"><strong>Unified Migration Engine</strong><p>One-command migration from Mintlify, Fumadocs, Docusaurus, Starlight, and GitBook.</p></div>
          </div>
        </div>`
    },
    {
      id: 'embed', cat: 'visual', isNew: false, icon: 'embed',
      title: 'URL Embeds', desc: 'Zero-latency YouTube, Figma, and CodePen embeds.',
      syntax: '::: embed', docs: '/content/containers/embed',
      markdown: '::: embed "https://youtu.be/demo" title:"docmd 60-second walkthrough" /:::',
      preview: () => `
        <div class="cs-code-box">
          <div style="aspect-ratio:16/7;background:linear-gradient(135deg,var(--accent-soft),var(--bg-subtle));display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
            <span style="width:42px;height:42px;border-radius:50%;background:var(--accent);color:#fff;display:inline-flex;align-items:center;justify-content:center;">▶</span>
            <span style="font-size:0.82rem;font-weight:580;color:var(--text);">docmd 60-second walkthrough</span>
            <span style="font-size:0.72rem;color:var(--text-4);">Powered by embed-lite · Zero iframe until clicked</span>
          </div>
        </div>`
    },
    {
      id: 'icons', cat: 'visual', isNew: true, icon: 'sparkle',
      title: 'Inline & Block Icons', desc: 'Crisp Lucide icons inline in prose with colour, size, and URL.',
      syntax: '::: icon ... /:::', docs: '/content/containers/icons',
      markdown: 'Ship docs with ::: icon shield-check color:"emerald" /::: zero runtime overhead.\n\n::: icon rocket size:"22" color:"#0369a1" /:::\n::: icon terminal size:"22" color:"amber" /:::\n::: icon github size:"22" url:"https://github.com/docmd-io/docmd" /:::',
      preview: () => `
        <div class="cs-card cs-stack" style="gap:16px;">
          <p style="margin:0;font-size:0.86rem;color:var(--text-2);line-height:1.65;">
            Ship docs with
            <span style="display:inline-flex;align-items:center;vertical-align:-0.18em;color:var(--emerald);margin:0 2px;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg></span>
            zero runtime overhead, matching the surrounding line height automatically.
          </p>
          <div style="display:flex;align-items:center;gap:14px;padding:12px 14px;border:1px solid var(--border);border-radius:var(--r-md);background:var(--bg-subtle);">
            <span style="display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:0.75rem;color:var(--text-2);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0369a1" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
              #0369a1
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:0.75rem;color:var(--text-2);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/></svg>
              amber
            </span>
            <span style="display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:0.75rem;color:var(--text-2);">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              linked
            </span>
          </div>
        </div>`
    },
    {
      id: 'buttons', cat: 'visual', isNew: false, icon: 'tag',
      title: 'Buttons, Tags & Tooltips', desc: 'CTAs, semantic badges, and inline definitions.',
      syntax: '::: button / ::: tag', docs: '/content/containers/buttons',
      markdown: '::: button "Read Docs" url:"/guide" icon:book /:::\n::: tag "Stable" color:"green" /:::\n\nHover ::tooltip[OKF]{Open Knowledge Format bundle for AI agents}.',
      preview: () => `
        <div class="cs-card cs-stack" style="gap:14px;">
          <div class="cs-btn-row">
            <span class="cs-btn-demo is-solid">Read the Docs</span>
            <span class="cs-btn-demo is-outline">API Reference</span>
            <span class="cs-tag is-green">Stable</span>
            <span class="cs-tag is-blue">v0.11</span>
            <span class="cs-tag is-amber">Beta</span>
          </div>
          <p style="margin:0;font-size:0.83rem;color:var(--text-2);">
            Hover or focus inline terms like
            <span class="cs-tooltip-trigger" tabindex="0">OKF Bundle<span class="cs-tooltip-pop">Open Knowledge Format: structured JSON knowledge graph built automatically from Markdown.</span></span>
            for instant glossary context.
          </p>
        </div>`
    },
    {
      id: 'threads', cat: 'scale', isNew: false, icon: 'thread',
      title: 'Threads, Workspaces & RTL', desc: 'Git-synced review comments, multi-project shells, and RTL.',
      syntax: '::: threads / i18n', docs: '/plugins/threads',
      markdown: '::: threads\n- [open] @mgks: Clarify offline search flag.\n:::\n\n// docmd.config.json: projects[] + i18n { dir: "rtl" }',
      preview: () => `
        <div class="cs-card cs-stack" style="gap:12px;">
          <div class="visual-thread-pill">
            <span class="vt-avatar">M</span>
            <span class="vt-text">Clarify offline vector flag in deployment guide</span>
            <button type="button" class="mini-resolve-btn is-resolved" data-cs-resolve aria-pressed="true">✓ Resolved</button>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
            <div class="mini-tabs-bar">
              <button type="button" class="mini-tab-btn is-on" data-cs-rtl="rtl">AR · RTL</button>
              <button type="button" class="mini-tab-btn" data-cs-rtl="ltr">EN · LTR</button>
            </div>
            <span style="font-family:var(--mono);font-size:0.74rem;color:var(--text-3);" data-cs-rtl-label>dir="rtl" mirrored layout</span>
          </div>
          <div class="visual-rtl-frame is-rtl" data-cs-rtl-frame>
            <div class="vrtl-side"><i></i><i class="is-hi"></i><i></i></div>
            <div class="vrtl-body"><b>docs.docmd.io</b><span></span><span class="w70"></span></div>
          </div>
        </div>`
    }
  ];

  let activeCat = 'all';
  let activeId = CATALOG[0].id;
  let activeMode = 'preview';

  function getVisibleItems() {
    return activeCat === 'all' ? CATALOG : CATALOG.filter((c) => c.cat === activeCat);
  }

  function renderNav() {
    const items = getVisibleItems();
    if (!items.some((c) => c.id === activeId) && items.length) {
      activeId = items[0].id;
    }
    navEl.innerHTML = items.map((c) => {
      const active = c.id === activeId;
      const badge = c.isNew ? '<span class="comp-item-new">New</span>' : '';
      return `<button type="button" class="comp-item${active ? ' is-active' : ''}" role="option" aria-selected="${active}" data-comp-id="${c.id}">` +
        `<span class="comp-item-ico" aria-hidden="true">${ICONS[c.icon] || ICONS.code}</span>` +
        `<span class="comp-item-copy">` +
          `<span class="comp-item-title">${c.title}${badge}</span>` +
          `<span class="comp-item-desc">${c.desc}</span>` +
        `</span>` +
      `</button>`;
    }).join('');
    const activeBtn = navEl.querySelector('.comp-item.is-active');
    if (activeBtn && window.innerWidth <= 1024) {
      activeBtn.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }
  }

  function escapeCode(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderStage() {
    const item = CATALOG.find((c) => c.id === activeId) || CATALOG[0];
    if (!item) return;
    if (syntaxPill) syntaxPill.textContent = item.syntax;
    if (docLink) {
      docLink.href = `https://docs.docmd.io${item.docs}`;
      docLink.setAttribute('data-docs-path', item.docs);
    }
    if (activeMode === 'markdown') {
      viewport.innerHTML = `<pre class="comp-md-block comp-canvas" translate="no"><code>${escapeCode(item.markdown)}</code></pre>`;
    } else {
      viewport.innerHTML = `<div class="comp-canvas">${item.preview()}</div>`;
    }
  }

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.compCat || 'all';
      catBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-selected', String(on));
      });
      renderNav();
      renderStage();
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeMode = btn.dataset.compMode || 'preview';
      modeBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      renderStage();
    });
  });

  navEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.comp-item[data-comp-id]');
    if (!btn) return;
    activeId = btn.dataset.compId;
    renderNav();
    renderStage();
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const item = CATALOG.find((c) => c.id === activeId);
      if (!item) return;
      const done = () => {
        copyBtn.classList.add('is-copied');
        const span = copyBtn.querySelector('span');
        const prev = span ? span.textContent : 'Copy';
        if (span) span.textContent = 'Copied';
        setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          if (span) span.textContent = prev;
        }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(item.markdown).then(done).catch(done);
      } else {
        done();
      }
    });
  }

  // Interactive event delegation inside live preview widgets
  viewport.addEventListener('click', (e) => {
    // 1. Synced code-group / tabs
    const tabBtn = e.target.closest('[data-cs-tab]');
    if (tabBtn) {
      const tabKey = tabBtn.dataset.csTab;
      const box = tabBtn.closest('[data-cs-sync]');
      const syncKey = box?.dataset.csSync;
      const scope = syncKey ? viewport.querySelectorAll(`[data-cs-sync="${syncKey}"]`) : [box];
      scope.forEach((b) => {
        if (!b) return;
        const match = b.querySelector(`[data-cs-tab="${tabKey}"]`);
        if (!match) return;
        b.querySelectorAll('[data-cs-tab]').forEach((t) => t.classList.toggle('is-on', t === match));
        const out = b.querySelector('[data-cs-out]');
        if (out && match.dataset.csCode) out.textContent = match.dataset.csCode;
      });
      return;
    }

    // 2. Diff Unified/Split toggle
    const diffBtn = e.target.closest('[data-cs-diff-mode]');
    if (diffBtn) {
      const mode = diffBtn.dataset.csDiffMode;
      const box = diffBtn.closest('[data-cs-diff]');
      if (box) {
        box.querySelectorAll('[data-cs-diff-mode]').forEach((b) => b.classList.toggle('is-on', b === diffBtn));
        box.querySelectorAll('[data-cs-diff-pane]').forEach((p) => {
          p.style.display = p.dataset.csDiffPane === mode ? '' : 'none';
        });
      }
      return;
    }

    // 3. OpenAPI Try It Mock
    const oaBtn = e.target.closest('[data-cs-oa-run]');
    if (oaBtn) {
      const out = viewport.querySelector('[data-cs-oa-out]');
      const ms = (0.3 + Math.random() * 0.4).toFixed(1);
      if (out) {
        out.innerHTML = `<div class="cs-oa-status">200 OK · Mock response · ${ms} ms</div><pre style="margin:0;white-space:pre-wrap;">{ "hits": [{ "title": "Offline Search", "score": 0.98 }, { "title": "MCP Server", "score": 0.94 }] }</pre>`;
      }
      return;
    }

    // 4. Playground Counter
    const cntBtn = e.target.closest('[data-cs-counter]');
    if (cntBtn) {
      const next = (parseInt(cntBtn.dataset.csCounter || '0', 10) || 0) + 1;
      cntBtn.dataset.csCounter = String(next);
      cntBtn.textContent = `Clicks: ${next}`;
      return;
    }

    // 5. Color block click-to-copy
    const colorBtn = e.target.closest('[data-cs-copy-color]');
    if (colorBtn) {
      const val = colorBtn.dataset.csCopyColor;
      const hint = colorBtn.querySelector('.cs-color-hint');
      const done = () => {
        colorBtn.classList.add('is-copied');
        if (hint) hint.textContent = 'Copied';
        setTimeout(() => {
          colorBtn.classList.remove('is-copied');
          if (hint) hint.textContent = 'Copy';
        }, 1200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(val).then(done).catch(done);
      } else {
        done();
      }
      return;
    }

    // 6. Exclusive Accordion Group
    const accBtn = e.target.closest('[data-cs-acc-toggle]');
    if (accBtn) {
      const item = accBtn.closest('.cs-acc-item');
      const group = accBtn.closest('[data-cs-acc-group]');
      if (item && group) {
        const wasOpen = item.classList.contains('is-open');
        group.querySelectorAll('.cs-acc-item').forEach((el) => el.classList.remove('is-open'));
        if (!wasOpen) item.classList.add('is-open');
      }
      return;
    }

    // 7. Thread resolve toggle
    const resBtn = e.target.closest('[data-cs-resolve]');
    if (resBtn) {
      const on = resBtn.classList.toggle('is-resolved');
      resBtn.setAttribute('aria-pressed', String(on));
      resBtn.textContent = on ? '✓ Resolved' : 'Open';
      return;
    }

    // 8. RTL direction toggle
    const rtlBtn = e.target.closest('[data-cs-rtl]');
    if (rtlBtn) {
      const isRtl = rtlBtn.dataset.csRtl === 'rtl';
      viewport.querySelectorAll('[data-cs-rtl]').forEach((b) => b.classList.toggle('is-on', b === rtlBtn));
      const frame = viewport.querySelector('[data-cs-rtl-frame]');
      const lbl = viewport.querySelector('[data-cs-rtl-label]');
      if (frame) frame.classList.toggle('is-rtl', isRtl);
      if (lbl) lbl.textContent = isRtl ? 'dir="rtl" mirrored layout' : 'dir="ltr" standard layout';
      return;
    }

    // 9. Blogs demo: tag filter + Grid/List toggle
    const blogChip = e.target.closest('[data-cs-blog-tag]');
    if (blogChip) {
      const root = blogChip.closest('[data-cs-blogs-root]');
      if (root) {
        const tag = blogChip.dataset.csBlogTag;
        root.querySelectorAll('[data-cs-blog-tag]').forEach((b) => b.classList.toggle('is-on', b === blogChip));
        root.querySelectorAll('[data-cs-blog-tags]').forEach((card) => {
          const tags = (card.dataset.csBlogTags || '').split(',');
          card.hidden = tag !== 'all' && !tags.includes(tag);
        });
      }
      return;
    }
    const blogViewBtn = e.target.closest('[data-cs-blog-view]');
    if (blogViewBtn) {
      const root = blogViewBtn.closest('[data-cs-blogs-root]');
      if (root) {
        const view = blogViewBtn.dataset.csBlogView;
        root.querySelectorAll('[data-cs-blog-view]').forEach((b) => b.classList.toggle('is-on', b === blogViewBtn));
        const itemsWrap = root.querySelector('[data-cs-blog-items]');
        if (itemsWrap) {
          itemsWrap.classList.toggle('is-grid', view === 'grid');
          itemsWrap.classList.toggle('is-list', view === 'list');
        }
      }
    }
  });

  renderNav();
  renderStage();
}

function initAuthoringGrid() {
  // Cell 1: Package tabs
  const pkgBtns = document.querySelectorAll('#cell-containers [data-pkg-cmd]');
  const pkgCode = document.getElementById('cell-pkg-code');
  pkgBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      pkgBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      if (pkgCode) pkgCode.textContent = `$ ${btn.dataset.pkgCmd}`;
    });
  });

  // Cell 4: Workspaces & version switcher
  const wsBtns = document.querySelectorAll('#cell-workspaces [data-ws]');
  const verBtn = document.getElementById('cell-ver-btn');
  const verLabel = document.getElementById('cell-ver-label');
  const routeEl = document.getElementById('cell-ws-route');
  let curWs = 'core';
  let curVer = 'v0.10';
  const syncRoute = () => {
    if (routeEl) routeEl.textContent = `docs.docmd.io/${curVer}/${curWs}/`;
  };
  wsBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      curWs = btn.dataset.ws;
      wsBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      syncRoute();
    });
  });
  if (verBtn) {
    verBtn.addEventListener('click', () => {
      curVer = curVer === 'v0.10' ? 'v0.9' : 'v0.10';
      verBtn.dataset.ver = curVer;
      if (verLabel) verLabel.textContent = curVer;
      syncRoute();
    });
  }

  // Cell 5: Visual LTR <-> RTL layout mirror
  const rtlBtns = document.querySelectorAll('#cell-i18n [data-rtl-mode]');
  const rtlFrame = document.getElementById('cell-rtl-frame');
  const rtlTag = document.getElementById('cell-rtl-tag');
  const rtlLabels = { rtl: 'dir="rtl"', ltr: 'dir="ltr"', 'ltr-zh': 'lang="zh"' };
  rtlBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.rtlMode;
      rtlBtns.forEach((b) => b.classList.toggle('is-on', b === btn));
      if (rtlFrame) rtlFrame.classList.toggle('is-rtl', mode === 'rtl');
      if (rtlTag && rtlLabels[mode]) rtlTag.textContent = rtlLabels[mode];
    });
  });

  // Cell 6: Thread resolve toggle (fixed-box SVG + label)
  const resolveBtn = document.getElementById('cell-resolve-btn');
  if (resolveBtn) {
    resolveBtn.addEventListener('click', () => {
      const on = resolveBtn.classList.toggle('is-resolved');
      resolveBtn.setAttribute('aria-pressed', String(on));
      const label = resolveBtn.querySelector('span');
      if (label) label.textContent = on ? 'Resolved' : 'Open';
    });
  }
}

function parseSemver(v) {
  const m = String(v || '').trim().replace(/^v/, '').match(/^(\d+)\.(\d+)\.(\d+)(?:-([0-9A-Za-z.-]+))?/);
  if (!m) return null;
  return {
    major: +m[1],
    minor: +m[2],
    patch: +m[3],
    pre: m[4] ? m[4].split('.').map((p) => (/^\d+$/.test(p) ? +p : p)) : null
  };
}

function compareSemver(a, b) {
  const pa = parseSemver(a);
  const pb = parseSemver(b);
  if (!pa && !pb) return 0;
  if (!pa) return -1;
  if (!pb) return 1;
  if (pa.major !== pb.major) return pa.major - pb.major;
  if (pa.minor !== pb.minor) return pa.minor - pb.minor;
  if (pa.patch !== pb.patch) return pa.patch - pb.patch;
  if (!pa.pre && !pb.pre) return 0;
  if (!pa.pre) return 1;
  if (!pb.pre) return -1;
  const len = Math.max(pa.pre.length, pb.pre.length);
  for (let i = 0; i < len; i++) {
    const x = pa.pre[i];
    const y = pb.pre[i];
    if (x === undefined) return -1;
    if (y === undefined) return 1;
    if (typeof x === 'number' && typeof y === 'number') {
      if (x !== y) return x - y;
    } else if (typeof x === 'number') {
      return -1;
    } else if (typeof y === 'number') {
      return 1;
    } else if (x !== y) {
      return x < y ? -1 : 1;
    }
  }
  return 0;
}

function initLiveVersionBadge() {
  const badges = Array.from(document.querySelectorAll('.nav-version-badge'));
  if (!badges.length) return;

  const applyVersion = (ver) => {
    if (!ver) return;
    const clean = String(ver).replace(/^v/, '');
    const slug = clean.replace(/-.*$/, '').replace(/\./g, '-');
    badges.forEach((el) => {
      el.textContent = `v${clean}`;
      el.setAttribute('aria-label', `docmd version ${clean} release notes`);
      el.setAttribute('href', `https://docs.docmd.io/release-notes/${slug}`);
    });
  };

  const CACHE_KEY = 'docmd-live-ver';
  const TTL_MS = 30 * 60 * 1000;
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && cached.v && (Date.now() - cached.t) < TTL_MS) {
      applyVersion(cached.v);
      return;
    }
  } catch (_) { /* ignore storage errors */ }

  fetch('https://registry.npmjs.org/-/package/@docmd/core/dist-tags', {
    headers: { Accept: 'application/json' }
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((tags) => {
      if (!tags || typeof tags !== 'object') return;
      const candidates = Object.values(tags).filter((v) => typeof v === 'string' && parseSemver(v));
      if (!candidates.length) return;
      candidates.sort(compareSemver);
      const highest = candidates[candidates.length - 1];
      applyVersion(highest);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ v: highest, t: Date.now() }));
      } catch (_) { /* ignore */ }
    })
    .catch(() => { /* fallback to build-time badge */ });
}

function initHeroDocPreview() {
  const root = document.getElementById('hero-doc-preview');
  if (!root) return;
  const navBtns = Array.from(root.querySelectorAll('.ldp-nav-item[data-ldp]'));
  const panes = Array.from(root.querySelectorAll('.ldp-main > .stage-pane'));
  const tocItems = Array.from(root.querySelectorAll('.ldp-toc-item'));
  const headerTitle = document.getElementById('ldp-header-title');
  if (!navBtns.length || !panes.length) return;

  const tocLabels = {
    quickstart: ['Overview', 'Configuration', 'CLI usage'],
    mcp: ['Overview', 'Markdown chunks', 'IDE config'],
    search: ['Overview', 'Int8 embeddings', 'Offline build']
  };

  function select(id) {
    let activeTitle = '';
    navBtns.forEach((b) => {
      const on = b.dataset.ldp === id;
      b.classList.toggle('is-active', on);
      if (on) activeTitle = b.dataset.title || b.textContent.trim();
    });
    panes.forEach((p) => p.classList.toggle('is-active', p.id === `ldp-pane-${id}`));
    if (headerTitle && activeTitle) headerTitle.textContent = activeTitle;
    const labels = tocLabels[id];
    if (labels && tocItems.length) {
      tocItems.forEach((item, idx) => {
        if (labels[idx]) item.textContent = labels[idx];
      });
    }
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => select(btn.dataset.ldp));
  });

  // Independent Preview Theme Toggle with Cascading Component-by-Component Wave
  const themeBtn = document.getElementById('ldp-theme-toggle');
  let userOverrodePreviewTheme = false;
  const syncPreviewToPageTheme = () => {
    if (userOverrodePreviewTheme) return;
    const pageTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-preview-theme', pageTheme);
  };
  syncPreviewToPageTheme();

  let morphTimer = null;
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      userOverrodePreviewTheme = true;
      const cur = root.getAttribute('data-preview-theme') === 'dark' ? 'dark' : 'light';
      const next = cur === 'dark' ? 'light' : 'dark';
      root.classList.add('is-morphing');
      requestAnimationFrame(() => {
        root.setAttribute('data-preview-theme', next);
      });
      clearTimeout(morphTimer);
      morphTimer = setTimeout(() => {
        root.classList.remove('is-morphing');
      }, 720);
    });
  }

  // Follow outer page theme toggle unless user manually flipped preview theme
  const outerThemeBtn = document.getElementById('theme-toggle');
  if (outerThemeBtn) {
    outerThemeBtn.addEventListener('click', () => {
      setTimeout(syncPreviewToPageTheme, 0);
    });
  }

  // Interactive Copy Context button inside preview
  root.querySelectorAll('[data-ldp-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const span = btn.querySelector('span');
      if (!span) return;
      const orig = btn.dataset.origLabel || span.textContent;
      btn.dataset.origLabel = orig;
      btn.classList.add('is-copied');
      span.textContent = '✓';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        span.textContent = orig;
      }, 1400);
    });
  });

  // In-preview Search dialog
  const searchTrigger = document.getElementById('ldp-search-trigger');
  const searchModal = document.getElementById('ldp-search-modal');
  const searchInput = document.getElementById('ldp-search-input');
  const searchClose = document.getElementById('ldp-search-close');
  const searchItems = Array.from(root.querySelectorAll('.ldp-sr-item[data-ldp-jump]'));

  function setSearchOpen(open) {
    if (!searchModal) return;
    searchModal.classList.toggle('is-open', open);
    searchModal.setAttribute('aria-hidden', String(!open));
    if (open && searchInput) {
      searchInput.value = '';
      searchItems.forEach((item) => { item.style.display = ''; });
      setTimeout(() => searchInput.focus(), 40);
    }
  }

  if (searchTrigger) {
    searchTrigger.addEventListener('click', () => setSearchOpen(true));
  }
  if (searchClose) {
    searchClose.addEventListener('click', () => setSearchOpen(false));
  }
  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) setSearchOpen(false);
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      searchItems.forEach((item) => {
        const hay = item.textContent.toLowerCase();
        item.style.display = (!q || hay.includes(q)) ? '' : 'none';
      });
    });
  }
  searchItems.forEach((item) => {
    item.addEventListener('click', () => {
      select(item.dataset.ldpJump);
      setSearchOpen(false);
    });
  });

  // In-preview Ask AI dock (hover expands via CSS; click locks open & focuses input)
  const aiDock = document.getElementById('ldp-ai-dock');
  const aiFab = document.getElementById('ldp-ai-fab');
  const aiClose = document.getElementById('ldp-ai-close');
  const aiInput = document.getElementById('ldp-ai-input');
  const aiChips = Array.from(root.querySelectorAll('.ldp-ai-chip[data-ai-fill]'));

  function setAiOpen(open) {
    if (!aiDock || !aiFab) return;
    aiDock.classList.toggle('is-open', open);
    aiFab.setAttribute('aria-expanded', String(open));
    if (open && aiInput) setTimeout(() => aiInput.focus(), 50);
  }

  if (aiFab) {
    aiFab.addEventListener('click', (e) => {
      e.stopPropagation();
      setAiOpen(!aiDock.classList.contains('is-open'));
    });
  }
  if (aiClose) {
    aiClose.addEventListener('click', (e) => {
      e.stopPropagation();
      setAiOpen(false);
      if (aiInput) aiInput.blur();
    });
  }
  aiChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      setAiOpen(true);
      if (aiInput) {
        aiInput.value = chip.dataset.aiFill || '';
        aiInput.focus();
      }
    });
  });
  document.addEventListener('click', (e) => {
    if (aiDock && aiDock.classList.contains('is-open') && !aiDock.contains(e.target)) {
      setAiOpen(false);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (searchModal?.classList.contains('is-open')) setSearchOpen(false);
      if (aiDock?.classList.contains('is-open')) setAiOpen(false);
    }
  });
}

function initMigrationPicker() {
  const dropdown = document.getElementById('mig-dropdown');
  const trigger = document.getElementById('mig-trigger');
  const triggerLogo = document.getElementById('mig-trigger-logo');
  const triggerLabel = document.getElementById('mig-trigger-label');
  const menu = document.getElementById('mig-menu');
  const options = Array.from(document.querySelectorAll('#mig-menu .mig-opt[data-mig]'));
  const quickBtns = Array.from(document.querySelectorAll('.mig-quick-btn[data-mig-quick]'));
  const mapEl = document.getElementById('mig-map');
  const cmdBtn = document.getElementById('mig-cmd-btn');
  const cmdText = document.getElementById('mig-cmd-text');
  const flagChips = Array.from(document.querySelectorAll('.mig-flag-chip[data-mig-flag]'));
  if (!dropdown || !trigger || !menu || !options.length) return;

  const MIGRATE_MAPPINGS = {
    mintlify: [
      ['docs.json / mint.json', 'docmd.config.js (nav + logo)'],
      ['<Note> / <Check> / <CardGroup>', '<Callout> / <Cards>'],
      ['*.mdx + logo/* + favicon', 'docs/* + static/*']
    ],
    fumadocs: [
      ['content/docs/**/meta.json', 'docmd.config.js navigation'],
      ['<Callout> / <Cards> / <Tabs>', 'docmd native containers'],
      ['content/docs/*.mdx + public/*', 'docs/* + static/*']
    ],
    docusaurus: [
      ['docusaurus.config.js + sidebars.js', 'docmd.config.js'],
      [':::note / :::tip / <Tabs>', '::: callout / ::: tabs'],
      ['docs/*.mdx + static/*', 'docs/* + static/*']
    ],
    starlight: [
      ['astro.config.mjs (starlight)', 'docmd.config.js'],
      ['<Aside> / <CardGrid> / <Steps>', '<Callout> / <Cards> / <Steps>'],
      ['src/content/docs/* + public/*', 'docs/* + static/*']
    ],
    nextra: [
      ['pages/**/_meta.json + theme.config', 'docmd.config.js navigation'],
      ['<Callout> / <Tabs> / <Steps>', 'docmd native containers'],
      ['pages/*.mdx + public/*', 'docs/* + static/*']
    ],
    gitbook: [
      ['SUMMARY.md + .gitbook.yaml', 'docmd.config.js navigation'],
      ['{% hint %} / {% tabs %} / {% embed %}', '::: callout / ::: tabs'],
      ['.gitbook/assets/* + *.md', 'static/assets/* + docs/*']
    ],
    mkdocs: [
      ['mkdocs.yml (nav + theme)', 'docmd.config.js'],
      ['!!! note / ??? tip / === tab', '::: callout / ::: tabs'],
      ['docs/*.md + static assets', 'docs/* + static/*']
    ],
    readme: [
      ['docs/**/*.md + _order.yaml', 'docmd.config.js navigation'],
      ['> 📘 / > 🚧 / > ❗️ callouts', '::: callout info / warning'],
      ['category frontmatter + assets', 'docs/* + static/*']
    ],
    vitepress: [
      ['.vitepress/config.mts', 'docmd.config.js'],
      ['::: tip / ::: info / code-group', '::: callout / ::: tabs'],
      ['docs/*.md + public/*', 'docs/* + static/*']
    ],
    fern: [
      ['fern/docs.yml (navigation)', 'docmd.config.js'],
      ['<Note> / <Tip> / <CodeBlocks>', '<Callout> / ::: tabs'],
      ['fern/pages/*.mdx + assets/*', 'docs/* + static/*']
    ],
    redocly: [
      ['redocly.yaml + sidebars.yaml', 'docmd.config.js'],
      ['{% admonition %} / {% tabs %}', '::: callout / ::: tabs'],
      ['*.md + openapi.yaml specs', 'docs/* + OpenAPI plugin']
    ],
    vuepress: [
      ['.vuepress/config.ts + sidebar', 'docmd.config.js'],
      ['::: tip / ::: warning / details', '::: callout / ::: collapsible'],
      ['docs/*.md + .vuepress/public/*', 'docs/* + static/*']
    ],
    docsify: [
      ['_sidebar.md + index.html config', 'docmd.config.js'],
      ['!> alert / ?> tip blockquotes', '::: callout danger / info'],
      ['README.md + *.md + media', 'docs/index.md + docs/*']
    ],
    docus: [
      ['app.config.ts + content/_dir.yml', 'docmd.config.js'],
      ['::alert / ::code-group / ::card', '::: callout / ::: tabs / ::: card'],
      ['content/*.md + public/*', 'docs/* + static/*']
    ],
    mdbook: [
      ['book.toml + src/SUMMARY.md', 'docmd.config.js'],
      ['{{#include file.rs}} directives', 'Inlined Markdown code blocks'],
      ['src/*.md + theme assets', 'docs/* + static/*']
    ],
    jekyll: [
      ['_config.yml + _data/nav.yml', 'docmd.config.js'],
      ['{% highlight %} / Liquid calls', 'Fenced code + ::: callout'],
      ['_docs/*.md + assets/*', 'docs/* + static/*']
    ],
    'github-wiki': [
      ['_Sidebar.md + Home.md', 'docmd.config.js + docs/index.md'],
      ['[[Wiki Page]] & [!NOTE] alerts', 'Markdown links + ::: callout'],
      ['*.md wiki pages + images', 'docs/* + static/*']
    ],
    vocs: [
      ['vocs.config.ts (sidebar)', 'docmd.config.js'],
      [':::info / :::code-group / ::::steps', '::: callout / ::: tabs / ::: steps'],
      ['docs/pages/*.mdx + public/*', 'docs/* + static/*']
    ],
    rspress: [
      ['rspress.config.ts + _meta.json', 'docmd.config.js'],
      [':::tip / <Tabs> / <PackageManager>', '::: callout / ::: tabs'],
      ['docs/*.mdx + docs/public/*', 'docs/* + static/*']
    ],
    hugo: [
      ['hugo.toml + _index.md weights', 'docmd.config.js navigation'],
      ['{{< notice >}} / {{< tabs >}}', '::: callout / ::: tabs'],
      ['content/docs/*.md + static/*', 'docs/* + static/*']
    ]
  };

  // Clone authentic brand SVGs from #mig-menu into the 6 quick-pick icon buttons
  const optionByKey = new Map();
  options.forEach((opt) => {
    const key = opt.dataset.mig;
    optionByKey.set(key, opt);
  });
  quickBtns.forEach((btn) => {
    const key = btn.dataset.migQuick;
    const opt = optionByKey.get(key);
    const svg = opt?.querySelector('.mig-opt-logo svg');
    if (svg) btn.replaceChildren(svg.cloneNode(true));
  });

  let activeSource = 'mintlify';
  let modeOverride = null; // null | 'auto' | 'upgrade'
  let dryRun = false;

  function setOpen(open) {
    dropdown.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }

  function renderCmd() {
    if (!cmdBtn || !cmdText) return;
    const base = modeOverride
      ? `npx @docmd/core migrate --${modeOverride}`
      : `npx @docmd/core migrate --${activeSource}`;
    const full = dryRun ? `${base} --dry-run` : base;
    cmdBtn.dataset.cmd = full;
    cmdBtn.setAttribute('aria-label', `Copy ${full}`);
    cmdText.textContent = full;
    flagChips.forEach((chip) => {
      const flag = chip.dataset.migFlag;
      const isOn = (flag === 'dry-run' && dryRun) || (flag === modeOverride);
      chip.classList.toggle('is-on', isOn);
      chip.setAttribute('aria-pressed', String(isOn));
    });
  }

  function selectSource(key) {
    const opt = optionByKey.get(key);
    if (!opt) return;
    activeSource = key;
    modeOverride = null;

    options.forEach((o) => {
      const on = o === opt;
      o.classList.toggle('is-selected', on);
      o.setAttribute('aria-selected', String(on));
    });
    quickBtns.forEach((b) => {
      b.classList.toggle('is-active', b.dataset.migQuick === key);
    });

    if (triggerLabel) triggerLabel.textContent = opt.dataset.label || key;
    const svg = opt.querySelector('.mig-opt-logo svg');
    if (triggerLogo && svg) triggerLogo.replaceChildren(svg.cloneNode(true));

    const rows = MIGRATE_MAPPINGS[key];
    if (mapEl && rows) {
      rows.forEach(([from, to], idx) => {
        const fromEl = mapEl.querySelector(`[data-mig-from="${idx}"]`);
        const toEl = mapEl.querySelector(`[data-mig-to="${idx}"]`);
        if (fromEl) fromEl.textContent = from;
        if (toEl) toEl.textContent = to;
      });
    }

    renderCmd();
    setOpen(false);
  }

  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!dropdown.classList.contains('is-open'));
  });

  options.forEach((opt) => {
    opt.addEventListener('click', () => selectSource(opt.dataset.mig));
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectSource(btn.dataset.migQuick));
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdown.classList.contains('is-open')) {
      setOpen(false);
      trigger.focus();
    }
  });

  flagChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const flag = chip.dataset.migFlag;
      if (flag === 'dry-run') {
        dryRun = !dryRun;
      } else if (flag === 'auto' || flag === 'upgrade') {
        modeOverride = modeOverride === flag ? null : flag;
      }
      renderCmd();
    });
  });

  selectSource('mintlify');
}

function initHomeLiveSearch() {
  const input = document.getElementById('home-live-search');
  const list = document.getElementById('home-live-results');
  const msEl = document.getElementById('home-live-ms');
  const presets = document.querySelectorAll('.preset-chip[data-q]');
  if (!input || !list) return;

  const corpus = [
    { title: 'Offline semantic vector search', meta: '/plugins/search', tags: 'offline vector semantic search embeddings private browser', base: 98 },
    { title: 'Air-gapped & file:// builds', meta: '/deployment/offline', tags: 'offline file airgapped local intranet mermaid', base: 92 },
    { title: 'Multilingual embedding models', meta: '/search/models', tags: 'multilingual i18n language vector embeddings offline', base: 87 },
    { title: 'MCP server for Cursor & Claude', meta: '/reference/mcp-server', tags: 'mcp server agent cursor claude windsurf json-rpc ai', base: 99 },
    { title: 'llms.txt & OKF knowledge graph', meta: '/plugins/llms', tags: 'mcp llms okf agent graph ai context', base: 93 },
    { title: 'Arabic, RTL & stringMode i18n', meta: '/configuration/localisation', tags: 'rtl arabic hebrew i18n localisation translation zh de', base: 98 },
    { title: 'Migrate from Docusaurus & VitePress', meta: '/migration/docusaurus', tags: 'docusaurus vitepress mkdocs starlight migrate import', base: 97 },
    { title: 'Inline Threads discussions', meta: '/plugins/threads', tags: 'threads comments reactions review shadow-dom', base: 94 }
  ];

  function render(q) {
    const t0 = performance.now();
    const tokens = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let ranked = corpus.map((item) => {
      if (!tokens.length) return { item, score: item.base };
      const hay = (item.title + ' ' + item.meta + ' ' + item.tags).toLowerCase();
      let hits = 0;
      tokens.forEach((t) => { if (hay.includes(t)) hits += 1; });
      return { item, score: hits ? Math.min(99, 82 + hits * 8) : 0 };
    }).filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);

    if (!ranked.length) ranked = corpus.slice(0, 3).map((item) => ({ item, score: 82 }));

    list.innerHTML = ranked.map(({ item, score }) => `
      <div class="ls-hit">
        <div class="ls-hit-copy"><strong>${item.title}</strong><span>${item.meta}</span></div>
        <div class="ls-score-wrap"><div class="ls-meter"><i style="width:${score}%"></i></div><span class="ls-score">${score}%</span></div>
      </div>
    `).join('');
    if (msEl) msEl.textContent = `${Math.max(0.2, (performance.now() - t0)).toFixed(1)} ms`;
  }

  input.addEventListener('input', () => {
    presets.forEach((p) => p.classList.toggle('active', p.dataset.q === input.value.trim()));
    render(input.value);
  });

  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.q;
      presets.forEach((p) => p.classList.toggle('active', p === btn));
      render(btn.dataset.q);
    });
  });
}

function initHomeAiChips() {
  const chips = Array.from(document.querySelectorAll('.live-ai-btn[data-ai]'));
  const panes = Array.from(document.querySelectorAll('.ai-stage-stack > .stage-pane'));
  if (!chips.length || !panes.length) return;

  function select(idx, focusTab = false) {
    const curIdx = (idx + chips.length) % chips.length;
    const selected = chips[curIdx];
    const targetId = `ai-pane-${selected.dataset.ai}`;
    chips.forEach((c, i) => {
      const cur = i === curIdx;
      c.classList.toggle('active', cur);
      c.setAttribute('aria-selected', String(cur));
      c.setAttribute('tabindex', cur ? '0' : '-1');
    });
    panes.forEach((p) => p.classList.toggle('is-active', p.id === targetId));
    if (focusTab) selected.focus();
  }

  chips.forEach((chip, idx) => {
    chip.addEventListener('click', () => select(idx));
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); select(idx + 1, true); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); select(idx - 1, true); }
    });
  });
}

/* --- Nav Dropdown (compact screens) --- */
function initNavDropdown() {
  const toggle = document.querySelector('.nav-dropdown-toggle');
  const menu = document.querySelector('.nav-dropdown-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('active');
    toggle.classList.toggle('active', isOpen);
  });

  document.addEventListener('click', () => {
    menu.classList.remove('active');
    toggle.classList.remove('active');
  });

  menu.addEventListener('click', (e) => e.stopPropagation());
}

/* --- Theme Logic --- */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;
  const icon = toggle.querySelector('.theme-icon') || toggle;

  function applyTheme(mode, persist) {
    document.documentElement.setAttribute('data-theme', mode);
    if (persist) localStorage.setItem('docmd-theme', mode);

    icon.innerHTML =
      mode === 'dark'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }

  const param = new URLSearchParams(window.location.search).get('theme');
  const saved = localStorage.getItem('docmd-theme');
  const system = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

  if (param === 'light' || param === 'dark') {
    applyTheme(param, false);
  } else {
    applyTheme(saved || system, false);
  }

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark', true);
  });
}

/* --- Language Switcher --- */
function getAppLocale() {
  const pathname = window.location.pathname;
  const segments = pathname.split('/').filter(Boolean);
  const knownLocales = ['de', 'zh', 'es', 'ja', 'fr', 'ru'];
  if (segments.length > 0 && knownLocales.includes(segments[0])) {
    return segments[0];
  }
  return 'en';
}

function initLangSwitcher() {
  const toggle = document.getElementById('lang-toggle');
  const dropdown = document.getElementById('lang-dropdown');
  if (!toggle || !dropdown) return;

  const pathname = window.location.pathname;
  const segments = pathname.split('/').filter(Boolean);
  const knownLocales = ['de', 'zh', 'es', 'ja', 'fr', 'ru'];

  let currentLocale = 'en';
  let cleanSegments = [...segments];
  if (segments.length > 0 && knownLocales.includes(segments[0])) {
    currentLocale = segments[0];
    cleanSegments.shift();
  }
  const cleanRoute = '/' + (cleanSegments.length ? cleanSegments.join('/') + '/' : '');

  dropdown.querySelectorAll('.lang-option').forEach(btn => {
    const lang = btn.dataset.lang;
    btn.classList.toggle('active', lang === currentLocale);
    const targetHref = lang === 'en' ? cleanRoute : `/${lang}${cleanRoute}`;
    btn.setAttribute('href', targetHref);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = targetHref;
    });
  });

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('active');
  });
}

/* --- Interactive Hero Tabs --- */
function initHeroTabs() {
  const tabBtns = document.querySelectorAll('.hero-tab-btn');
  const panes = document.querySelectorAll('.hero-pane');
  if (!tabBtns.length || !panes.length) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.tab;
      tabBtns.forEach(b => b.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const targetPane = document.getElementById(targetId);
      if (targetPane) targetPane.classList.add('active');
    });
  });
}

/* --- Interactive Feature Demo Tabs --- */
function initFeatureTabs() {
  const demoTabs = document.querySelectorAll('.demo-tab[data-demo]');
  const demoPanes = document.querySelectorAll('.demo-pane');
  if (!demoTabs.length) return;

  demoTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.demo;
      demoTabs.forEach(t => t.classList.remove('active'));
      demoPanes.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const activePane = document.getElementById(target);
      if (activePane) activePane.classList.add('active');
    });
  });
}

/* --- Interactive Search Demo --- */
function initSearchDemo() {
  const input = document.getElementById('demo-search-input');
  const resultsContainer = document.getElementById('demo-search-results');
  if (!input || !resultsContainer) return;

  const mockData = [
    { title: 'Getting Started & Installation', path: '/getting-started/installation', keywords: ['install', 'getting started', 'setup', 'npm', 'npx'] },
    { title: 'Configuration Reference', path: '/configuration/general', keywords: ['config', 'docmd.config.js', 'options', 'theme', 'title'] },
    { title: 'UI Containers & Markdown Syntax', path: '/content/containers', keywords: ['containers', 'callout', 'tabs', 'cards', 'warning', 'note'] },
    { title: 'Offline Semantic Search Plugin', path: '/plugins/search', keywords: ['search', 'semantic', 'vector', 'offline', 'index'] },
    { title: 'AI Agent Skills & MCP Server', path: '/api/mcp-server', keywords: ['mcp', 'ai', 'agent', 'skill', 'llms', 'claude'] }
  ];

  function renderResults(query) {
    const q = query.toLowerCase().trim();
    if (!q) {
      resultsContainer.innerHTML = mockData.map((item, idx) => `
        <div class="demo-result ${idx === 0 ? 'active' : ''}">
          <span class="demo-result-title">${item.title}</span>
          <span class="demo-result-path">${item.path}</span>
        </div>
      `).join('');
      return;
    }

    const filtered = mockData.filter(item => 
      item.title.toLowerCase().includes(q) || 
      item.path.toLowerCase().includes(q) ||
      item.keywords.some(k => k.includes(q))
    );

    if (filtered.length === 0) {
      resultsContainer.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-3);font-size:0.85rem">No matching results found for "${query}"</div>`;
    } else {
      resultsContainer.innerHTML = filtered.map((item, idx) => `
        <div class="demo-result ${idx === 0 ? 'active' : ''}">
          <span class="demo-result-title">${item.title}</span>
          <span class="demo-result-path">${item.path}</span>
        </div>
      `).join('');
    }
  }

  input.addEventListener('input', (e) => {
    renderResults(e.target.value);
  });
}

/* --- Sponsors & Integration Partners Loader --- */
async function loadSponsors() {
  const homeGrid = document.getElementById('sponsors-grid');
  const partnersShowcase = document.getElementById('partners-showcase');
  const corpGrid = document.getElementById('corporate-sponsors-grid');
  const backersGrid = document.getElementById('individual-backers-grid');
  if (!homeGrid && !partnersShowcase && !corpGrid && !backersGrid) return;

  const isSafeUrl = (u) => {
    try {
      const parsed = new URL(String(u || ''), window.location.origin);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch { return false; }
  };

  const makeAddBtn = (href, title) => {
    const a = document.createElement('a');
    a.href = href;
    if (href.startsWith('https://')) { a.target = '_blank'; a.rel = 'noopener'; }
    a.className = 'sp-img';
    a.title = title;
    a.style.cssText = 'display:flex;align-items:center;justify-content:center;background:var(--bg-elevated);color:var(--text-3);border:1px dashed var(--border-hover)';
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '18');
    svg.setAttribute('height', '18');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const p1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p1.setAttribute('d', 'M5 12h14');
    const p2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p2.setAttribute('d', 'M12 5v14');
    svg.append(p1, p2);
    a.appendChild(svg);
    return a;
  };

  const makeAvatarLink = (url, imgUrl, title) => {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'sp-img';
    a.title = title || '';
    if (isSafeUrl(imgUrl)) a.style.backgroundImage = `url("${imgUrl.replace(/"/g, '%22')}")`;
    return a;
  };

  const makePartnerCard = (item, fallbackSubtitle) => {
    const a = document.createElement('a');
    a.href = isSafeUrl(item.url) ? item.url : '/sponsors/';
    a.target = '_blank';
    a.rel = 'noopener';
    a.className = 'sp-partner-live';
    if (item.logoLight && isSafeUrl(item.logoLight)) {
      const img = document.createElement('img');
      img.src = item.logoLight;
      img.alt = item.name || '';
      img.className = 'logo-light';
      a.appendChild(img);
    }
    if (item.logoDark && isSafeUrl(item.logoDark)) {
      const img = document.createElement('img');
      img.src = item.logoDark;
      img.alt = item.name || '';
      img.className = 'logo-dark';
      a.appendChild(img);
    }
    const meta = document.createElement('div');
    meta.className = 'sp-partner-live-meta';
    const strong = document.createElement('strong');
    strong.textContent = item.name || '';
    const span = document.createElement('span');
    span.textContent = item.tagline || item.integrationLabel || fallbackSubtitle;
    meta.append(strong, span);
    a.appendChild(meta);
    return a;
  };

  let ghSponsors = [];
  let partnersData = { partners: [], corporate: [] };

  try {
    const res = await fetch('/assets/sponsors.json');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) ghSponsors = data;
    }
  } catch (e) {}

  try {
    const res = await fetch('/assets/partners.json');
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data === 'object') {
        partnersData.partners = Array.isArray(data.partners) ? data.partners : [];
        partnersData.corporate = Array.isArray(data.corporate) ? data.corporate : [];
      }
    }
  } catch (e) {}

  if (homeGrid) {
    homeGrid.replaceChildren();
    const allDirect = [...partnersData.partners, ...partnersData.corporate];
    allDirect.forEach((p) => {
      const logo = p.logo || p.logoLight || p.avatarUrl || '';
      if (logo && isSafeUrl(p.url)) homeGrid.appendChild(makeAvatarLink(p.url, logo, p.name));
    });
    ghSponsors.forEach((s) => {
      if (isSafeUrl(s.url)) homeGrid.appendChild(makeAvatarLink(s.url, s.avatarUrl, s.login));
    });
    homeGrid.appendChild(makeAddBtn('/sponsors/', 'Become a Sponsor or Integration Partner'));
  }

  if (partnersShowcase) {
    const combined = [...partnersData.partners, ...partnersData.corporate];
    if (combined.length > 0) {
      partnersShowcase.replaceChildren();
      combined.forEach((p) =>
        partnersShowcase.appendChild(
          makePartnerCard(p, p.tier ? `${p.tier} Sponsor` : 'Official Integration Partner')
        )
      );
    }
  }

  if (backersGrid) {
    backersGrid.replaceChildren();
    ghSponsors.forEach((s) => {
      if (isSafeUrl(s.url)) backersGrid.appendChild(makeAvatarLink(s.url, s.avatarUrl, s.login));
    });
    backersGrid.appendChild(makeAddBtn('https://github.com/sponsors/docmd-io', 'Back docmd on GitHub Sponsors'));
  }
}

/* --- Contributors Loader (Live from GitHub API or local JSON) --- */
async function loadContributors() {
  const grid = document.getElementById('contributors-grid');
  if (!grid) return;

  function renderList(list) {
    if (!list || !list.length) return;
    grid.innerHTML = list.map(c => `
      <a href="${c.url || ('https://github.com/' + c.login)}" target="_blank" rel="noopener" class="contributor-item" title="${c.login} · ${c.contributions || 1} contributions">
        <div class="contributor-avatar" style="background-image:url(${c.avatarUrl || ('https://github.com/' + c.login + '.png?size=96')})"></div>
        <span class="contributor-name">${c.login}</span>
        <span class="contributor-handle">@${c.login}</span>
      </a>
    `).join('');
  }

  try {
    const res = await fetch('/assets/contributors.json');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        renderList(data);
        return;
      }
    }
  } catch (e) {}

  // Fallback to live public GitHub API
  try {
    const res = await fetch('https://api.github.com/repos/docmd-io/docmd/contributors?per_page=100');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        const filtered = data
          .filter(c => c.type !== 'Bot' && !c.login.includes('[bot]'))
          .map(c => ({
            login: c.login,
            avatarUrl: c.avatar_url,
            url: c.html_url,
            contributions: c.contributions
          }));
        renderList(filtered);
      }
    }
  } catch (e) {}
}

/* --- Copy Command helper --- */
window.copyCmd = function (btn) {
  const target = btn || document.querySelector('.btn-code');
  if (!target) return;

  const text = (target.dataset.cmd || target.textContent.trim().replace(/^\$\s*/, '')).trim();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }

  if (target._copyTimer) clearTimeout(target._copyTimer);
  target.classList.add('copied');
  const icon = target.querySelector('.copy-icon');

  const makeCheckSvg = (size) => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', '#10b981');
    svg.setAttribute('stroke-width', '2.5');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', 'M20 6 9 17l-5-5');
    svg.appendChild(p);
    return svg;
  };

  if (icon) {
    icon.replaceChildren(makeCheckSvg(14));
  } else {
    let hint = target.querySelector('.copy-hint');
    if (!hint) {
      hint = document.createElement('span');
      hint.className = 'copy-hint';
      const isInlineOverlay = target.classList.contains('mp-inline-cmd');
      if (!isInlineOverlay) {
        hint.style.cssText = 'display:inline-flex;align-items:center;margin-left:8px;color:#10b981;font-size:0.75rem;font-weight:600;letter-spacing:0.02em;gap:3px;';
      }
      hint.append(makeCheckSvg(12), document.createTextNode('Copied'));
      target.appendChild(hint);
    }
  }

  target._copyTimer = setTimeout(() => {
    target.classList.remove('copied');
    if (icon) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('width', '14');
      svg.setAttribute('height', '14');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', 'currentColor');
      svg.setAttribute('stroke-width', '2');
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('width', '14');
      rect.setAttribute('height', '14');
      rect.setAttribute('x', '8');
      rect.setAttribute('y', '8');
      rect.setAttribute('rx', '2');
      rect.setAttribute('ry', '2');
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2');
      svg.append(rect, p);
      icon.replaceChildren(svg);
    } else {
      const hint = target.querySelector('.copy-hint');
      if (hint) hint.remove();
    }
  }, 1600);
};

/* --- Copy Code Snippet helper --- */
window.copySnippet = function (btn) {
  const codeBox = btn.closest('.dev-code-window')?.querySelector('pre');
  if (!codeBox) return;
  navigator.clipboard.writeText(codeBox.textContent);
  const orig = btn.innerHTML;
  btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg> Copied!`;
  setTimeout(() => { btn.innerHTML = orig; }, 2000);
};

window.copyCodeBlock = function (btn, copiedText = 'Copied!') {
  const codeBox = btn.closest('.assistant-code-block')?.querySelector('pre');
  if (!codeBox) return;
  navigator.clipboard.writeText(codeBox.textContent);
  const orig = btn.innerHTML;
  btn.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>${copiedText}</span>`;
  setTimeout(() => { btn.innerHTML = orig; }, 2000);
};

/* --- Lazy Video Loader --- */
function initLazyVideos() {
  const videos = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const video = entry.target;
          video.src = video.dataset.src;
          video.load();
          video.removeAttribute('data-src');
          video.play().catch(() => {});
          obs.unobserve(video);
        }
      });
    }, { rootMargin: '0px 0px 200px 0px' });

    videos.forEach(v => observer.observe(v));
  } else {
    videos.forEach(v => {
      v.src = v.dataset.src;
      v.load();
      v.play().catch(() => {});
    });
  }
}

/* --- Semantic Vector Field Canvas (Organic Floating Nodes) --- */
function initVectorFieldCanvas() {
  const canvas = document.getElementById('search-vector-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);
  }

  resize();
  window.addEventListener('resize', resize, { passive: true });

  // Philosophical representation of semantic vector space:
  // Document concepts floating as embedded vectors in continuous latent space,
  // drifting smoothly with gentle Brownian wandering and soft, elegant luminescence.
  const DOT_COUNT = 38;
  const lightColors = [
    { r: 124, g: 58, b: 237 }, // Rich violet
    { r: 139, g: 92, b: 246 }, // Brand violet
    { r: 109, g: 40, b: 217 }, // Deep violet
    { r: 99, g: 102, b: 241 },  // Periwinkle indigo
    { r: 168, g: 85, b: 247 }  // Soft purple
  ];

  const darkColors = [
    { r: 192, g: 132, b: 252 }, // Luminous violet
    { r: 216, g: 180, b: 254 }, // Bright lavender
    { r: 168, g: 85, b: 247 }, // Soft purple
    { r: 165, g: 180, b: 252 }, // Periwinkle
    { r: 232, g: 121, b: 249 }  // Soft fuchsia violet
  ];

  const dots = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    dots.push({
      x: Math.random() * (width || 1200),
      y: Math.random() * (height || 600),
      radius: 2.0 + Math.random() * 2.2,
      baseAlpha: 0.36 + Math.random() * 0.16,
      pulseSpeed: 0.008 + Math.random() * 0.014,
      pulseOffset: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18,
      colorIndex: Math.floor(Math.random() * lightColors.length)
    });
  }

  let time = 0;

  function render() {
    time += 0.011;
    ctx.clearRect(0, 0, width, height);

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const activePalette = isDark ? darkColors : lightColors;

    // 1. Draw subtle semantic proximity links between nearby vector nodes
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 85) {
          const lineAlpha = (1 - dist / 85) * (isDark ? 0.22 : 0.16);
          const col = activePalette[dots[i].colorIndex];
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.strokeStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${lineAlpha})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }

    // 2. Render organic wandering vector nodes
    for (let i = 0; i < dots.length; i++) {
      const d = dots[i];
      const col = activePalette[d.colorIndex];

      // Organic wandering in latent vector space
      d.x += d.vx + Math.sin(time + d.pulseOffset) * 0.10;
      d.y += d.vy + Math.cos(time + d.pulseOffset * 1.25) * 0.10;

      // Soft wrap edges
      if (d.x < -24) d.x = width + 24;
      else if (d.x > width + 24) d.x = -24;
      if (d.y < -24) d.y = height + 24;
      else if (d.y > height + 24) d.y = -24;

      // Breathing luminescence with clearly visible core
      const currentAlpha = d.baseAlpha + Math.sin(time * 1.3 + d.pulseOffset) * 0.06;
      const alpha = Math.max(0.24, Math.min(isDark ? 0.65 : 0.58, currentAlpha));

      // Draw soft ambient halo
      const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius * 3.2);
      grad.addColorStop(0, `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha * (isDark ? 0.40 : 0.32)})`);
      grad.addColorStop(0.5, `rgba(${col.r}, ${col.g}, ${col.b}, ${alpha * 0.12})`);
      grad.addColorStop(1, `rgba(${col.r}, ${col.g}, ${col.b}, 0)`);

      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius * 3.2, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Draw visible, defined core
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
      const coreAlpha = Math.min(isDark ? 0.88 : 0.76, alpha + (isDark ? 0.22 : 0.18));
      ctx.fillStyle = `rgba(${col.r}, ${col.g}, ${col.b}, ${coreAlpha})`;
      ctx.fill();
    }

    requestAnimationFrame(render);
  }

  // Start rendering immediately so motion is continuous
  render();

  // Smoothly fade in once page loads and animation is running
  requestAnimationFrame(() => {
    setTimeout(() => {
      canvas.classList.add('is-visible');
    }, 150);
  });
}

/* --- Search Interactive Live Palette with Human Typing & Auto-Sorting --- */
const SEARCH_SCENARIOS = {
  en: [
    {
      id: 'auth',
      query: 'authentication secure tokens',
      stats: 'Cosine Similarity · 3 matches in 0.3ms · 100% Client-Side Vector',
      matchLabel: 'match',
      cards: [
        {
          id: 'auth-sessions',
          title: 'User Authentication & Sessions',
          path: '/getting-started/security',
          body: 'Configure how your application handles <mark class="search-highlight">user login</mark>, secure cookies, token generation, and stateless session verification.',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth & Single Sign-On (SSO)',
          path: '/plugins/auth-providers',
          body: 'Authenticate documentation access through GitHub, Google, and enterprise <mark class="search-highlight">OAuth</mark> SAML providers.',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'Route Guards & Security Tokens',
          path: '/configuration/routing',
          body: 'Define private directories, verify cryptographic <mark class="search-highlight">tokens</mark>, and prevent unauthenticated access to protected paths.',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'custom dark theme colors',
      stats: 'Dense 384-Dim Vector · 3 matches in 0.4ms · 100% Client-Side Vector',
      matchLabel: 'match',
      cards: [
        {
          id: 'theme-colors',
          title: 'Custom CSS Variables & Color Tokens',
          path: '/theming/available-themes',
          body: 'Override CSS variables in <mark class="search-highlight">custom.css</mark> to configure dark mode palettes, surface contrasts, and brand <mark class="search-highlight">colors</mark>.',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'Dark Mode Syntax Highlighting',
          path: '/theming/code-blocks',
          body: 'Choose from 40+ pre-bundled Prism and Shiki themes with automatic light and <mark class="search-highlight">dark mode</mark> adaptation.',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'Dynamic Theme Switcher & Toggle',
          path: '/content/theming-api',
          body: 'Zero-flicker client-side theme switching with automatic system appearance detection and manual toggle persistence.',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'offline wasm vector embeddings',
      stats: 'Quantized Int8 Vector · 3 matches in 0.2ms · Zero Network Calls',
      matchLabel: 'match',
      cards: [
        {
          id: 'wasm-runtime',
          title: 'Browser Search Runtime (<3KB)',
          path: '/plugins/search/architecture',
          body: 'Lightweight <mark class="search-highlight">client search runtime</mark> executes integer vector math directly in the browser with zero external dependencies.',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'Build-Time Vector Quantization',
          path: '/plugins/search/indexing',
          body: 'Pre-computes document chunk <mark class="search-highlight">embeddings</mark> during compilation, packing whole indices into compact offline JSON chunks.',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'Hybrid BM25 + Cosine Re-ranker',
          path: '/plugins/search/ranking',
          body: 'Combines exact lexical keyword matching with meaning-aware dense vectors for instant, typo-tolerant relevance.',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  zh: [
    {
      id: 'auth',
      query: '用户安全认证与鉴权令牌',
      stats: '余弦相似度 · 0.3ms 完成 3 项匹配 · 100% 客户端纯前端向量',
      matchLabel: '匹配度',
      cards: [
        {
          id: 'auth-sessions',
          title: '用户认证与会话管理',
          path: '/zh/getting-started/security',
          body: '配置应用如何处理<mark class="search-highlight">用户登录</mark>、安全 Cookie、令牌生成及无状态会话安全校验。',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth 与单点登录 (SSO)',
          path: '/zh/plugins/auth-providers',
          body: '通过 GitHub、Google 以及企业级 <mark class="search-highlight">OAuth</mark> SAML 提供商实现文档访问权限认证。',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: '路由守卫与安全令牌',
          path: '/zh/configuration/routing',
          body: '定义私有目录，校验密码学<mark class="search-highlight">令牌</mark>，阻止未经授权访问受保护路径。',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: '自定义暗黑主题颜色变量',
      stats: '稠密 384 维向量 · 0.4ms 完成 3 项匹配 · 100% 客户端向量检索',
      matchLabel: '匹配度',
      cards: [
        {
          id: 'theme-colors',
          title: '自定义 CSS 变量与色彩设计令牌',
          path: '/zh/theming/available-themes',
          body: '在 <mark class="search-highlight">custom.css</mark> 中覆盖 CSS 变量，定制深色模式配色、表面对比度与品牌<mark class="search-highlight">颜色</mark>。',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: '代码语法高亮方案',
          path: '/zh/theming/code-blocks',
          body: '从 40 多款内置 Prism 与 Shiki 主题中自由选择，支持随明暗主题无缝自适应切换。',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: '无闪烁动态主题切换器',
          path: '/zh/content/theming-api',
          body: '零闪烁纯客户端主题即时切换，支持操作系统外观自动跟随与手动模式持久化存储。',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: '离线 wasm 向量嵌入计算',
      stats: 'Int8 量化向量 · 0.2ms 完成检索 · 零网络请求调用',
      matchLabel: '匹配度',
      cards: [
        {
          id: 'wasm-runtime',
          title: '超轻量浏览器搜索运行时 (<3KB)',
          path: '/zh/plugins/search/architecture',
          body: '体积小于 3KB 的轻量<mark class="search-highlight">客户端搜索运行时</mark>，直接在浏览器中高效运行整型向量数学运算。',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: '构建期向量量化压缩',
          path: '/zh/plugins/search/indexing',
          body: '在编译期间预先计算文档文本块的<mark class="search-highlight">向量嵌入</mark>，并将整个索引压缩打包为离线 JSON 分块。',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: '混合 BM25 + 余弦相似度重排器',
          path: '/zh/plugins/search/ranking',
          body: '完美结合精确关键词词法匹配与语义感知稠密向量，实现毫秒级容错的精准搜索体验。',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  de: [
    {
      id: 'auth',
      query: 'authentifizierung sichere tokens',
      stats: 'Kosinus-Ähnlichkeit · 3 Treffer in 0,3 ms · 100% Client-seitiger Vektor',
      matchLabel: 'Übereinstimmung',
      cards: [
        {
          id: 'auth-sessions',
          title: 'Benutzerauthentifizierung & Sitzungen',
          path: '/de/getting-started/security',
          body: 'Konfigurieren Sie, wie Ihre Anwendung <mark class="search-highlight">Benutzer-Logins</mark>, sichere Cookies, Token-Generierung und zustandslose Sitzungsverifizierung handhabt.',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth & Single Sign-On (SSO)',
          path: '/de/plugins/auth-providers',
          body: 'Authentifizieren Sie Dokumentationszugriffe über GitHub, Google und unternehmensweite <mark class="search-highlight">OAuth</mark>-SAML-Anbieter.',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'Routenschutz & Private Dokumente',
          path: '/de/configuration/routing',
          body: 'Definieren Sie geschützte Verzeichnisse, verifizieren Sie kryptografische <mark class="search-highlight">Tokens</mark> und verhindern Sie unbefugten Zugriff.',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'anpassbare dunkle theme farben',
      stats: 'Dichter 384-Dim Vektor · 3 Treffer in 0,4 ms · 100% Client-seitiger Vektor',
      matchLabel: 'Übereinstimmung',
      cards: [
        {
          id: 'theme-colors',
          title: 'Eigene CSS-Variablen & Farbtokens',
          path: '/de/theming/available-themes',
          body: 'Überschreiben Sie CSS-Variablen in <mark class="search-highlight">custom.css</mark>, um Dark-Mode-Paletten, Oberflächenkontraste und Marken<mark class="search-highlight">farben</mark> anzupassen.',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'Dark-Mode Syntaxhervorhebung',
          path: '/de/theming/code-blocks',
          body: 'Wählen Sie aus über 40 mitgelieferten Prism- und Shiki-Themes mit automatischer Anpassung an Hell- und <mark class="search-highlight">Dunkelmodus</mark>.'
          ,startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'Dynamischer Theme-Umschalter',
          path: '/de/content/theming-api',
          body: 'Flimmerfreies clientseitiges Umschalten des Themes mit automatischer Systemerkennung und manueller Speicherung.',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'offline wasm vektoreinbettungen',
      stats: 'Quantisierter Int8-Vektor · 3 Treffer in 0,2 ms · Keine Netzwerkaufrufe',
      matchLabel: 'Übereinstimmung',
      cards: [
        {
          id: 'wasm-runtime',
          title: 'Browser-Suchlaufzeit (<3KB)',
          path: '/de/plugins/search/architecture',
          body: 'Leichtgewichtige <mark class="search-highlight">Client-Suchlaufzeit</mark> führt Integer-Vektormathematik direkt im Browser ohne externe Abhängigkeiten aus.',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'Vektorquantisierung beim Build',
          path: '/de/plugins/search/indexing',
          body: 'Berechnet <mark class="search-highlight">Vektoreinbettungen</mark> während der Kompilierung vor und packt Indizes in kompakte Offline-JSON-Dateien.',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'Hybrider BM25 + Kosinus-Re-Ranker',
          path: '/de/plugins/search/ranking',
          body: 'Kombiniert exakte lexikalische Schlüsselwortsuche mit dichten Vektoren für sofortige, fehlertolerante Relevanz.',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  es: [
    {
      id: 'auth',
      query: 'autenticacion tokens seguros',
      stats: 'Similitud Coseno · 3 coincidencias en 0,3 ms · Vector 100% en Cliente',
      matchLabel: 'coincidencia',
      cards: [
        {
          id: 'auth-sessions',
          title: 'Autenticación de Usuarios y Sesiones',
          path: '/es/getting-started/security',
          body: 'Configura cómo gestiona tu aplicación el <mark class="search-highlight">inicio de sesión</mark>, cookies seguras, tokens y verificación de sesiones sin estado.',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth y Single Sign-On (SSO)',
          path: '/es/plugins/auth-providers',
          body: 'Autentica el acceso a la documentación mediante GitHub, Google y proveedores empresariales <mark class="search-highlight">OAuth</mark> SAML.',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'Protección de Rutas y Tokens',
          path: '/es/configuration/routing',
          body: 'Define directorios privados, verifica <mark class="search-highlight">tokens</mark> criptográficos y evita accesos no autenticados.',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'colores personalizados tema oscuro',
      stats: 'Vector Denso 384-Dim · 3 coincidencias en 0,4 ms · Vector 100% en Cliente',
      matchLabel: 'coincidencia',
      cards: [
        {
          id: 'theme-colors',
          title: 'Variables CSS Personalizadas y Tokens',
          path: '/es/theming/available-themes',
          body: 'Sobrescribe variables CSS en <mark class="search-highlight">custom.css</mark> para configurar temas oscuros, contrastes y <mark class="search-highlight">colores</mark> de marca.',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'Resaltado de Sintaxis en Modo Oscuro',
          path: '/es/theming/code-blocks',
          body: 'Elige entre más de 40 temas integrados de Prism y Shiki con adaptación automática a modo claro y <mark class="search-highlight">oscuro</mark>.',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'Selector Dinámico de Temas',
          path: '/es/content/theming-api',
          body: 'Cambio de tema sin parpadeos en el navegador con detección automática del sistema y persistencia manual.',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'incrustaciones vectoriales wasm offline',
      stats: 'Vector Cuantizado Int8 · 3 coincidencias en 0,2 ms · Cero Llamadas de Red',
      matchLabel: 'coincidencia',
      cards: [
        {
          id: 'wasm-runtime',
          title: 'Motor de Búsqueda para Navegador (<3KB)',
          path: '/es/plugins/search/architecture',
          body: 'Ligero <mark class="search-highlight">motor de búsqueda en cliente</mark> ejecuta operaciones matemáticas vectoriales directamente en el navegador sin dependencias.',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'Cuantización Vectorial en Compilación',
          path: '/es/plugins/search/indexing',
          body: 'Precalcula <mark class="search-highlight">incrustaciones</mark> de texto durante la compilación empaquetando todo el índice en archivos JSON sin conexión.',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'Reordenador Híbrido BM25 + Coseno',
          path: '/es/plugins/search/ranking',
          body: 'Combina coincidencia léxica exacta con vectores densos para una relevancia instantánea tolerante a erratas.',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  ja: [
    {
      id: 'auth',
      query: 'ユーザー認証 セキュアトークン',
      stats: 'コサイン類似度 · 0.3ms で 3 件一致 · 100% クライアントサイドベクトル',
      matchLabel: '一致',
      cards: [
        {
          id: 'auth-sessions',
          title: 'ユーザー認証とセッション管理',
          path: '/ja/getting-started/security',
          body: 'アプリケーションが<mark class="search-highlight">ユーザーログイン</mark>、セキュアクッキー、トークン生成、ステートレスセッション検証を処理する方法を設定します。',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth とシングルサインオン (SSO)',
          path: '/ja/plugins/auth-providers',
          body: 'GitHub、Google、および企業向け <mark class="search-highlight">OAuth</mark> SAML プロバイダーを介してドキュメントアクセスを認証します。',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'ルート保護とセキュリティトークン',
          path: '/ja/configuration/routing',
          body: 'プライベートディレクトリを定義し、暗号化<mark class="search-highlight">トークン</mark>を検証して保護されたパスへのアクセスを制御します。',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'カスタム ダークテーマ カラー',
      stats: '384次元 高密度ベクトル · 0.4ms で 3 件一致 · 100% クライアントサイドベクトル',
      matchLabel: '一致',
      cards: [
        {
          id: 'theme-colors',
          title: 'カスタム CSS 変数とカラートークン',
          path: '/ja/theming/available-themes',
          body: '<mark class="search-highlight">custom.css</mark> の CSS 変数を上書きして、ダークモード配色、コントラスト、ブランド<mark class="search-highlight">カラー</mark>を設定します。',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'ダークモード コード構文ハイライト',
          path: '/ja/theming/code-blocks',
          body: '40種類以上の組み込み Prism および Shiki テーマから選択でき、ライト・<mark class="search-highlight">ダークモード</mark>へ自動適応します。',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'ちらつきのない動的テーマ切り替え',
          path: '/ja/content/theming-api',
          body: 'OS の外観設定の自動検出と手動切り替えの永続化により、完全クライアントサイドで即座にテーマを切り替えます。',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'オフライン wasm ベクトル埋め込み',
      stats: 'Int8 量子化ベクトル · 0.2ms で 3 件一致 · ネットワーク通信ゼロ',
      matchLabel: '一致',
      cards: [
        {
          id: 'wasm-runtime',
          title: '超軽量ブラウザ検索エンジン (<3KB)',
          path: '/ja/plugins/search/architecture',
          body: '3KB 未満の軽量<mark class="search-highlight">クライアント検索ランタイム</mark>が、外部依存関係なしでブラウザ内で直接ベクトル計算を実行します。',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'ビルド時ベクトル量子化圧縮',
          path: '/ja/plugins/search/indexing',
          body: 'ビルド時にドキュメントテキストの<mark class="search-highlight">ベクトル埋め込み</mark>を事前計算し、コンパクトなオフライン JSON ファイルにパッケージ化します。',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'ハイブリッド BM25 + コサイン リランカー',
          path: '/ja/plugins/search/ranking',
          body: '完全一致キーワード検索と意味理解ベクトル検索を組み合わせ、タイポに強い即時の一致精度を提供します。',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  fr: [
    {
      id: 'auth',
      query: 'authentification tokens securises',
      stats: 'Similarité Cosinus · 3 résultats en 0,3 ms · Vecteur 100% Côté Client',
      matchLabel: 'correspondance',
      cards: [
        {
          id: 'auth-sessions',
          title: 'Authentification des Utilisateurs & Sessions',
          path: '/fr/getting-started/security',
          body: 'Configurez la gestion des <mark class="search-highlight">connexions utilisateurs</mark>, des cookies sécurisés, des tokens et de la validation de session sans état.',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth & Authentification Unique (SSO)',
          path: '/fr/plugins/auth-providers',
          body: 'Authentifiez l\'accès à la documentation via GitHub, Google et les fournisseurs d\'entreprise <mark class="search-highlight">OAuth</mark> SAML.',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'Gardes de Route & Tokens de Sécurité',
          path: '/fr/configuration/routing',
          body: 'Définissez des répertoires privés, vérifiez les <mark class="search-highlight">tokens</mark> cryptographiques et empêchez les accès non autorisés.',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'couleurs theme sombre personnalisees',
      stats: 'Vecteur Dense 384-Dim · 3 résultats en 0,4 ms · Vecteur 100% Côté Client',
      matchLabel: 'correspondance',
      cards: [
        {
          id: 'theme-colors',
          title: 'Variables CSS Personnalisées & Tokens',
          path: '/fr/theming/available-themes',
          body: 'Surchargez les variables CSS dans <mark class="search-highlight">custom.css</mark> pour ajuster les palettes sombres, les contrastes et les <mark class="search-highlight">couleurs</mark> de marque.',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'Coloration Syntaxique Mode Sombre',
          path: '/fr/theming/code-blocks',
          body: 'Choisissez parmi plus de 40 thèmes Prism et Shiki avec adaptation automatique aux modes clair et <mark class="search-highlight">sombre</mark>.',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'Sélecteur de Thème Dynamique',
          path: '/fr/content/theming-api',
          body: 'Changement de thème côté client sans scintillement avec détection automatique du système et sauvegarde du choix.',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'plongements vectoriels wasm hors ligne',
      stats: 'Vecteur Quantifié Int8 · 3 résultats en 0,2 ms · Zéro Appel Réseau',
      matchLabel: 'correspondance',
      cards: [
        {
          id: 'wasm-runtime',
          title: 'Moteur de Recherche Navigateur (<3 Ko)',
          path: '/fr/plugins/search/architecture',
          body: 'Un <mark class="search-highlight">moteur de recherche client</mark> ultra-léger exécute les calculs vectoriels directement dans le navigateur sans dépendance.',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'Quantification Vectorielle à la Compilation',
          path: '/fr/plugins/search/indexing',
          body: 'Précalcule les <mark class="search-highlight">plongements</mark> lors de la compilation et assemble l\'index dans des fichiers JSON hors ligne compacts.',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'Reclassement Hybride BM25 + Cosinus',
          path: '/fr/plugins/search/ranking',
          body: 'Combine la recherche par mot-clé exacte et les vecteurs denses pour une pertinence instantanée tolérante aux fautes de frappe.',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ],
  ru: [
    {
      id: 'auth',
      query: 'аутентификация токены безопасности',
      stats: 'Косинусное сходство · 3 совпадения за 0,3 мс · 100% Векторный клиентский поиск',
      matchLabel: 'совпадение',
      cards: [
        {
          id: 'auth-sessions',
          title: 'Аутентификация пользователей и сессии',
          path: '/ru/getting-started/security',
          body: 'Настройте обработку <mark class="search-highlight">входа пользователей</mark>, безопасных cookies, генерации токенов и проверки сессий без сохранения состояния.',
          startScore: 74,
          midScore: 91,
          endScore: 99
        },
        {
          id: 'oauth-sso',
          title: 'OAuth и единый вход (SSO)',
          path: '/ru/plugins/auth-providers',
          body: 'Аутентифицируйте доступ к документации через GitHub, Google и корпоративные <mark class="search-highlight">OAuth</mark> SAML-провайдеры.',
          startScore: 88,
          midScore: 84,
          endScore: 87
        },
        {
          id: 'route-guards',
          title: 'Защита маршрутов и приватные документы',
          path: '/ru/configuration/routing',
          body: 'Определяйте закрытые директории, проверяйте криптографические <mark class="search-highlight">токены</mark> и блокируйте доступ к защищенным путям.',
          startScore: 61,
          midScore: 78,
          endScore: 94
        }
      ]
    },
    {
      id: 'theme',
      query: 'пользовательские цвета темной темы',
      stats: 'Плотный 384-мерный вектор · 3 совпадения за 0,4 мс · 100% Векторный клиентский поиск',
      matchLabel: 'совпадение',
      cards: [
        {
          id: 'theme-colors',
          title: 'Пользовательские переменные CSS и токены',
          path: '/ru/theming/available-themes',
          body: 'Переопределяйте переменные CSS в <mark class="search-highlight">custom.css</mark> для настройки тёмных палитр, контраста и фирменных <mark class="search-highlight">цветов</mark>.',
          startScore: 70,
          midScore: 92,
          endScore: 99
        },
        {
          id: 'syntax-schemes',
          title: 'Подсветка синтаксиса в тёмной теме',
          path: '/ru/theming/code-blocks',
          body: 'Выбирайте из более чем 40 встроенных тем Prism и Shiki с автоматической адаптацией к светлой и <mark class="search-highlight">тёмной теме</mark>.',
          startScore: 65,
          midScore: 86,
          endScore: 93
        },
        {
          id: 'theme-switch',
          title: 'Динамический переключатель темы',
          path: '/ru/content/theming-api',
          body: 'Мгновенное переключение темы на клиенте без мерцания с автоматическим определением темы ОС и сохранением настроек.',
          startScore: 86,
          midScore: 83,
          endScore: 88
        }
      ]
    },
    {
      id: 'wasm',
      query: 'офлайн wasm векторные эмбеддинги',
      stats: 'Квантованный Int8 вектор · 3 совпадения за 0,2 мс · Ноль сетевых запросов',
      matchLabel: 'совпадение',
      cards: [
        {
          id: 'wasm-runtime',
          title: 'Браузерный поисковый движок (<3КБ)',
          path: '/ru/plugins/search/architecture',
          body: 'Легковесный <mark class="search-highlight">клиентский поисковый движок</mark> вычисляет векторные операции прямо в браузере без внешних зависимостей.',
          startScore: 72,
          midScore: 93,
          endScore: 99
        },
        {
          id: 'build-quant',
          title: 'Квантование векторов при сборке',
          path: '/ru/plugins/search/indexing',
          body: 'Предварительно вычисляет <mark class="search-highlight">эмбеддинги</mark> фрагментов текста при сборке и упаковывает индекс в компактные офлайн JSON-файлы.',
          startScore: 84,
          midScore: 86,
          endScore: 96
        },
        {
          id: 'hybrid-rank',
          title: 'Гибридный реранкер BM25 + Косинус',
          path: '/ru/plugins/search/ranking',
          body: 'Объединяет точный лексический поиск по ключевым словам и плотные смысловые векторы для мгновенных результатов.',
          startScore: 68,
          midScore: 79,
          endScore: 89
        }
      ]
    }
  ]
};

function initSearchSandbox() {
  const palette = document.querySelector('.search-live-palette');
  if (!palette) return;

  const queryEl = palette.querySelector('#live-search-query');
  const resultsEl = palette.querySelector('#live-search-results');
  const statsEl = palette.querySelector('#live-search-stats');

  const locale = getAppLocale();
  const scenarios = SEARCH_SCENARIOS[locale] || SEARCH_SCENARIOS.en;

  function buildScenarioDom(scenario) {
    if (!resultsEl) return;
    const matchLabel = scenario.matchLabel || 'match';
    resultsEl.innerHTML = scenario.cards.map((item, idx) => `
      <div class="palette-result-card ${idx === 0 ? 'is-top-match' : ''}" data-card-id="${item.id}" role="listitem">
        <div class="palette-result-header">
          <div class="palette-result-title-group">
            <div class="palette-result-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>
            </div>
            <div>
              <div class="palette-result-title">${item.title}</div>
              <div class="palette-result-path">${item.path}</div>
            </div>
          </div>
          <span class="palette-score-badge high-score">
            <span class="score-num">--%</span> ${matchLabel}
          </span>
        </div>
        <div class="palette-result-body">${item.body}</div>
      </div>
    `).join('');

    scenario.cardNodes = Array.from(resultsEl.querySelectorAll('.palette-result-card')).map((el, idx) => ({
      el,
      meta: scenario.cards[idx],
      currentScore: scenario.cards[idx].startScore
    }));
  }

  function updateAndSortCards(scenario, progress) {
    if (!scenario.cardNodes || !resultsEl) return;

    scenario.cardNodes.forEach(item => {
      let score;
      if (progress <= 0.5) {
        const p = progress / 0.5;
        score = Math.round(item.meta.startScore + (item.meta.midScore - item.meta.startScore) * p);
      } else {
        const p = (progress - 0.5) / 0.5;
        score = Math.round(item.meta.midScore + (item.meta.endScore - item.meta.midScore) * p);
      }
      item.currentScore = Math.min(100, Math.max(35, score));

      const badge = item.el.querySelector('.palette-score-badge');
      if (badge) {
        badge.classList.toggle('high-score', item.currentScore >= 90);
        const scoreNum = badge.querySelector('.score-num');
        if (scoreNum) scoreNum.textContent = `${item.currentScore}%`;
      }
    });

    // Sort descending by currentScore
    const sorted = [...scenario.cardNodes].sort((a, b) => b.currentScore - a.currentScore);

    // Re-append existing DOM nodes in sorted order
    let orderChanged = false;
    sorted.forEach((item, index) => {
      if (resultsEl.children[index] !== item.el) {
        orderChanged = true;
      }
    });

    if (orderChanged) {
      sorted.forEach(item => resultsEl.appendChild(item.el));
    }

    // Ensure is-top-match highlight follows top result
    sorted.forEach((item, index) => {
      item.el.classList.toggle('is-top-match', index === 0);
    });
  }

  let currentScenarioIdx = 0;
  let isDeleting = false;
  let charIdx = 0;
  let isPaused = false;
  let timeoutId = null;

  function tick() {
    if (isPaused) {
      timeoutId = setTimeout(tick, 200);
      return;
    }

    const currentScenario = scenarios[currentScenarioIdx];
    const fullQuery = currentScenario.query;

    if (!isDeleting) {
      charIdx++;
      if (queryEl) queryEl.textContent = fullQuery.slice(0, charIdx);

      const progress = fullQuery.length > 0 ? charIdx / fullQuery.length : 0;
      updateAndSortCards(currentScenario, progress);

      if (charIdx === fullQuery.length) {
        // Full query typed! Show finalized stats
        if (statsEl) statsEl.textContent = currentScenario.stats;

        // Pause before deleting
        timeoutId = setTimeout(() => {
          isDeleting = true;
          tick();
        }, 4200);
        return;
      }

      // Varied typing cadence
      const delay = 40 + Math.random() * 35;
      timeoutId = setTimeout(tick, delay);
    } else {
      // Deleting phase
      charIdx -= 2;
      if (charIdx < 0) charIdx = 0;
      if (queryEl) queryEl.textContent = fullQuery.slice(0, charIdx);

      const progress = fullQuery.length > 0 ? charIdx / fullQuery.length : 0;
      updateAndSortCards(currentScenario, progress);

      if (charIdx === 0) {
        // Move to next scenario
        isDeleting = false;
        currentScenarioIdx = (currentScenarioIdx + 1) % scenarios.length;
        const nextScenario = scenarios[currentScenarioIdx];

        // Setup DOM for next scenario
        buildScenarioDom(nextScenario);
        if (statsEl) statsEl.textContent = nextScenario.stats;

        timeoutId = setTimeout(tick, 450);
        return;
      }

      timeoutId = setTimeout(tick, 30 + Math.random() * 10);
    }
  }

  palette.addEventListener('mouseenter', () => { isPaused = true; });
  palette.addEventListener('mouseleave', () => { isPaused = false; });

  // Initial pause on the first fully-rendered query before deleting
  timeoutId = setTimeout(() => {
    isDeleting = true;
    tick();
  }, 2800);
}

/* --- AI Assistant Interactive Live Preview Scenarios --- */
const ASSISTANT_LABELS = {
  en: {
    searching: 'Searching "{query}" in docs...',
    reading: 'Reading {doc}...',
    sources: 'Sources:',
    copy: 'Copy',
    copied: 'Copied!'
  },
  de: {
    searching: 'Suche "{query}" in der Dokumentation...',
    reading: 'Lese {doc}...',
    sources: 'Quellen:',
    copy: 'Kopieren',
    copied: 'Kopiert!'
  },
  zh: {
    searching: '正在文档中检索 "{query}"...',
    reading: '正在读取 {doc}...',
    sources: '参考文档:',
    copy: '复制',
    copied: '已复制!'
  },
  es: {
    searching: 'Buscando "{query}" en la documentación...',
    reading: 'Leyendo {doc}...',
    sources: 'Fuentes:',
    copy: 'Copiar',
    copied: '¡Copiado!'
  },
  ja: {
    searching: 'ドキュメント内で "{query}" を検索中...',
    reading: '{doc} を読み込み中...',
    sources: '参照ソース:',
    copy: 'コピー',
    copied: 'コピー完了!'
  },
  fr: {
    searching: 'Recherche de "{query}" dans la documentation...',
    reading: 'Lecture de {doc}...',
    sources: 'Sources :',
    copy: 'Copier',
    copied: 'Copié !'
  },
  ru: {
    searching: 'Поиск "{query}" в документации...',
    reading: 'Чтение {doc}...',
    sources: 'Источники:',
    copy: 'Копировать',
    copied: 'Скопировано!'
  }
};

const ASSISTANT_SCENARIOS = {
  en: [
    {
      query: 'How do I run docmd-assistant completely offline with a local model?',
      searchQuery: 'offline local model',
      readingDoc: '/guides/ai/ai-assistant.md',
      introText: 'Configure DocmdAssistantEngine to connect directly to your local Ollama instance. Both embeddings and responses compute locally with zero cloud API keys or telemetry.',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'Zero network telemetry and zero external token fees.',
      citations: [
        { name: '/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: 'Can the assistant cite specific Markdown headings and prevent hallucinations?',
      searchQuery: 'AST chunks citation rules',
      readingDoc: '/architecture/search-rag.md',
      introText: 'Yes. docmd compiles your documentation into typed AST chunks with exact heading anchors. The engine retrieves matching sections via hybrid BM25 and vector search, strictly enforcing citation bounds.',
      codeBlock: null,
      outroText: 'Unverified claims and hallucinated APIs are rejected before generating responses.',
      citations: [
        { name: '/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: 'How are team API keys protected in production deployments?',
      searchQuery: 'KMS envelope encryption',
      readingDoc: '/security/kms-envelope.md',
      introText: 'Provider credentials are encrypted at rest with AES-256-GCM hardware KMS envelopes. Plaintext keys are decrypted only in secure server memory during request execution and never exposed to the client browser.',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'Client sessions receive transient signed streaming tokens over SSE.',
      citations: [
        { name: '/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  de: [
    {
      query: 'Wie führe ich docmd-assistant vollständig offline mit einem lokalen Modell aus?',
      searchQuery: 'offline lokales Modell',
      readingDoc: '/de/guides/ai/ai-assistant.md',
      introText: 'Konfigurieren Sie die DocmdAssistantEngine für eine direkte Verbindung zu Ihrer lokalen Ollama-Instanz. Vektoreinbettungen und Inferenz werden lokal berechnet – ohne Cloud-API-Schlüssel oder Telemetrie.',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'Null Netzwerktelemetrie und keinerlei externe Token-Gebühren.',
      citations: [
        { name: '/de/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/de/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: 'Kann der Assistent bestimmte Markdown-Überschriften zitieren und Halluzinationen verhindern?',
      searchQuery: 'AST-Chunks Zitierregeln',
      readingDoc: '/de/architecture/search-rag.md',
      introText: 'Ja. docmd kompiliert Ihre Dokumentation in typisierte AST-Chunks mit exakten Überschriften-Ankern. Die Engine ruft passende Abschnitte per hybridem BM25 und Vektorsuche ab und erzwingt strikte Zitiereinschränkungen.',
      codeBlock: null,
      outroText: 'Unbelegte Behauptungen und erfundene APIs werden vor der Antwortgenerierung verworfen.',
      citations: [
        { name: '/de/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/de/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: 'Wie werden Team-API-Schlüssel im Produktiveinsatz geschützt?',
      searchQuery: 'KMS-Umschlagverschlüsselung',
      readingDoc: '/de/security/kms-envelope.md',
      introText: 'Provider-Anmeldedaten werden im Ruhezustand mit hardwarebasierten AES-256-GCM KMS-Umschlägen verschlüsselt. Klartextschlüssel verbleiben ausschließlich im gesicherten Serverspeicher und gelangen niemals in den Browser.',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'Clientsitzungen erhalten kurzlebige, signierte Streaming-Tokens über SSE.',
      citations: [
        { name: '/de/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/de/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  zh: [
    {
      query: '如何使用本地大模型完全离线运行 docmd-assistant？',
      searchQuery: '离线 本地模型',
      readingDoc: '/zh/guides/ai/ai-assistant.md',
      introText: '配置 DocmdAssistantEngine 直接连接到您的本地 Ollama 实例。向量嵌入与大模型推理均在本地离线计算，无需任何云端 API 密钥或遥测数据外发。',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: '零网络遥测上传，零外部模型调用费用。',
      citations: [
        { name: '/zh/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/zh/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: '助手能否精确引用 Markdown 标题并杜绝模型幻觉？',
      searchQuery: 'AST 文档切片 引用规则',
      readingDoc: '/zh/architecture/search-rag.md',
      introText: '可以。docmd 会将您的文档编译为带有精确标题锚点的类型化 AST 语法树切块。检索系统通过混合 BM25 与向量算法精准召回，严格约束大模型仅根据文档事实回答。',
      codeBlock: null,
      outroText: '未经文档证实的推断和臆造的 API 在生成前会被严格拦截过滤。'
      ,citations: [
        { name: '/zh/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/zh/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: '在生产环境中团队 API 密钥如何获得安全保护？',
      searchQuery: 'KMS 信封加密',
      readingDoc: '/zh/security/kms-envelope.md',
      introText: '大模型提供商密钥使用 AES-256-GCM 硬件 KMS 信封加密落盘存储。明文密钥仅在受保护的服务器内存执行期间解密，绝不会泄漏或暴露给客户端浏览器。',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: '客户端会话仅通过 SSE 获得受保护的短期签名流式传输令牌。',
      citations: [
        { name: '/zh/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/zh/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  es: [
    {
      query: '¿Cómo ejecuto docmd-assistant completamente fuera de línea con un modelo local?',
      searchQuery: 'modelo local fuera de línea',
      readingDoc: '/es/guides/ai/ai-assistant.md',
      introText: 'Configure DocmdAssistantEngine para conectarse directamente a su instancia local de Ollama. Las incrustaciones vectoriales y la inferencia se computan localmente sin claves API en la nube ni telemetría.',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'Cero telemetría de red y sin tarifas de tokens externas.',
      citations: [
        { name: '/es/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/es/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: '¿Puede el asistente citar encabezados Markdown específicos y evitar alucinaciones?',
      searchQuery: 'fragmentos AST reglas de citación',
      readingDoc: '/es/architecture/search-rag.md',
      introText: 'Sí. docmd compila su documentación en fragmentos AST tipados con anclajes exactos en los encabezados. El motor recupera secciones coincidentes mediante búsqueda híbrida BM25 y vectorial, aplicando estrictos límites de citación.',
      codeBlock: null,
      outroText: 'Las afirmaciones no verificadas y las API inventadas se descartan antes de generar respuestas.',
      citations: [
        { name: '/es/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/es/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: '¿Cómo se protegen las claves API del equipo en implementaciones de producción?',
      searchQuery: 'cifrado de sobre KMS',
      readingDoc: '/es/security/kms-envelope.md',
      introText: 'Las credenciales del proveedor se cifran en reposo con sobres KMS de hardware AES-256-GCM. Las claves en texto plano solo se descifran en la memoria segura del servidor y nunca se exponen al navegador.',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'Las sesiones del cliente reciben tokens de transmisión firmados y temporales mediante SSE.',
      citations: [
        { name: '/es/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/es/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  ja: [
    {
      query: 'ローカルモデルを使用して docmd-assistant を完全にオフラインで実行するにはどうすればよいですか？',
      searchQuery: 'オフライン ローカルモデル',
      readingDoc: '/ja/guides/ai/ai-assistant.md',
      introText: 'DocmdAssistantEngine を設定してローカルの Ollama インスタンスに直接接続します。ベクトル埋め込みと推論の両方がローカルで実行され、クラウド API キーや外部テレメトリは一切不要です。',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'ネットワークテレメトリ送信ゼロ、外部トークン課金ゼロ。',
      citations: [
        { name: '/ja/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/ja/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: 'アシスタントは特定の Markdown 見出しを引用し、ハルシネーションを防ぐことができますか？',
      searchQuery: 'ASTチャンク 引用ルール',
      readingDoc: '/ja/architecture/search-rag.md',
      introText: 'はい。docmd はドキュメントを正確な見出しアンカー付きの型付き AST チャンクにコンパイルします。エンジンはハイブリッド BM25 とベクトル検索で関連セクションを取得し、引用根拠を厳密に強制します。'
      ,codeBlock: null,
      outroText: '未検証の主張や架空の API 生成は、回答生成前に厳密に除外されます。',
      citations: [
        { name: '/ja/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/ja/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: '本番環境でのチーム API キーはどのように保護されますか？',
      searchQuery: 'KMS エンベロープ暗号化',
      readingDoc: '/ja/security/kms-envelope.md',
      introText: 'プロバイダークレデンシャルはハードウェア KMS による AES-256-GCM エンベロープ暗号化で保存されます。平文キーはリクエスト実行中に保護されたサーバーメモリ内でのみ復号され、ブラウザには一切公開されません。',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'クライアントセッションは SSE 経由で一時的な署名付きストリーミングトークンのみを受信します。',
      citations: [
        { name: '/ja/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/ja/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  fr: [
    {
      query: 'Comment exécuter docmd-assistant complètement hors ligne avec un modèle local ?',
      searchQuery: 'modèle local hors ligne',
      readingDoc: '/fr/guides/ai/ai-assistant.md',
      introText: 'Configurez DocmdAssistantEngine pour vous connecter directement à votre instance locale Ollama. Les plongements vectoriels et l\'inférence sont calculés localement, sans clés API cloud ni télémétrie.',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'Zéro télémétrie réseau et aucun coût de jetons externes.',
      citations: [
        { name: '/fr/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/fr/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: 'L\'assistant peut-il citer des titres Markdown spécifiques et éviter les hallucinations ?',
      searchQuery: 'blocs AST règles de citation',
      readingDoc: '/fr/architecture/search-rag.md',
      introText: 'Oui. docmd compile votre documentation en fragments AST typés avec des ancres de titres exactes. Le moteur récupère les sections correspondantes via une recherche hybride BM25 et vectorielle, en appliquant des limites de citation strictes.',
      codeBlock: null,
      outroText: 'Les affirmations non vérifiées et les API inventées sont rejetées avant la génération de la réponse.',
      citations: [
        { name: '/fr/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/fr/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: 'Comment les clés API d\'équipe sont-elles protégées en production ?',
      searchQuery: 'chiffrement d\'enveloppe KMS',
      readingDoc: '/fr/security/kms-envelope.md',
      introText: 'Les identifiants sont chiffrés au repos avec des enveloppes KMS matérielles AES-256-GCM. Les clés en clair ne sont déchiffrées que dans la mémoire sécurisée du serveur et ne sont jamais exposées au navigateur client.',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'Les sessions clientes reçoivent des jetons de streaming signés et éphémères via SSE.',
      citations: [
        { name: '/fr/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/fr/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ],
  ru: [
    {
      query: 'Как запустить docmd-assistant полностью автономно с локальной моделью?',
      searchQuery: 'автономная локальная модель',
      readingDoc: '/ru/guides/ai/ai-assistant.md',
      introText: 'Настройте DocmdAssistantEngine для прямого подключения к локальному экземпляру Ollama. Векторные эмбеддинги и инференс выполняются локально без облачных API-ключей и телеметрии.',
      codeBlock: {
        lang: 'TYPESCRIPT',
        code: `<span class="tok-kw">import</span> { DocmdAssistantEngine } <span class="tok-kw">from</span> <span class="tok-str">'docmd-assistant'</span>;\n\n<span class="tok-kw">const</span> engine = <span class="tok-kw">new</span> <span class="tok-cls">DocmdAssistantEngine</span>({\n  provider: <span class="tok-str">'ollama'</span>,\n  model: <span class="tok-str">'llama3.2'</span>,\n  baseUrl: <span class="tok-str">'http://localhost:11434'</span>\n});`
      },
      outroText: 'Ноль сетевой телеметрии и никаких внешних расходов на токены.',
      citations: [
        { name: '/ru/guides/ai/ai-assistant.md', url: 'https://docs.docmd.io/guides/ai/ai-assistant/' },
        { name: '/ru/plugins/usage/', url: 'https://docs.docmd.io/plugins/usage/' }
      ]
    },
    {
      query: 'Может ли ассистент цитировать заголовки Markdown и предотвращать галлюцинации?',
      searchQuery: 'AST фрагменты правила цитирования',
      readingDoc: '/ru/architecture/search-rag.md',
      introText: 'Да. docmd компилирует документацию в типизированные фрагменты AST с точными якорями заголовков. Движок извлекает релевантные разделы с помощью гибридного BM25 и векторного поиска, строго соблюдая границы цитирования.',
      codeBlock: null,
      outroText: 'Неподтверждённые утверждения и вымышленные API отсекаются до генерации ответа.',
      citations: [
        { name: '/ru/architecture/search-rag.md', url: 'https://docs.docmd.io/architecture/search-rag/' },
        { name: '/ru/guides/content/search.md', url: 'https://docs.docmd.io/guides/content/search/' }
      ]
    },
    {
      query: 'Как защищены командные API-ключи в продакшене?',
      searchQuery: 'конвертное шифрование KMS',
      readingDoc: '/ru/security/kms-envelope.md',
      introText: 'Учётные данные провайдеров шифруются в покое с использованием аппаратных KMS-конвертов AES-256-GCM. Незашифрованные ключи расшифровываются исключительно в защищённой памяти сервера и никогда не попадают в браузер.',
      codeBlock: {
        lang: 'JSON · docmd.config.json',
        code: `{\n  <span class="tok-prop">"assistant"</span>: {\n    <span class="tok-prop">"kms"</span>: { <span class="tok-prop">"provider"</span>: <span class="tok-str">"aws-kms"</span>, <span class="tok-prop">"keyId"</span>: <span class="tok-str">"alias/docmd-keys"</span> },\n    <span class="tok-prop">"relay"</span>: { <span class="tok-prop">"endpoint"</span>: <span class="tok-str">"/api/assistant/relay"</span> }\n  }\n}`
      },
      outroText: 'Клиентские сессии получают временные подписанные потоковые токены через SSE.',
      citations: [
        { name: '/ru/security/kms-envelope.md', url: 'https://docs.docmd.io/security/kms-envelope/' },
        { name: '/ru/configuration/security.md', url: 'https://docs.docmd.io/configuration/overview/' }
      ]
    }
  ]
};

function initAssistantSandbox() {
  const card = document.getElementById('assistant-chat-card');
  if (!card) return;

  const promptTextEl = document.getElementById('assistant-prompt-text');
  const shortcutBtn = document.querySelector('.assistant-prompt-submit') || document.querySelector('.assistant-prompt-shortcut');
  const retrievalBar = document.getElementById('assistant-retrieval-bar');
  const retrievalText = document.getElementById('assistant-retrieval-text');
  const bubbleContent = document.getElementById('assistant-bubble-content');
  const citationsBar = document.getElementById('assistant-citations-bar');

  if (!promptTextEl || !bubbleContent) return;

  const locale = getAppLocale();
  const scenarios = ASSISTANT_SCENARIOS[locale] || ASSISTANT_SCENARIOS.en;
  const labels = ASSISTANT_LABELS[locale] || ASSISTANT_LABELS.en;

  let currentIndex = 0;
  let isPaused = false;
  let activeTicket = 0;

  const previewBox = document.querySelector('.assistant-live-preview') || card;
  previewBox.addEventListener('mouseenter', () => { isPaused = true; });
  previewBox.addEventListener('mouseleave', () => { isPaused = false; });

  function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function waitWhilePaused(ticket) {
    while (isPaused) {
      if (ticket !== activeTicket) return false;
      await sleep(200);
    }
    return ticket === activeTicket;
  }

  async function typeString(targetEl, text, speedMs, ticket) {
    targetEl.textContent = '';
    const chars = Array.from(text);
    for (let i = 0; i < chars.length; i++) {
      if (ticket !== activeTicket) return false;
      if (isPaused) {
        const ok = await waitWhilePaused(ticket);
        if (!ok) return false;
      }
      targetEl.textContent += chars[i];
      await sleep(speedMs);
    }
    return true;
  }

  async function streamTextParagraph(parentEl, text, ticket) {
    const p = document.createElement('p');
    p.className = 'assistant-bubble-text';
    const textNode = document.createTextNode('');
    const cursor = document.createElement('span');
    cursor.className = 'assistant-stream-cursor';
    p.appendChild(textNode);
    p.appendChild(cursor);
    parentEl.appendChild(p);

    // Natural token streaming: character-by-character for CJK, word-by-word for western languages
    const isCJK = locale === 'zh' || locale === 'ja';
    const tokens = isCJK
      ? (text.match(/[\u4e00-\u9fa5\u3040-\u30ff\u3400-\u4dbf]|[a-zA-Z0-9_]+|[^\s\w]/g) || Array.from(text))
      : text.split(' ');
    const joiner = isCJK ? '' : ' ';

    for (let i = 0; i < tokens.length; i++) {
      if (ticket !== activeTicket) return false;
      if (isPaused) {
        const ok = await waitWhilePaused(ticket);
        if (!ok) return false;
      }
      textNode.textContent += (i > 0 && joiner ? joiner : '') + tokens[i];
      await sleep(isCJK ? 20 : 28);
    }
    cursor.remove();
    return true;
  }

  async function runCycle() {
    const ticket = ++activeTicket;
    const scenario = scenarios[currentIndex];

    // 1. Reset prompt and retrieval bar
    promptTextEl.textContent = '';
    if (retrievalBar) retrievalBar.classList.add('hidden');

    // 2. Type question
    const typed = await typeString(promptTextEl, scenario.query, 24, ticket);
    if (!typed) return;

    await sleep(350);
    if (ticket !== activeTicket) return;

    // 3. Simulate enter press
    if (shortcutBtn) shortcutBtn.classList.add('active');
    await sleep(180);
    if (shortcutBtn) shortcutBtn.classList.remove('active');
    if (ticket !== activeTicket) return;

    // 4. Localized Retrieval Steps
    if (retrievalBar && retrievalText) {
      retrievalText.textContent = labels.searching.replace('{query}', scenario.searchQuery);
      retrievalBar.classList.remove('hidden');
      await sleep(750);
      if (ticket !== activeTicket) return;

      retrievalText.textContent = labels.reading.replace('{doc}', scenario.readingDoc);
      await sleep(650);
      if (ticket !== activeTicket) return;

      retrievalBar.classList.add('hidden');
      await sleep(150);
    }

    // 5. Stream Response
    bubbleContent.innerHTML = '';
    if (citationsBar) citationsBar.classList.add('hidden');

    const streamed = await streamTextParagraph(bubbleContent, scenario.introText, ticket);
    if (!streamed) return;

    // 6. Optional Code Block
    if (scenario.codeBlock) {
      await sleep(200);
      if (ticket !== activeTicket) return;

      const codeBlockEl = document.createElement('div');
      codeBlockEl.className = 'assistant-code-block';
      codeBlockEl.innerHTML = `
        <div class="assistant-code-header">
          <span class="assistant-code-lang">${scenario.codeBlock.lang}</span>
          <button class="assistant-code-copy" type="button" onclick="copyCodeBlock(this, '${labels.copied}')" aria-label="Copy code">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
            <span>${labels.copy}</span>
          </button>
        </div>
        <pre class="assistant-code-pre"><code>${scenario.codeBlock.code}</code></pre>
      `;
      bubbleContent.appendChild(codeBlockEl);
    }

    // 7. Optional Outro Text
    if (scenario.outroText) {
      await sleep(150);
      if (ticket !== activeTicket) return;
      const outroP = document.createElement('p');
      outroP.className = 'assistant-bubble-text';
      outroP.textContent = scenario.outroText;
      bubbleContent.appendChild(outroP);
    }

    // 8. Localized Citations
    if (citationsBar && scenario.citations) {
      citationsBar.innerHTML = `<span class="assistant-citations-label">${labels.sources}</span> ` +
        scenario.citations.map(c => `<a href="${c.url}" target="_blank" rel="noopener" class="assistant-citation-tag"><svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> ${c.name}</a>`).join(' ');
      citationsBar.classList.remove('hidden');
    }

    // 9. Read time pause before next cycle
    await sleep(4600);
    if (ticket !== activeTicket) return;
    await waitWhilePaused(ticket);
    if (ticket !== activeTicket) return;

    // Advance to next scenario
    currentIndex = (currentIndex + 1) % scenarios.length;
    runCycle();
  }

  // Allow initial static slide (already rendered in active locale) to be read before animating to slide 2
  setTimeout(() => {
    currentIndex = 1;
    runCycle();
  }, 3800);
}

/* --- Developer Integration Code Tabs --- */
function initAssistantCodeTabs() {
  const featCards = document.querySelectorAll('.assistant-dev-section .api-feat-card');
  const panes = document.querySelectorAll('.dev-code-body .dev-code-pane');
  if (!panes.length) return;

  const fileMap = {
    'tab-plugin': 'docmd.config.json',
    'tab-node': 'assistant-engine.ts',
    'tab-tools': 'register-tools.ts',
    'tab-config': 'docmd.config.json',
    'tab-engine': 'register-tools.ts'
  };

  function activateTab(tabTarget) {
    let targetFile = '';
    featCards.forEach(c => {
      const isMatch = c.getAttribute('data-tab') === tabTarget;
      c.classList.toggle('active', isMatch);
      if (isMatch) {
        targetFile = c.getAttribute('data-file') || c.querySelector('h4')?.textContent.trim();
      }
    });
    panes.forEach(p => {
      const isMatch = p.id === tabTarget;
      p.classList.toggle('active', isMatch);
      if (isMatch && !targetFile) {
        targetFile = p.getAttribute('data-file');
      }
    });

    const finalTitle = targetFile || fileMap[tabTarget] || 'docmd.config.json';
    const titleEls = document.querySelectorAll('.assistant-dev-section .dev-code-title, #assistant-active-file');
    titleEls.forEach(el => {
      el.textContent = finalTitle;
    });
  }

  featCards.forEach(card => {
    card.addEventListener('click', () => {
      const tabTarget = card.getAttribute('data-tab');
      if (tabTarget) activateTab(tabTarget);
    });
  });

  window.switchAssistantTab = activateTab;
}

/* --- Developer Code Window Copy Handler --- */
function initCodeWindowCopy() {
  document.querySelectorAll('.dev-code-window .btn-copy-code').forEach(btn => {
    btn.addEventListener('click', async () => {
      const windowFrame = btn.closest('.dev-code-window');
      if (!windowFrame) return;

      const pre = windowFrame.querySelector('.dev-code-pane.active pre') || windowFrame.querySelector('pre');
      if (!pre) return;

      const codeText = pre.innerText || pre.textContent;

      try {
        await navigator.clipboard.writeText(codeText.trim());
        const originalHtml = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;

        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = originalHtml;
        }, 2000);
      } catch (err) {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = codeText.trim();
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        const originalHtml = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg> Copied!`;

        setTimeout(() => {
          btn.classList.remove('copied');
          btn.innerHTML = originalHtml;
        }, 2000);
      }
    });
  });
}

/* --- Extensions Registry filters & quick-add CLI preview (/plugins/) --- */
function initMarketplace() {
  const grid = document.getElementById('mp-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.mp-card[data-kind]'));
  const searchInput = document.getElementById('mp-search-input');
  const clearBtn = document.getElementById('mp-clear');
  const countEl = document.getElementById('mp-count');
  const emptyEl = document.getElementById('mp-empty');
  const kindBtns = Array.from(document.querySelectorAll('[data-kind-filter]'));
  const catBtns = Array.from(document.querySelectorAll('[data-cat-filter]'));
  const quickCmdBtn = document.getElementById('mp-quick-cmd');
  const quickCmdText = document.getElementById('mp-quick-cmd-text');
  const termHint = document.getElementById('mp-term-hint');
  const defaultHint = termHint ? termHint.textContent : '';

  const state = {
    query: '',
    kind: 'all',
    cat: 'all'
  };

  function applyFilters() {
    let visible = 0;
    const q = state.query.trim().toLowerCase();

    cards.forEach((card) => {
      const titleText = card.querySelector('.mp-card-title')?.textContent || '';
      const descText = card.querySelector('.mp-card-desc')?.textContent || '';
      const hooksText = card.querySelector('.mp-card-hooks')?.textContent || '';
      const name = ((card.dataset.name || '') + ' ' + titleText + ' ' + (card.dataset.slug || '')).toLowerCase();
      const desc = ((card.dataset.desc || '') + ' ' + descText + ' ' + hooksText).toLowerCase();
      const kind = card.dataset.kind || '';
      const cat = card.dataset.cat || '';
      const tags = (card.dataset.tags || '').split(',').filter(Boolean);

      const matchQuery = !q || name.includes(q) || desc.includes(q) || tags.some((t) => t.includes(q));
      const matchKind = state.kind === 'all' || kind === state.kind;
      const matchCat = state.cat === 'all' || cat === state.cat;

      const show = matchQuery && matchKind && matchCat;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });

    if (countEl) countEl.textContent = String(visible);
    if (emptyEl) emptyEl.style.display = visible === 0 ? '' : 'none';
    if (clearBtn) {
      const hasActive = Boolean(q) || state.kind !== 'all' || state.cat !== 'all';
      clearBtn.classList.toggle('is-visible', hasActive);
      clearBtn.setAttribute('aria-hidden', String(!hasActive));
      clearBtn.setAttribute('tabindex', hasActive ? '0' : '-1');
    }
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      applyFilters();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement !== searchInput) {
        const tag = (document.activeElement?.tagName || '').toLowerCase();
        if (tag !== 'input' && tag !== 'textarea' && !document.activeElement?.isContentEditable) {
          e.preventDefault();
          searchInput.focus();
        }
      } else if (e.key === 'Escape' && document.activeElement === searchInput) {
        if (searchInput.value) {
          searchInput.value = '';
          state.query = '';
          applyFilters();
        }
        searchInput.blur();
      }
    });
  }

  kindBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.kind = btn.dataset.kindFilter || 'all';
      kindBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
  });

  catBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cat = btn.dataset.catFilter || 'all';
      catBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
  });

  // Live hover/focus preview in the Quick-Add CLI card
  cards.forEach((card) => {
    const preview = () => {
      if (!quickCmdBtn || !quickCmdText) return;
      const title = card.querySelector('.mp-card-title')?.textContent?.trim() || card.dataset.name;
      const installCmd = card.dataset.install;
      if (installCmd) {
        const fullCmd = `npx @docmd/core ${installCmd.replace(/^docmd\s+/, '')}`;
        quickCmdBtn.dataset.cmd = fullCmd;
        quickCmdText.textContent = fullCmd;
        if (termHint) termHint.textContent = `${title} · CLI add-on`;
      } else if (termHint) {
        termHint.textContent = `${title} · Built into @docmd/core`;
      }
    };
    card.addEventListener('mouseenter', preview);
    card.addEventListener('focusin', preview);
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.query = '';
      state.kind = 'all';
      state.cat = 'all';
      if (searchInput) searchInput.value = '';
      kindBtns.forEach((b) => {
        const on = b.dataset.kindFilter === 'all';
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      catBtns.forEach((b) => {
        const on = b.dataset.catFilter === 'all';
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      if (termHint) termHint.textContent = defaultHint;
      applyFilters();
    });
  }

  applyFilters();
}

/* --- Plugin detail page: install code copy --- */
function initPluginInstall() {
  document.querySelectorAll('[data-copy-target]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.innerText.trim());
        const original = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg> Copied';
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = original; }, 1600);
      } catch (err) { /* clipboard unavailable */ }
    });
  });
}

#!/usr/bin/env node
/**
 * Reads data/plugins.json and generates:
 *   - docs/plugins.md                  (extensions registry listing, English)
 *   - docs/plugins/<slug>.md           (architectural spec page per extension, English)
 *
 * Populates translation keys for plugins and the registry into assets/i18n/*.json
 * for all 7 supported locales (en, de, es, fr, ja, ru, zh).
 *
 * Run as part of predev / prebuild so docmd picks up generated files.
 */

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const dataPath = path.join(root, 'data', 'plugins.json');
const docsDir = path.join(root, 'docs');
const pluginsDir = path.join(docsDir, 'plugins');
const i18nDir = path.join(root, 'assets', 'i18n');

if (!fs.existsSync(dataPath)) {
  console.error(`[generate-plugins] data/plugins.json not found at ${dataPath}`);
  process.exit(1);
}

const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
const plugins = Array.isArray(data.plugins) ? data.plugins : [];

if (!fs.existsSync(pluginsDir)) fs.mkdirSync(pluginsDir, { recursive: true });

// Clean up any legacy directory-mode locale plugin folders
['zh', 'ru', 'de', 'es', 'fr', 'ja'].forEach(loc => {
  const locDir = path.join(docsDir, loc);
  if (fs.existsSync(locDir)) {
    fs.rmSync(locDir, { recursive: true, force: true });
  }
});

const navBlock = require('../templates/nav.js');
const footerNote = require('../templates/footer-note.js');

const LOCALES = ['en', 'de', 'es', 'fr', 'ja', 'ru', 'zh'];

const CATEGORY_BY_SLUG = {
  search: 'ai-search',
  ai: 'ai-search',
  llms: 'ai-search',
  okf: 'ai-search',
  mdx: 'authoring',
  playground: 'authoring',
  iconify: 'authoring',
  math: 'authoring',
  openapi: 'specs',
  mermaid: 'specs',
  seo: 'delivery',
  sitemap: 'delivery',
  analytics: 'delivery',
  pwa: 'delivery',
  git: 'workflow',
  threads: 'workflow'
};

function resolveCategory(p) {
  if (CATEGORY_BY_SLUG[p.slug]) return CATEGORY_BY_SLUG[p.slug];
  const tags = (p.tags || []).join(' ').toLowerCase();
  if (/(ai|search|llm|rag|agent)/.test(tags)) return 'ai-search';
  if (/(openapi|swagger|diagram|mermaid)/.test(tags)) return 'specs';
  if (/(seo|sitemap|pwa|offline|analytics)/.test(tags)) return 'delivery';
  if (/(git|comment|thread|review)/.test(tags)) return 'workflow';
  return 'authoring';
}

const MARKETPLACE_I18N = {
  en: {
    'marketplace.title': 'Built-in capabilities.<br><span class="display-sub">One-command extensions.</span>',
    'marketplace.sub': 'Core features ship inside docmd with 0 KB unused overhead; optional CLI add-ons register in seconds.',
    'marketplace.terminal.title': 'Quick-add CLI',
    'marketplace.terminal.hint': 'Hover an add-on to preview',
    'marketplace.submitPlugin': 'Submit a plugin',
    'marketplace.search.placeholder': 'Filter extensions by name, hook, or capability…',
    'marketplace.filter.all': 'All',
    'marketplace.filter.type': 'Type',
    'marketplace.filter.builtin': 'Core',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Core',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': 'Core built-ins',
    'marketplace.filter.addonTab': 'CLI add-ons',
    'marketplace.cat.all': 'All capabilities',
    'marketplace.cat.aiSearch': 'Search & AI',
    'marketplace.cat.authoring': 'Authoring & UI',
    'marketplace.cat.specs': 'APIs & Diagrams',
    'marketplace.cat.delivery': 'SEO & Offline',
    'marketplace.cat.workflow': 'Git & Review',
    'marketplace.card.zeroConfig': 'Zero-config',
    'marketplace.filter.tags': 'Tags',
    'marketplace.filter.clear': 'Reset',
    'marketplace.filter.showing': 'Showing',
    'marketplace.filter.of': 'of',
    'marketplace.filter.empty': 'No extensions match your current filter.',
    'marketplace.core': 'Core',
    'marketplace.detail.allPlugins': 'All extensions',
    'marketplace.detail.overview': 'Overview',
    'marketplace.detail.installation': 'Setup & configuration',
    'marketplace.detail.pipeline': 'Compiler lifecycle hooks',
    'marketplace.detail.pipelineDesc': 'Build stages where this extension executes inside the docmd pipeline:',
    'marketplace.detail.permissions': 'Build sandbox permissions',
    'marketplace.detail.permissionsDesc': 'Static boundary guarantees during compilation:',
    'marketplace.detail.capabilities': 'Capabilities',
    'marketplace.detail.capabilitiesDesc': 'docmd hooks this plugin registers:',
    'marketplace.detail.tags': 'Tags',
    'marketplace.detail.otherPlugins': 'Related extensions',
    'marketplace.detail.package': 'Specification',
    'marketplace.detail.name': 'Package',
    'marketplace.detail.version': 'Version',
    'marketplace.detail.kind': 'Delivery',
    'marketplace.detail.licence': 'Licence',
    'marketplace.detail.source': 'Source',
    'marketplace.detail.docsLink': 'Read plugin documentation',
    'marketplace.detail.copy': 'Copy',
    'marketplace.perm.readsProject': 'Reads project files',
    'marketplace.perm.writesSite': 'Writes to site/',
    'marketplace.perm.network': 'Network requests',
    'marketplace.perm.subprocess': 'Runs subprocess',
    'marketplace.perm.yes': 'Active',
    'marketplace.perm.no': 'Isolated',
    'plugins.explore.cta': 'Explore Extensions',
    'plugins.mobile.cta': 'Explore Extensions'
  },
  de: {
    'marketplace.eyebrow': 'Offizielles Erweiterungs-Verzeichnis',
    'marketplace.title': 'Im Compiler integriert.<br><span class="display-sub">Mit einem Befehl erweiterbar.</span>',
    'marketplace.sub': 'Kernfunktionen kompilieren direkt in docmd mit 0 KB Overhead bei Nichtgebrauch. Optionale CLI-Add-ons werden in Sekunden installiert und registriert.',
    'marketplace.terminal.title': 'Schnellinstallation',
    'marketplace.terminal.hint': 'Add-on für Vorschau überfahren',
    'marketplace.submitPlugin': 'Plugin einreichen ↗',
    'marketplace.search.placeholder': 'Nach Name, Hook oder Funktion filtern…',
    'marketplace.filter.all': 'Alle',
    'marketplace.filter.type': 'Typ',
    'marketplace.filter.builtin': 'Kern',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Kern',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': 'Integriert',
    'marketplace.filter.addonTab': 'CLI-Add-ons',
    'marketplace.cat.all': 'Alle Bereiche',
    'marketplace.cat.aiSearch': 'Suche & KI',
    'marketplace.cat.authoring': 'Markdown & UI',
    'marketplace.cat.specs': 'APIs & Diagramme',
    'marketplace.cat.delivery': 'SEO & Offline',
    'marketplace.cat.workflow': 'Git & Review',
    'marketplace.card.zeroConfig': 'Zero-Config',
    'marketplace.filter.tags': 'Tags',
    'marketplace.filter.clear': 'Zurücksetzen',
    'marketplace.filter.showing': 'Zeige',
    'marketplace.filter.of': 'von',
    'marketplace.filter.empty': 'Keine Erweiterungen entsprechen dem aktuellen Filter.',
    'marketplace.core': 'Kern',
    'marketplace.detail.allPlugins': 'Alle Erweiterungen',
    'marketplace.detail.overview': 'Übersicht',
    'marketplace.detail.installation': 'Installation & Konfiguration',
    'marketplace.detail.pipeline': 'Compiler-Lifecycle-Hooks',
    'marketplace.detail.pipelineDesc': 'Build-Phasen, in denen diese Erweiterung ausgeführt wird:',
    'marketplace.detail.permissions': 'Build-Sandbox-Berechtigungen',
    'marketplace.detail.permissionsDesc': 'Statische Sicherheitsgrenzen während der Kompilierung:',
    'marketplace.detail.tags': 'Tags',
    'marketplace.detail.otherPlugins': 'Verwandte Erweiterungen',
    'marketplace.detail.package': 'Spezifikation',
    'marketplace.detail.name': 'Paket',
    'marketplace.detail.version': 'Version',
    'marketplace.detail.kind': 'Bereitstellung',
    'marketplace.detail.licence': 'Lizenz',
    'marketplace.detail.source': 'Quellcode',
    'marketplace.detail.docsLink': 'Plugin-Dokumentation lesen →',
    'marketplace.detail.copy': 'Kopieren',
    'marketplace.perm.readsProject': 'Liest Projektdateien',
    'marketplace.perm.writesSite': 'Schreibt in site/',
    'marketplace.perm.network': 'Netzwerkanfragen',
    'marketplace.perm.subprocess': 'Startet Subprozesse',
    'marketplace.perm.yes': 'Aktiv',
    'marketplace.perm.no': 'Isoliert',
    'plugins.explore.cta': 'Erweiterungen entdecken',
    'plugins.mobile.cta': 'Erweiterungen entdecken'
  },
  es: {
    'marketplace.eyebrow': 'Registro Oficial de Extensiones',
    'marketplace.title': 'Integrado en el compilador.<br><span class="display-sub">Ampliable con un solo comando.</span>',
    'marketplace.sub': 'Las capacidades base compilan dentro de docmd con 0 KB si no se usan. Los complementos CLI opcionales se instalan y registran en segundos.',
    'marketplace.terminal.title': 'Instalación rápida CLI',
    'marketplace.terminal.hint': 'Pasa el cursor sobre un add-on',
    'marketplace.submitPlugin': 'Enviar un plugin ↗',
    'marketplace.search.placeholder': 'Filtrar por nombre, hook o capacidad…',
    'marketplace.filter.all': 'Todos',
    'marketplace.filter.type': 'Tipo',
    'marketplace.filter.builtin': 'Core',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Core',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': 'Integrados',
    'marketplace.filter.addonTab': 'Add-ons CLI',
    'marketplace.cat.all': 'Todas las áreas',
    'marketplace.cat.aiSearch': 'Búsqueda e IA',
    'marketplace.cat.authoring': 'Autoría y UI',
    'marketplace.cat.specs': 'APIs y Diagramas',
    'marketplace.cat.delivery': 'SEO y Offline',
    'marketplace.cat.workflow': 'Git y Revisión',
    'marketplace.card.zeroConfig': 'Zero-config',
    'marketplace.filter.tags': 'Etiquetas',
    'marketplace.filter.clear': 'Restablecer',
    'marketplace.filter.showing': 'Mostrando',
    'marketplace.filter.of': 'de',
    'marketplace.filter.empty': 'Ninguna extensión coincide con el filtro actual.',
    'marketplace.core': 'Core',
    'marketplace.detail.allPlugins': 'Todas las extensiones',
    'marketplace.detail.overview': 'Descripción general',
    'marketplace.detail.installation': 'Instalación y configuración',
    'marketplace.detail.pipeline': 'Hooks del ciclo de compilación',
    'marketplace.detail.pipelineDesc': 'Etapas de compilación donde interviene esta extensión:',
    'marketplace.detail.permissions': 'Permisos de compilación',
    'marketplace.detail.permissionsDesc': 'Garantías de aislamiento durante el build:',
    'marketplace.detail.tags': 'Etiquetas',
    'marketplace.detail.otherPlugins': 'Extensiones relacionadas',
    'marketplace.detail.package': 'Especificación',
    'marketplace.detail.name': 'Paquete',
    'marketplace.detail.version': 'Versión',
    'marketplace.detail.kind': 'Entrega',
    'marketplace.detail.licence': 'Licencia',
    'marketplace.detail.source': 'Código',
    'marketplace.detail.docsLink': 'Leer documentación del plugin →',
    'marketplace.detail.copy': 'Copiar',
    'marketplace.perm.readsProject': 'Lee archivos del proyecto',
    'marketplace.perm.writesSite': 'Escribe en site/',
    'marketplace.perm.network': 'Peticiones de red',
    'marketplace.perm.subprocess': 'Ejecuta subprocesos',
    'marketplace.perm.yes': 'Activo',
    'marketplace.perm.no': 'Aislado',
    'plugins.explore.cta': 'Explorar extensiones',
    'plugins.mobile.cta': 'Explorar extensiones'
  },
  fr: {
    'marketplace.eyebrow': 'Registre Officiel des Extensions',
    'marketplace.title': 'Intégré au compilateur.<br><span class="display-sub">Extensible en une commande.</span>',
    'marketplace.sub': 'Les fonctions natives compilent dans docmd et pèsent 0 Ko lorsqu\'inutilisées. Les modules CLI s\'ajoutent dans docmd.config.json en quelques secondes.',
    'marketplace.terminal.title': 'Ajout rapide CLI',
    'marketplace.terminal.hint': 'Survolez un module pour prévisualiser',
    'marketplace.submitPlugin': 'Soumettre un plugin ↗',
    'marketplace.search.placeholder': 'Filtrer par nom, hook ou capacité…',
    'marketplace.filter.all': 'Tous',
    'marketplace.filter.type': 'Type',
    'marketplace.filter.builtin': 'Core',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Core',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': 'Intégrés',
    'marketplace.filter.addonTab': 'Modules CLI',
    'marketplace.cat.all': 'Toutes capacités',
    'marketplace.cat.aiSearch': 'Recherche & IA',
    'marketplace.cat.authoring': 'Rédaction & UI',
    'marketplace.cat.specs': 'APIs & Diagrammes',
    'marketplace.cat.delivery': 'SEO & Hors-ligne',
    'marketplace.cat.workflow': 'Git & Revue',
    'marketplace.card.zeroConfig': 'Zéro-config',
    'marketplace.filter.tags': 'Tags',
    'marketplace.filter.clear': 'Réinitialiser',
    'marketplace.filter.showing': 'Affichage',
    'marketplace.filter.of': 'sur',
    'marketplace.filter.empty': 'Aucune extension ne correspond au filtre actuel.',
    'marketplace.core': 'Core',
    'marketplace.detail.allPlugins': 'Toutes les extensions',
    'marketplace.detail.overview': 'Aperçu',
    'marketplace.detail.installation': 'Installation et configuration',
    'marketplace.detail.pipeline': 'Hooks du cycle de compilation',
    'marketplace.detail.pipelineDesc': 'Étapes du build où cette extension intervient :',
    'marketplace.detail.permissions': 'Permissions du bac à sable',
    'marketplace.detail.permissionsDesc': 'Garanties d\'isolation pendant la compilation :',
    'marketplace.detail.tags': 'Tags',
    'marketplace.detail.otherPlugins': 'Extensions associées',
    'marketplace.detail.package': 'Spécification',
    'marketplace.detail.name': 'Paquet',
    'marketplace.detail.version': 'Version',
    'marketplace.detail.kind': 'Distribution',
    'marketplace.detail.licence': 'Licence',
    'marketplace.detail.source': 'Source',
    'marketplace.detail.docsLink': 'Lire la documentation du plugin →',
    'marketplace.detail.copy': 'Copier',
    'marketplace.perm.readsProject': 'Lit les fichiers du projet',
    'marketplace.perm.writesSite': 'Écrit dans site/',
    'marketplace.perm.network': 'Requêtes réseau',
    'marketplace.perm.subprocess': 'Exécute un sous-processus',
    'marketplace.perm.yes': 'Actif',
    'marketplace.perm.no': 'Isolé',
    'plugins.explore.cta': 'Explorer les extensions',
    'plugins.mobile.cta': 'Explorer les extensions'
  },
  ja: {
    'marketplace.eyebrow': '公式エクステンション・レジストリ',
    'marketplace.title': 'コンパイラに標準統合。<br><span class="display-sub">1コマンドで自在に拡張。</span>',
    'marketplace.sub': 'コア機能は docmd に内蔵され、未使用時は 0 KB に最適化されます。追加アドオンも CLI 1つでインストールと設定が完了します。',
    'marketplace.terminal.title': 'クイック追加 CLI',
    'marketplace.terminal.hint': 'アドオンにホバーしてコマンド確認',
    'marketplace.submitPlugin': 'プラグインを登録 ↗',
    'marketplace.search.placeholder': '名前、フック、機能でフィルタ…',
    'marketplace.filter.all': 'すべて',
    'marketplace.filter.type': '種別',
    'marketplace.filter.builtin': 'Core',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Core',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': '標準ビルトイン',
    'marketplace.filter.addonTab': 'CLI アドオン',
    'marketplace.cat.all': 'すべての機能',
    'marketplace.cat.aiSearch': '検索 & AI',
    'marketplace.cat.authoring': '執筆 & UI',
    'marketplace.cat.specs': 'API & 図解',
    'marketplace.cat.delivery': 'SEO & オフライン',
    'marketplace.cat.workflow': 'Git & レビュー',
    'marketplace.card.zeroConfig': '設定不要',
    'marketplace.filter.tags': 'タグ',
    'marketplace.filter.clear': 'リセット',
    'marketplace.filter.showing': '表示',
    'marketplace.filter.of': '/',
    'marketplace.filter.empty': '条件に一致する拡張機能が見つかりません。',
    'marketplace.core': 'Core',
    'marketplace.detail.allPlugins': 'すべての拡張機能',
    'marketplace.detail.overview': '概要',
    'marketplace.detail.installation': 'セットアップと設定',
    'marketplace.detail.pipeline': 'コンパイラ・ライフサイクルフック',
    'marketplace.detail.pipelineDesc': 'ビルドパイプライン内で実行されるステージ:',
    'marketplace.detail.permissions': 'ビルド・サンドボックス権限',
    'marketplace.detail.permissionsDesc': 'コンパイル時の動作境界:',
    'marketplace.detail.tags': 'タグ',
    'marketplace.detail.otherPlugins': '関連する拡張機能',
    'marketplace.detail.package': '仕様',
    'marketplace.detail.name': 'パッケージ',
    'marketplace.detail.version': 'バージョン',
    'marketplace.detail.kind': '提供形態',
    'marketplace.detail.licence': 'ライセンス',
    'marketplace.detail.source': 'ソース',
    'marketplace.detail.docsLink': 'プラグインのドキュメントを読む →',
    'marketplace.detail.copy': 'コピー',
    'marketplace.perm.readsProject': 'プロジェクト読み取り',
    'marketplace.perm.writesSite': 'site/ への書き込み',
    'marketplace.perm.network': 'ネットワーク通信',
    'marketplace.perm.subprocess': 'サブプロセス実行',
    'marketplace.perm.yes': '使用',
    'marketplace.perm.no': '分離',
    'plugins.explore.cta': '拡張機能を見る',
    'plugins.mobile.cta': '拡張機能を見る'
  },
  ru: {
    'marketplace.eyebrow': 'Официальный реестр расширений',
    'marketplace.title': 'Встроено в компилятор.<br><span class="display-sub">Расширяется одной командой.</span>',
    'marketplace.sub': 'Базовые модули встроены в ядро docmd и не добавляют ни байта, если не используются. Дополнительные CLI-аддоны подключаются за секунды.',
    'marketplace.terminal.title': 'Быстрая установка CLI',
    'marketplace.terminal.hint': 'Наведите на аддон для предпросмотра',
    'marketplace.submitPlugin': 'Предложить плагин ↗',
    'marketplace.search.placeholder': 'Фильтр по имени, хуку или функции…',
    'marketplace.filter.all': 'Все',
    'marketplace.filter.type': 'Тип',
    'marketplace.filter.builtin': 'Core',
    'marketplace.filter.installable': 'Add-on',
    'marketplace.filter.core': 'Core',
    'marketplace.filter.optional': 'Add-on',
    'marketplace.filter.coreTab': 'Встроенные',
    'marketplace.filter.addonTab': 'CLI-аддоны',
    'marketplace.cat.all': 'Все возможности',
    'marketplace.cat.aiSearch': 'Поиск и ИИ',
    'marketplace.cat.authoring': 'Разметка и UI',
    'marketplace.cat.specs': 'API и Диаграммы',
    'marketplace.cat.delivery': 'SEO и Офлайн',
    'marketplace.cat.workflow': 'Git и Ревью',
    'marketplace.card.zeroConfig': 'Zero-config',
    'marketplace.filter.tags': 'Теги',
    'marketplace.filter.clear': 'Сбросить',
    'marketplace.filter.showing': 'Показано',
    'marketplace.filter.of': 'из',
    'marketplace.filter.empty': 'Нет расширений, подходящих под выбранный фильтр.',
    'marketplace.core': 'Core',
    'marketplace.detail.allPlugins': 'Все расширения',
    'marketplace.detail.overview': 'Обзор',
    'marketplace.detail.installation': 'Установка и настройка',
    'marketplace.detail.pipeline': 'Хуки цикла компиляции',
    'marketplace.detail.pipelineDesc': 'Этапы сборки, на которых выполняется расширение:',
    'marketplace.detail.permissions': 'Разрешения песочницы сборки',
    'marketplace.detail.permissionsDesc': 'Гарантии изоляции во время компиляции:',
    'marketplace.detail.tags': 'Теги',
    'marketplace.detail.otherPlugins': 'Похожие расширения',
    'marketplace.detail.package': 'Спецификация',
    'marketplace.detail.name': 'Пакет',
    'marketplace.detail.version': 'Версия',
    'marketplace.detail.kind': 'Поставка',
    'marketplace.detail.licence': 'Лицензия',
    'marketplace.detail.source': 'Код',
    'marketplace.detail.docsLink': 'Документация плагина →',
    'marketplace.detail.copy': 'Копировать',
    'marketplace.perm.readsProject': 'Чтение файлов проекта',
    'marketplace.perm.writesSite': 'Запись в site/',
    'marketplace.perm.network': 'Сетевые запросы',
    'marketplace.perm.subprocess': 'Запуск подпроцессов',
    'marketplace.perm.yes': 'Активно',
    'marketplace.perm.no': 'Изолировано',
    'plugins.explore.cta': 'Открыть расширения',
    'plugins.mobile.cta': 'Открыть расширения'
  },
  zh: {
    'marketplace.eyebrow': '官方扩展注册表',
    'marketplace.title': '原生内建于编译器。<br><span class="display-sub">一行命令按需扩展。</span>',
    'marketplace.sub': '核心能力随 docmd 编译器直接分发，未使用时自动摇树优化至 0 KB。可选 CLI 扩展只需一行命令即可安装并写入 docmd.config.json。',
    'marketplace.terminal.title': 'CLI 快速安装',
    'marketplace.terminal.hint': '悬停任意扩展预览命令',
    'marketplace.submitPlugin': '提交扩展插件 ↗',
    'marketplace.search.placeholder': '按名称、编译钩子或功能筛选…',
    'marketplace.filter.all': '全部',
    'marketplace.filter.type': '类型',
    'marketplace.filter.builtin': '核心',
    'marketplace.filter.installable': '扩展',
    'marketplace.filter.core': '核心',
    'marketplace.filter.optional': '扩展',
    'marketplace.filter.coreTab': '内置核心能力',
    'marketplace.filter.addonTab': 'CLI 可选扩展',
    'marketplace.cat.all': '全部能力',
    'marketplace.cat.aiSearch': '搜索与 AI',
    'marketplace.cat.authoring': '内容创作与 UI',
    'marketplace.cat.specs': 'API 与图表',
    'marketplace.cat.delivery': 'SEO 与离线分发',
    'marketplace.cat.workflow': 'Git 与协作审阅',
    'marketplace.card.zeroConfig': '零配置即用',
    'marketplace.filter.tags': '标签',
    'marketplace.filter.clear': '重置',
    'marketplace.filter.showing': '显示',
    'marketplace.filter.of': '/',
    'marketplace.filter.empty': '没有匹配当前筛选条件的扩展。',
    'marketplace.core': '核心',
    'marketplace.detail.allPlugins': '返回全部扩展',
    'marketplace.detail.overview': '功能概览',
    'marketplace.detail.installation': '安装与配置',
    'marketplace.detail.pipeline': '编译器生命周期钩子',
    'marketplace.detail.pipelineDesc': '该扩展在 docmd 构建流水线中介入的阶段：',
    'marketplace.detail.permissions': '构建沙盒权限边界',
    'marketplace.detail.permissionsDesc': '编译期间的静态行为与隔离保证：',
    'marketplace.detail.tags': '标签',
    'marketplace.detail.otherPlugins': '相关扩展',
    'marketplace.detail.package': '技术规格',
    'marketplace.detail.name': '包名',
    'marketplace.detail.version': '版本',
    'marketplace.detail.kind': '分发模式',
    'marketplace.detail.licence': '开源许可',
    'marketplace.detail.source': '源码',
    'marketplace.detail.docsLink': '阅读完整插件文档 →',
    'marketplace.detail.copy': '复制',
    'marketplace.perm.readsProject': '读取项目文件',
    'marketplace.perm.writesSite': '写入 site/ 目录',
    'marketplace.perm.network': '外部网络请求',
    'marketplace.perm.subprocess': '调用子进程',
    'marketplace.perm.yes': '启用',
    'marketplace.perm.no': '隔离',
    'plugins.explore.cta': '浏览扩展注册表',
    'plugins.mobile.cta': '浏览扩展注册表'
  }
};

function getField(val, loc = 'en') {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[loc] || val.en || Object.values(val)[0] || '';
}

// ── 1. Synchronize translations into assets/i18n/*.json ────────────────────────
for (const loc of LOCALES) {
  const filePath = path.join(i18nDir, `${loc}.json`);
  let dict = {};
  if (fs.existsSync(filePath)) {
    try {
      dict = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch (_) {
      dict = {};
    }
  }

  const globals = MARKETPLACE_I18N[loc] || MARKETPLACE_I18N.en;
  for (const [k, v] of Object.entries(globals)) {
    dict[k] = v;
  }

  for (const p of plugins) {
    dict[`marketplace.plugin.${p.slug}.name`] = getField(p.name, loc);
    dict[`marketplace.plugin.${p.slug}.tagline`] = getField(p.tagline, loc);
    dict[`marketplace.plugin.${p.slug}.desc`] = getField(p.description, loc);
  }

  fs.writeFileSync(filePath, JSON.stringify(dict, null, 2) + '\n', 'utf8');
}
console.log(`[generate-plugins] Synchronized registry translation keys into assets/i18n/ (${LOCALES.join(', ')}).`);

// ── 2. Render templates ────────────────────────────────────────────────────────

const permLabels = {
  readsProject: 'Reads project files',
  writesSite: 'Writes to site/',
  network: 'Network requests',
  subprocess: 'Runs subprocess'
};

const PIPELINE_STAGES = [
  { id: 'init', label: 'init', match: ['init', 'build', 'translations'] },
  { id: 'markdown', label: 'markdown', match: ['markdown'] },
  { id: 'dom', label: 'head / body', match: ['head', 'body', 'actions'] },
  { id: 'assets', label: 'assets', match: ['assets'] },
  { id: 'post', label: 'post-build', match: ['post-build', 'doctor'] }
];

function renderPluginCard(p, headingTag = 'h2') {
  const nameEn = getField(p.name, 'en');
  const taglineEn = getField(p.tagline, 'en');
  const isBuiltIn = p.kind === 'builtin' || p.kind === 'core';
  const cat = resolveCategory(p);
  const hooks = (p.capabilities || []).slice(0, 3)
    .map(c => `<span class="mp-hook-chip" translate="no">${c}</span>`)
    .join('');

  const footAction = isBuiltIn
    ? `<span class="mp-foot-built" data-i18n="marketplace.card.zeroConfig">Zero-config</span>`
    : `<button type="button" class="mp-inline-cmd" onclick="copyCmd(this)" data-cmd="${p.install || `docmd add ${p.slug}`}" aria-label="Copy ${p.install || `docmd add ${p.slug}`}"><span translate="no">$ ${p.install || `docmd add ${p.slug}`}</span></button>`;

  return `      <article class="mp-card${isBuiltIn ? '' : ' mp-card--addon'}" data-slug="${p.slug}" data-name="${nameEn}" data-desc="${taglineEn.replace(/"/g, '&quot;')}" data-kind="${isBuiltIn ? 'builtin' : 'installable'}" data-cat="${cat}" data-tags="${(p.tags || []).join(',')}" data-install="${p.install || ''}">
        <div class="mp-card-top">
          <div class="mp-card-icon" aria-hidden="true">${p.icon}</div>
          <span class="mp-badge ${isBuiltIn ? 'mp-badge--core' : 'mp-badge--addon'}" data-i18n="${isBuiltIn ? 'marketplace.filter.builtin' : 'marketplace.filter.installable'}">${isBuiltIn ? 'Core' : 'Add-on'}</span>
        </div>
        <div class="mp-card-body">
          <${headingTag} class="mp-card-title"><a class="mp-card-link" href="/plugins/${p.slug}/" data-i18n="marketplace.plugin.${p.slug}.name">${nameEn}</a></${headingTag}>
          <p class="mp-card-desc" data-i18n="marketplace.plugin.${p.slug}.tagline">${taglineEn}</p>
        </div>
        <div class="mp-card-hooks" aria-label="Registered lifecycle hooks">${hooks}</div>
        <div class="mp-card-foot">
          <code class="mp-pkg-name" translate="no">${p.npmPackage}</code>
          ${footAction}
        </div>
      </article>`;
}

function renderDetail(plugin) {
  const isBuiltIn = plugin.kind === 'builtin' || plugin.kind === 'core';
  const nameEn = getField(plugin.name, 'en');
  const taglineEn = getField(plugin.tagline, 'en');
  const descEn = getField(plugin.description, 'en');
  const pluginCat = resolveCategory(plugin);
  const caps = new Set(plugin.capabilities || []);

  const codeContent = isBuiltIn
    ? `<span class="tok-cmt"># Ships inside @docmd/core — active automatically when needed.</span>\n<span class="tok-cmt"># Optional customisation in docmd.config.json:</span>\n{\n  <span class="tok-cmd">"plugins"</span>: {\n    <span class="tok-cmd">"${plugin.slug}"</span>: {}\n  }\n}`
    : `<span class="tok-cmd">${plugin.install || `docmd add ${plugin.slug}`}</span>`;

  const codeLabel = isBuiltIn ? 'docmd.config.json' : 'Terminal';

  const setupWindow = `<div class="mp-code-window">
            <div class="mp-code-bar">
              <span class="mp-code-file" translate="no">${codeLabel}</span>
              <button class="mp-code-copy" data-copy-target="install-${plugin.slug}" type="button">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span data-i18n="marketplace.detail.copy">Copy</span>
              </button>
            </div>
            <pre class="mp-code" id="install-${plugin.slug}" translate="no"><code>${codeContent}</code></pre>
          </div>`;

  const pipelineHtml = PIPELINE_STAGES.map((stage, idx) => {
    const active = stage.match.some(m => caps.has(m));
    return `            <div class="mp-pipe-step${active ? ' is-active' : ''}">
              <span class="mp-pipe-idx">${idx + 1}</span>
              <code translate="no">${stage.label}</code>
            </div>`;
  }).join('\n');

  const hookPills = (plugin.capabilities || [])
    .map(c => `<code class="mp-cap-pill" translate="no">${c}</code>`)
    .join(' ');

  const sandboxTiles = Object.entries(permLabels).map(([k, label]) => {
    const used = Boolean((plugin.permissions || {})[k]);
    return `            <div class="mp-sandbox-tile${used ? ' is-used' : ''}">
              <span class="mp-sandbox-label" data-i18n="marketplace.perm.${k}">${label}</span>
              <span class="mp-sandbox-state ${used ? 'mp-perm-yes' : 'mp-perm-no'}" data-i18n="marketplace.perm.${used ? 'yes' : 'no'}">${used ? 'Active' : 'Isolated'}</span>
            </div>`;
  }).join('\n');

  const tagChips = (plugin.tags || [])
    .map(tag => `<span class="mp-tag" translate="no">${tag}</span>`)
    .join('');

  const sameCat = plugins.filter(p => p.slug !== plugin.slug && resolveCategory(p) === pluginCat);
  const others = plugins.filter(p => p.slug !== plugin.slug && resolveCategory(p) !== pluginCat);
  const related = [...sameCat, ...others]
    .slice(0, 3)
    .map(p => renderPluginCard(p, 'h3'))
    .join('\n');

  const escAttr = (s) => String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const pageTitle = `${nameEn} Plugin for Markdown Docs — docmd`;
  const pageUrl = `https://docmd.io/plugins/${plugin.slug}/`;
  const seoDesc = `${taglineEn} ${isBuiltIn ? 'Ships built-in with @docmd/core (0 KB unused overhead).' : `Install in one command with ${plugin.install || `docmd add ${plugin.slug}`}.`}`.trim();
  const detailJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${nameEn} (${plugin.npmPackage})`,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Cross-platform',
    softwareVersion: plugin.version || '0.10.3',
    url: pageUrl,
    description: descEn || taglineEn,
    codeRepository: plugin.repo,
    license: 'https://opensource.org/licenses/MIT',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    isPartOf: {
      '@type': 'SoftwareApplication',
      name: 'docmd',
      url: 'https://docmd.io'
    }
  });

  return `---
title: "${escAttr(pageTitle)}"
description: "${escAttr(seoDesc)}"
titleAppend: false
noStyle: true
keywords:
  - "docmd"
  - "docmd plugin"
  - "markdown documentation"
  - "${nameEn.toLowerCase()}"
  - "${plugin.npmPackage}"
  - ${(plugin.tags || []).map(tag => `"${tag}"`).join('\n  - ')}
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
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${escAttr(pageTitle)}">
  <meta property="og:description" content="${escAttr(seoDesc)}">
  <meta property="og:image" content="https://docmd.io/assets/images/preview.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escAttr(pageTitle)}">
  <meta name="twitter:description" content="${escAttr(seoDesc)}">
  <meta name="twitter:image" content="https://docmd.io/assets/images/preview.webp">
  <script type="application/ld+json">${detailJsonLd}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
---

${navBlock.replace('<a href="/plugins/" class="nav-link"', '<a href="/plugins/" class="nav-link active active-plugins"')}

<main>
<section class="mp-detail">
  <div class="container">
    <a href="/plugins/" class="mp-detail-back">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
      <span data-i18n="marketplace.detail.allPlugins">All extensions</span>
    </a>

    <div class="mp-detail-header">
      <div class="mp-detail-hero">
        <div class="mp-detail-hero-icon" aria-hidden="true">${plugin.icon}</div>
        <div>
          <div class="mp-detail-title-line">
            <h1 data-i18n="marketplace.plugin.${plugin.slug}.name">${nameEn}</h1>
            <span class="mp-badge ${isBuiltIn ? 'mp-badge--core' : 'mp-badge--addon'}" data-i18n="${isBuiltIn ? 'marketplace.filter.builtin' : 'marketplace.filter.installable'}">${isBuiltIn ? 'Core' : 'Add-on'}</span>
            <span class="mp-ver-pill" translate="no">v${plugin.version || '0.10.3'}</span>
          </div>
          <p class="mp-detail-tagline" data-i18n="marketplace.plugin.${plugin.slug}.tagline">${taglineEn}</p>
        </div>
      </div>

      <div class="mp-detail-actions">
        <a class="btn-secondary mp-action-btn" href="${plugin.repo}" target="_blank" rel="noopener">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          <span data-i18n="marketplace.detail.source">Source</span>
        </a>
        <a class="btn-secondary mp-action-btn" href="https://www.npmjs.com/package/${plugin.npmPackage}" target="_blank" rel="noopener" translate="no">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3h18v18H3z"/><path d="M7 7h10v10h-3v-7h-4v7H7z"/></svg>
          <span>npm</span>
        </a>
      </div>
    </div>

    <div class="mp-detail-body">
      <div class="mp-detail-main">
        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.overview">Overview</h2>
          <p data-i18n="marketplace.plugin.${plugin.slug}.desc">${descEn}</p>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.installation">Setup &amp; configuration</h2>
          ${setupWindow}
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.pipeline">Compiler lifecycle hooks</h2>
          <p data-i18n="marketplace.detail.pipelineDesc">Build stages where this extension executes inside the docmd pipeline:</p>
          <div class="mp-pipeline" role="list" aria-label="Compiler build stages">
${pipelineHtml}
          </div>
          <div class="mp-cap-list">${hookPills}</div>
        </div>

        <div class="mp-detail-section">
          <h2 data-i18n="marketplace.detail.permissions">Build sandbox permissions</h2>
          <p data-i18n="marketplace.detail.permissionsDesc">Static boundary guarantees during compilation:</p>
          <div class="mp-sandbox-grid">
${sandboxTiles}
          </div>
        </div>
      </div>

      <aside class="mp-detail-aside arch-cell--dots">
        <h3 data-i18n="marketplace.detail.package">Specification</h3>
        <dl class="mp-spec-dl">
          <div><dt data-i18n="marketplace.detail.name">Package</dt><dd><code translate="no">${plugin.npmPackage}</code></dd></div>
          <div><dt data-i18n="marketplace.detail.version">Version</dt><dd translate="no">v${plugin.version || '0.10.3'}</dd></div>
          <div><dt data-i18n="marketplace.detail.kind">Delivery</dt><dd>${isBuiltIn ? '<span data-i18n="marketplace.filter.coreTab">Core built-ins</span>' : '<span data-i18n="marketplace.filter.addonTab">CLI add-ons</span>'}</dd></div>
          <div><dt data-i18n="marketplace.detail.licence">Licence</dt><dd translate="no">MIT</dd></div>
        </dl>
        <div class="mp-aside-tags">
          <span class="mp-aside-sub" data-i18n="marketplace.detail.tags">Tags</span>
          <div class="mp-card-tags">${tagChips}</div>
        </div>
        <a class="text-arrow mp-docs-jump" href="https://docs.docmd.io/plugins/${plugin.slug}" data-i18n="marketplace.detail.docsLink">Read plugin documentation</a>
      </aside>
    </div>

    <div class="mp-related">
      <h2 data-i18n="marketplace.detail.otherPlugins">Related extensions</h2>
      <div class="mp-grid">
${related}
      </div>
    </div>
  </div>
</section>
</main>
${footerNote}
`;
}

function renderListing() {
  const cards = plugins.map(p => renderPluginCard(p, 'h2')).join('\n');
  const listingTitle = 'docmd Plugins — Built-in Markdown Docs Capabilities & CLI Extensions';
  const listingDesc = 'Official docmd plugins for offline vector search, AI assistant, llms.txt, OKF graph, OpenAPI, MDX, Mermaid, KaTeX, PWA, and inline threads. MIT licensed.';
  const listingJsonLd = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: listingTitle,
    url: 'https://docmd.io/plugins/',
    description: listingDesc,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: plugins.length,
      itemListElement: plugins.map((p, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: getField(p.name, 'en'),
        url: `https://docmd.io/plugins/${p.slug}/`
      }))
    }
  });

  return `---
title: "${listingTitle}"
description: "${listingDesc}"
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
  <meta property="og:title" content="${listingTitle}">
  <meta property="og:description" content="${listingDesc}">
  <meta property="og:image" content="https://docmd.io/assets/images/preview.webp">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${listingTitle}">
  <meta name="twitter:description" content="${listingDesc}">
  <meta name="twitter:image" content="https://docmd.io/assets/images/preview.webp">
  <script type="application/ld+json">${listingJsonLd}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
---

${navBlock.replace('<a href="/plugins/" class="nav-link"', '<a href="/plugins/" class="nav-link active active-plugins"')}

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
          <span class="mp-showing"><span data-i18n="marketplace.filter.showing">Showing</span> <strong id="mp-count">${plugins.length}</strong></span>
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
${cards}
      <div id="mp-empty" class="mp-empty" style="display:none;" data-i18n="marketplace.filter.empty">No extensions match your current filter.</div>
    </div>
  </div>
</section>
</main>
${footerNote}
`;
}

// ── 3. Write markdown documentation files ──────────────────────────────────────
let written = 0;
for (const plugin of plugins) {
  const out = path.join(pluginsDir, `${plugin.slug}.md`);
  fs.writeFileSync(out, renderDetail(plugin));
  written++;
}
fs.writeFileSync(path.join(docsDir, 'plugins.md'), renderListing());

console.log(`[generate-plugins] Wrote ${written} detail pages and docs/plugins.md (${plugins.length} extensions).`);

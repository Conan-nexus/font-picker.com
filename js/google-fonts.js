/* ============================================================
   Font Picker — Google Fonts Browser Engine
   Fetches 1,961 Google Fonts from local JSON, renders a
   searchable, filterable, paginated grid with live font
   previews loaded from Google Fonts CSS API.
   ============================================================ */

// ---- Extend TRANSLATIONS with font browser keys ----
// (translator.js is loaded before this file, so TRANSLATIONS
//  and t() are already available.)
(function extendTranslations() {
  const fb = {
    font_browser_title: 'Google Fonts Browser',
    font_browser_desc: 'Browse and preview 1,900+ Google Fonts. Search by name, filter by category, click to copy.',
    search_fonts: 'Search fonts…',
    preview_label: 'Preview text:',
    preview_placeholder: 'The quick brown fox jumps over the lazy dog',
    category_all: 'All',
    category_sans_serif: 'Sans Serif',
    category_serif: 'Serif',
    category_display: 'Display',
    category_handwriting: 'Handwriting',
    category_monospace: 'Monospace',
    load_more: 'Show more fonts',
    no_fonts_found: 'No fonts found matching your search.',
    copy_font_name: 'Click to preview and copy your text in this font',
    font_name_copied: 'Copied!',
    separator_title: '— Fancy Text Styles —'
  };
  // Only add keys that don't already exist (avoid overwriting)
  Object.keys(fb).forEach(k => {
    if (!TRANSLATIONS.en[k]) TRANSLATIONS.en[k] = fb[k];
    if (!TRANSLATIONS.fr[k]) TRANSLATIONS.fr[k] = fb[k];
  });
  // French overrides for text-heavy keys
  TRANSLATIONS.fr.font_browser_title = 'Navigateur de polices Google';
  TRANSLATIONS.fr.font_browser_desc = 'Parcourez et prévisualisez plus de 1 900 polices Google. Recherchez par nom, filtrez par catégorie, cliquez pour copier.';
  TRANSLATIONS.fr.search_fonts = 'Rechercher des polices…';
  TRANSLATIONS.fr.preview_label = 'Texte de prévisualisation :';
  TRANSLATIONS.fr.preview_placeholder = 'Portez ce vieux whisky au juge blond qui fume';
  TRANSLATIONS.fr.category_all = 'Toutes';
  TRANSLATIONS.fr.category_sans_serif = 'Sans Serif';
  TRANSLATIONS.fr.category_serif = 'Serif';
  TRANSLATIONS.fr.category_display = 'Display';
  TRANSLATIONS.fr.category_handwriting = 'Écriture';
  TRANSLATIONS.fr.category_monospace = 'Monospace';
  TRANSLATIONS.fr.load_more = 'Afficher plus de polices';
  TRANSLATIONS.fr.no_fonts_found = 'Aucune police trouvée.';
  TRANSLATIONS.fr.copy_font_name = 'Cliquez pour prévisualiser et copier votre texte dans cette police';
  TRANSLATIONS.fr.font_name_copied = 'Copié !';
  TRANSLATIONS.fr.separator_title = '— Styles de texte fantaisie —';
})();

// ---- State ----
const state = {
  fonts: [],            // Full list from JSON
  filtered: [],         // After search + category filter
  page: 0,              // Current page (0-indexed)
  pageSize: 50,         // Cards per page
  searchTerm: '',
  category: 'All',
  previewText: 'The quick brown fox jumps over the lazy dog',
  loadedFonts: new Set(),  // Font families we already injected CSS for
  isLoading: false,
  allLoaded: false,     // All filtered results are rendered
  debounceTimer: null
};

// Cached DOM references (populated in initFontBrowser)
const dom = {};

// ---- Helpers ----

/** Encode a font family name for use in a Google Fonts CSS URL. */
function encodeFontFamily(name) {
  return name.replace(/\s+/g, '+');
}

/** Build a Google Fonts CSS URL from an array of family names. */
function buildFontCSSUrl(families) {
  const params = families
    .map(f => `family=${encodeFontFamily(f)}`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

/**
 * Inject a <link> element for a batch of font families.
 * Returns a Promise that resolves when the stylesheet loads (or errors).
 */
function injectFontCSS(url) {
  return new Promise((resolve) => {
    // Check if this exact URL is already injected
    if (document.querySelector(`link[href="${url}"]`)) {
      resolve();
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = url;
    link.onload = () => resolve();
    link.onerror = () => resolve(); // Don't block on failure
    document.head.appendChild(link);
  });
}

/**
 * Batch-load a set of font families from Google Fonts API.
 * Groups families into batches of 15 per CSS URL.
 */
async function loadFontsBatch(families) {
  const unloaded = families.filter(f => !state.loadedFonts.has(f));
  if (unloaded.length === 0) return;

  const BATCH_SIZE = 15;
  for (let i = 0; i < unloaded.length; i += BATCH_SIZE) {
    const batch = unloaded.slice(i, i + BATCH_SIZE);
    const url = buildFontCSSUrl(batch);
    await injectFontCSS(url);
    batch.forEach(f => state.loadedFonts.add(f));
  }
}

/** Re-translate i18n elements that our code creates. */
function reTranslate() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
}

/** Show a brief toast message. */
function showToast(text) {
  let toast = document.getElementById('font-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'font-toast';
    toast.className = 'toast font-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(toast._hide);
  toast._hide = setTimeout(() => toast.classList.remove('show'), 1800);
}

// ---- Filtering ----

/** Run search + category filter over the full font list. */
function filterFonts() {
  const term = state.searchTerm.toLowerCase().trim();
  const cat = state.category;

  state.filtered = state.fonts.filter(f => {
    // Category filter
    if (cat !== 'All' && f.category !== cat) return false;
    // Search filter
    if (term && !f.family.toLowerCase().includes(term)) return false;
    return true;
  });

  state.page = 0;
  state.allLoaded = false;
}

// ---- Rendering ----

/** Render the font cards for the current page. */
async function renderCards() {
  const container = dom.results;
  if (!container) return;

  const start = 0;
  const end = (state.page + 1) * state.pageSize;
  const pageFonts = state.filtered.slice(start, end);

  // Determine if there are more results beyond this page
  state.allLoaded = end >= state.filtered.length;

  // Batch-load fonts that are visible on this page
  await loadFontsBatch(pageFonts.map(f => f.family));

  // If this is the first page, build the grid from scratch
  if (state.page === 0) {
    container.innerHTML = '';
  }

  for (const font of pageFonts) {
    // Skip if already rendered (pagination adds new cards)
    if (container.querySelector(`[data-family="${font.family}"]`)) continue;

    const card = document.createElement('div');
    card.className = 'font-browser-card';
    card.setAttribute('data-family', font.family);
    card.setAttribute('data-category', font.category);

    // Sanitize category for display
    const catKey = 'category_' + font.category.toLowerCase().replace(/\s+/g, '_');

    card.innerHTML = `
      <div class="font-card-header">
        <strong class="font-name">${font.family}</strong>
        <span class="font-category-badge category-${font.category.toLowerCase().replace(/\s+/g, '_')}">${t(catKey) || font.category}</span>
      </div>
      <div class="font-card-preview" style="font-family: '${font.family}', serif; font-size: 1.3rem;">
        ${state.previewText || '&nbsp;'}
      </div>
    `;

    card.addEventListener('click', async () => {
      const textToCopy = state.previewText || '';
      if (!textToCopy) return;
      try {
        await navigator.clipboard.writeText(textToCopy);
        showToast(`"${textToCopy}" ${t('font_name_copied')}`);
      } catch {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = textToCopy;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`"${textToCopy}" ${t('font_name_copied')}`);
      }
    });

    container.appendChild(card);
  }

  // Toggle "Show more" button
  if (dom.loadMore) {
    dom.loadMore.style.display = state.allLoaded ? 'none' : 'block';
  }
}

/** Reset results and re-render from page 0. */
function resetAndRender() {
  if (dom.results) dom.results.innerHTML = '';
  state.page = 0;
  state.allLoaded = false;
  renderCards();
}

/** Load the next page of results. */
function loadMore() {
  if (state.allLoaded || state.isLoading) return;
  state.page++;
  renderCards();
}

// ---- Event Handlers ----

function onSearchInput(e) {
  clearTimeout(state.debounceTimer);
  state.debounceTimer = setTimeout(() => {
    state.searchTerm = e.target.value;
    filterFonts();
    resetAndRender();
    // Update URL param
    const url = new URL(window.location);
    if (state.searchTerm) {
      url.searchParams.set('q', state.searchTerm);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState({}, '', url);
  }, 200);
}

function onCategoryClick(category) {
  state.category = category;
  filterFonts();
  resetAndRender();
  // Update active state on buttons
  dom.categories.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.category === category);
  });
}

function onPreviewInput(e) {
  state.previewText = e.target.value;
  // Update all visible font card previews
  const cards = dom.results.querySelectorAll('.font-browser-card');
  const text = state.previewText;
  cards.forEach(card => {
    const preview = card.querySelector('.font-card-preview');
    if (preview) {
      preview.textContent = text || ' ';
    }
  });
}

// ---- Set up the font browser DOM ----
function buildBrowserUI() {
  const section = document.createElement('section');
  section.className = 'font-browser-section';
  section.id = 'font-browser-section';

  section.innerHTML = `
    <h2 class="font-browser-heading" data-i18n="font_browser_title">Google Fonts Browser</h2>
    <p class="font-browser-desc" data-i18n="font_browser_desc">Browse and preview 1,900+ Google Fonts. Search by name, filter by category, click to copy.</p>

    <div class="font-browser-controls">
      <input type="text" class="font-browser-search" id="font-browser-search"
             data-i18n-placeholder="search_fonts" placeholder="Search fonts…"
             aria-label="Search fonts" />

      <div class="font-browser-categories" id="font-browser-categories" role="tablist" aria-label="Font categories">
        <button class="font-category-btn active" data-category="All" data-i18n="category_all" role="tab">All</button>
        <button class="font-category-btn" data-category="Sans Serif" data-i18n="category_sans_serif" role="tab">Sans Serif</button>
        <button class="font-category-btn" data-category="Serif" data-i18n="category_serif" role="tab">Serif</button>
        <button class="font-category-btn" data-category="Display" data-i18n="category_display" role="tab">Display</button>
        <button class="font-category-btn" data-category="Handwriting" data-i18n="category_handwriting" role="tab">Handwriting</button>
        <button class="font-category-btn" data-category="Monospace" data-i18n="category_monospace" role="tab">Monospace</button>
      </div>

      <div class="font-browser-preview-row">
        <label for="font-browser-preview" data-i18n="preview_label">Preview text:</label>
        <input type="text" class="font-browser-preview" id="font-browser-preview"
               data-i18n-placeholder="preview_placeholder" placeholder="The quick brown fox jumps over the lazy dog"
               value="The quick brown fox jumps over the lazy dog" />
      </div>
    </div>

    <div class="font-browser-results" id="font-browser-results">
      <p class="font-browser-loading" data-i18n="font_browser_desc">Loading fonts…</p>
    </div>

    <button class="font-browser-load-more btn btn-primary" id="font-browser-load-more" style="display:none;" data-i18n="load_more">
      Show more fonts
    </button>
  `;

  return section;
}

// ---- Init ----

async function initFontBrowser() {
  // Build the UI section
  const section = buildBrowserUI();

  // Insert BEFORE the existing <main class="tool-container">
  const toolContainer = document.querySelector('main.tool-container');
  if (toolContainer) {
    toolContainer.parentNode.insertBefore(section, toolContainer);
    // Add the separator heading between font browser and fancy text
    const separator = document.createElement('div');
    separator.className = 'font-browser-separator';
    separator.style.cssText = 'text-align:center;padding:2rem 0 0.5rem;font-size:1.5rem;font-weight:700;color:var(--text);';
    separator.setAttribute('data-i18n', 'separator_title');
    separator.textContent = t('separator_title');
    toolContainer.parentNode.insertBefore(separator, toolContainer);
  } else {
    // Fallback: append to body
    document.body.insertBefore(section, document.querySelector('footer'));
  }

  // Cache DOM references
  dom.search = document.getElementById('font-browser-search');
  dom.categories = document.querySelectorAll('.font-category-btn');
  dom.preview = document.getElementById('font-browser-preview');
  dom.results = document.getElementById('font-browser-results');
  dom.loadMore = document.getElementById('font-browser-load-more');

  // Re-translate the newly added i18n elements
  reTranslate();

  // ---- Load fonts from JSON ----
  try {
    const resp = await fetch('/google-fonts.json');
    state.fonts = await resp.json();
  } catch (err) {
    dom.results.innerHTML = `<p class="font-browser-error">Failed to load fonts: ${err.message}</p>`;
    return;
  }

  // ---- Read URL params ----
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  if (qParam) {
    state.searchTerm = qParam;
    if (dom.search) dom.search.value = qParam;
  }

  // ---- Apply filter and render ----
  filterFonts();
  await renderCards();

  // ---- Bind events ----
  if (dom.search) {
    dom.search.addEventListener('input', onSearchInput);
  }

  dom.categories.forEach(btn => {
    btn.addEventListener('click', () => onCategoryClick(btn.dataset.category));
  });

  if (dom.preview) {
    dom.preview.addEventListener('input', onPreviewInput);
  }

  if (dom.loadMore) {
    dom.loadMore.addEventListener('click', loadMore);
  }

  // ---- IntersectionObserver for infinite scroll ----
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !state.allLoaded && !state.isLoading) {
      loadMore();
    }
  }, { rootMargin: '200px' });

  if (dom.loadMore) {
    observer.observe(dom.loadMore);
  }

  // ---- Re-translate on language change ----
  document.addEventListener('langchange', () => {
    reTranslate();
  });
}

// ---- Expose public API ----
window.initFontBrowser = initFontBrowser;
window.getCategoryFilter = () => state.category;

// ---- Auto-init on DOMContentLoaded ----
// (fires after translator.js's init, before font-generator.js's init)
document.addEventListener('DOMContentLoaded', initFontBrowser);
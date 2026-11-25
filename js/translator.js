/* ============================================================
   Font Picker — Bilingual Translator (FR/EN)
   ============================================================ */

const TRANSLATIONS = {
  en: {
    site_title: "Font Picker — \uD835\uDD98\uD835\uDDD0\uD835\uDDC8\uD835\uDDC9 \uD835\uDD8C\uD835\uDDD4\uD835\uDDC1\uD835\uDDC9 \uD835\uDD93\uD835\uDDC8\uD835\uDDC9\uD835\uDDCA\uD835\uDDC0\uD835\uDDC6\uD835\uDDB0 \uD835\uDDC7\uD835\uDDB0",
    h1: "Font Picker \u2014 Fancy Text Generator",
    sub_title: "Free online font picker and generator. Convert your text into cool fancy fonts, cursive, bold, and more styles. Copy and paste on Instagram, TikTok, and anywhere.",
    input_label: "Type your text here \u2014",
    input_placeholder: "Type something cool...",
    clear_btn: "\u2716 Clear",
    copy_all_btn: "\u{1F4CB} Copy All",
    copied: "Copied!",
    copied_to_clipboard: "Copied to clipboard!",
    copied_all: "All styles copied to clipboard!",
    no_text: "Type something above to see styles...",
    styles: {
      bold_serif: "Bold (Serif)",
      bold_sans: "Bold (Sans)",
      italic_serif: "Italic (Serif)",
      sans_italic: "Sans Italic",
      cursive: "Cursive",
      double_struck: "Double-Struck",
      monospace: "Monospace",
      bubble_negative: "Bubble (Negative)",
      upside_down: "Upside Down",
      fraktur: "Fraktur",
      fraktur_bold: "Fraktur Bold",
      squared: "Squared",
      small_caps: "Small Caps",
      spongebob: "SpongeBob",
      bubble_style: "Bubble Style",
      sans: "Sans-Serif",
      wide: "Wide Text",
      bold_italic: "Bold Italic",
      sans_bold_italic: "Sans Bold Italic",
      script_bold: "Bold Script",
      sans: "Sans-Serif",
      wide: "Wide Text",
      bold_italic: "Bold Italic",
      sans_bold_italic: "Sans Bold Italic",
      script_bold: "Bold Script"
    },
    footer_tools: "Tools",
    footer_legal: "Legal",
    footer_privacy: "Privacy Policy",
    footer_terms: "Terms of Service",
    footer_copyright: "\u00A9 2026 Conan Holding. All rights reserved.",
    footer_company: "Conan Holding \u2014 SIREN 978316909 \u2014 Parempuyre, France",
    footer_made_by: "Made with \u2764\ufe0f by Conan Holding",
    seo_description: "Free online font picker and generator. Convert your text into cool fancy fonts, cursive, bold, and more styles. Copy and paste on Instagram, TikTok, and anywhere.",
    privacy_title: "Privacy Policy",
    terms_title: "Terms of Service",
    click_to_copy: "Click to copy",
    chars: "characters"
  },
  fr: {
    site_title: "Font Picker \u2014 G\u00e9n\u00e9rateur de polices fantaisie \u2728",
    h1: "Font Picker \u2014 G\u00e9n\u00e9rateur de Texte Fantaisie",
    sub_title: "G\u00e9n\u00e9rateur de polices en ligne gratuit. Convertissez votre texte en polices cool, cursives, grasses et plus encore. Copiez-collez sur Instagram, TikTok et partout.",
    input_label: "Tapez votre texte ici \u2014",
    input_placeholder: "\u00c9crivez quelque chose de cool...",
    clear_btn: "\u2716 Effacer",
    copy_all_btn: "\u{1F4CB} Tout copier",
    copied: "Copi\u00e9 !",
    copied_to_clipboard: "Copi\u00e9 dans le presse-papier !",
    copied_all: "Tous les styles ont \u00e9t\u00e9 copi\u00e9s !",
    no_text: "Tapez quelque chose ci-dessus pour voir les styles...",
    styles: {
      bold_serif: "Gras (S\u00e9rif)",
      bold_sans: "Gras (Sans)",
      italic_serif: "Italique (S\u00e9rif)",
      sans_italic: "Italique Sans",
      cursive: "Cursive",
      double_struck: "Doubl\u00e9",
      monospace: "Monospace",
      bubble_negative: "Bulle (N\u00e9gatif)",
      upside_down: "Retourn\u00e9",
      fraktur: "Fraktur",
      fraktur_bold: "Fraktur Gras",
      squared: "Carr\u00e9",
      small_caps: "Petites Majuscules",
      spongebob: "SpongeBob",
      bubble_style: "Style Bulle",
      sans: "Sans-Serif",
      wide: "Texte Large",
      bold_italic: "Italique Gras",
      sans_bold_italic: "Sans Italique Gras",
      script_bold: "Script Gras",
      sans: "Sans-Serif",
      wide: "Texte Large",
      bold_italic: "Italique Gras",
      sans_bold_italic: "Sans Italique Gras",
      script_bold: "Script Gras"
    },
    footer_tools: "Outils",
    footer_legal: "L\u00e9gal",
    footer_privacy: "Politique de Confidentialit\u00e9",
    footer_terms: "Conditions d'Utilisation",
    footer_copyright: "\u00A9 2026 Conan Holding. Tous droits r\u00e9serv\u00e9s.",
    footer_company: "Conan Holding \u2014 SIREN 978316909 \u2014 Parempuyre, France",
    footer_made_by: "Fabriqu\u00e9 avec \u2764\ufe0f par Conan Holding",
    seo_description: "G\u00e9n\u00e9rateur de polices en ligne gratuit. Convertissez votre texte en polices cool, cursives, grasses et plus encore. Copiez-collez sur Instagram, TikTok et partout.",
    privacy_title: "Politique de Confidentialit\u00e9",
    terms_title: "Conditions d'Utilisation",
    click_to_copy: "Cliquez pour copier",
    chars: "caract\u00e8res"
  }
};

let currentLang = 'en';

function t(key) {
  const keys = key.split('.');
  let val = TRANSLATIONS[currentLang];
  for (const k of keys) {
    if (val && typeof val === 'object' && k in val) {
      val = val[k];
    } else {
      return key;
    }
  }
  return val;
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });
  // Update page title
  const titleKey = document.querySelector('title')?.getAttribute('data-i18n');
  if (titleKey) {
    document.title = t(titleKey);
  }
  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  // Dispatch event so font-generator can re-render labels
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

function initTranslator() {
  const userLang = navigator.language || navigator.languages?.[0] || 'en';
  const lang = userLang.startsWith('fr') ? 'fr' : 'en';
  setLang(lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
}

document.addEventListener('DOMContentLoaded', initTranslator);
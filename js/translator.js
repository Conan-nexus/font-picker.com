/* ============================================================
   Font Picker — Bilingual Translator (FR/EN)
   ============================================================ */

const TRANSLATIONS = {
  en: {
    site_title: "Font Picker — Free Online Font Picker & Fancy Text Generator",
    h1: "Font Picker — Free Online Font Picker & Fancy Text Generator",
    sub_title: "Free online font picker: browse, preview, and copy cool fancy text fonts. Convert any text into cursive, bold, fraktur, and more styles for Instagram, TikTok, and anywhere.",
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
    chars: "characters",
    // HowTo section
    howto_title: "How to Use Font Picker",
    howto_desc: "Follow these simple steps to create fancy text for your social media profiles, messages, and more.",
    howto_step1: "Type any word or phrase you want to transform into the text input box at the top of the page.",
    howto_step2: "Scroll through dozens of automatically generated fancy font styles — cursive, bold, italic, bubble, fraktur, and more.",
    howto_step3: "Click on any style to instantly copy it to your clipboard. A confirmation message will appear.",
    howto_step4: "Paste your fancy text on Instagram, TikTok, Twitter, Discord, or any app that supports Unicode characters.",
    howto_guide_link: "\uD83D\uDCCE Full guide:",
    // FAQ section
    faq_title: "Frequently Asked Questions",
    faq_q1: "How do I use Font Picker?",
    faq_a1: "Simply type your text, browse the generated styles below, and click any style to copy it. Paste anywhere!",
    faq_q2: "Do I need to install any fonts?",
    faq_a2: "No! All styles are generated using Unicode characters. They work on any device without installing anything.",
    faq_q3: "Can I use these fonts on Instagram or TikTok?",
    faq_a3: "Yes! Unicode fonts work on Instagram, TikTok, Twitter, WhatsApp, Facebook, and most platforms.",
    faq_q4: "Is there a character limit?",
    faq_a4: "No limit. Convert any amount of text into all available fancy font styles instantly.",
    // Navigation
    guide_link: "Guide",
    blog_link: "Blog",
    blog_title: "Font Picker Blog",
    blog_subtitle: "Tips, guides, and tutorials about fancy fonts, Unicode text styles, and social media growth.",
    lang_en: "EN",
    lang_fr: "FR"
  },
  fr: {
    site_title: "Font Picker — Générateur de polices fantaisie gratuit en ligne ✨",
    h1: "Font Picker — Générateur de polices fantaisie gratuit en ligne",
    sub_title: "Générateur de polices en ligne gratuit : parcourez, prévisualisez et copiez des textes fantaisie. Convertissez votre texte en cursif, gras, fraktur et plus. Copiez-collez sur Instagram, TikTok et partout.",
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
    chars: "caract\u00e8res",
    // HowTo section
    howto_title: "Comment utiliser Font Picker",
    howto_desc: "Suivez ces \u00e9tapes simples pour cr\u00e9er du texte fantaisie pour vos profils r\u00e9seaux sociaux, messages, et plus.",
    howto_step1: "Tapez un mot ou une phrase dans la zone de texte en haut de la page.",
    howto_step2: "Parcourez les dizaines de styles automatiquement g\u00e9n\u00e9r\u00e9s : cursif, gras, italique, bulle, fraktur, et plus.",
    howto_step3: "Cliquez sur un style pour le copier instantan\u00e9ment dans le presse-papier.",
    howto_step4: "Collez votre texte fantaisie sur Instagram, TikTok, Twitter, Discord ou toute autre appli.",
    howto_guide_link: "\uD83D\uDCCE Guide complet :",
    // FAQ section
    faq_title: "Questions Fr\u00e9quentes",
    faq_q1: "Comment utiliser Font Picker ?",
    faq_a1: "Tapez votre texte, parcourez les styles ci-dessous, et cliquez sur un style pour le copier. Collez-le partout !",
    faq_q2: "Dois-je installer des polices ?",
    faq_a2: "Non ! Tous les styles utilisent des caract\u00e8res Unicode. Ils fonctionnent sur tous les appareils sans installation.",
    faq_q3: "Puis-je utiliser ces polices sur Instagram ou TikTok ?",
    faq_a3: "Oui ! Les polices Unicode fonctionnent sur Instagram, TikTok, Twitter, WhatsApp, Facebook et la plupart des plateformes.",
    faq_q4: "Y a-t-il une limite de caract\u00e8res ?",
    faq_a4: "Aucune limite. Convertissez autant de texte que vous voulez en tous les styles disponibles instantan\u00e9ment.",
    // Navigation
    guide_link: "Guide",
    blog_link: "Blog",
    blog_title: "Blog Font Picker",
    blog_subtitle: "Astuces, guides et tutoriels sur les polices fantaisie, les styles de texte Unicode et la croissance sur les réseaux sociaux.",
    lang_en: "EN",
    lang_fr: "FR"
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
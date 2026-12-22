/* ============================================================
   Font Picker — Bilingual Translator (FR/EN)
   ============================================================ */

const TRANSLATIONS = {
  en: {
    site_title: "Font Picker Online — Browse 1000+ Fonts Free ✨ Copy & Paste",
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
    // Content sections
    about_title: "Why Use Font Picker for Your Social Media?",
    about_text: "Font Picker is a free online tool that transforms ordinary text into eye-catching fancy Unicode fonts. Unlike traditional font editors that require downloads and installations, Font Picker works entirely in your browser — no sign-up, no software, no hassle. Simply type your message and instantly preview dozens of unique text styles including cursive, bold, fraktur, bubble letters, monospace, and many more. Each style is generated using Unicode characters, which means they display correctly on virtually every device, website, and app in the world. Whether you are crafting an Instagram bio, writing a TikTok caption, designing a Discord username, or personalizing a WhatsApp status, Font Picker gives you the creative edge to stand out from the crowd. The tool supports all modern browsers on desktop and mobile, and all generated text can be copied with a single click and pasted anywhere that accepts Unicode input.",
    styles_guide_title: "Popular Font Styles Explained",
    styles_guide_intro: "Each font style in Font Picker serves a different purpose and creates a different visual impression. Here is how to choose the right one for your content:",
    style_bold_desc: "Bold serif and sans-serif styles are ideal for headlines, announcements, and anything that needs to grab attention. They work best for short, impactful messages on Instagram stories or Twitter posts.",
    style_cursive_desc: "Cursive and script styles add elegance and personality. Perfect for usernames, aesthetic bios, romantic quotes, and creative profiles on TikTok or Pinterest.",
    style_fraktur_desc: "Fraktur and gothic styles give a medieval, mysterious, or vintage feel. Popular for gaming usernames, fantasy content, and Halloween-themed posts.",
    style_bubble_desc: "Bubble and circled styles are playful and friendly. Great for children's content, casual messages, and lighthearted social media interactions.",
    style_mono_desc: "Monospace and wide styles create a technical, coding, or retro aesthetic. Popular among developers, tech enthusiasts, and minimalist design lovers.",
    style_upside_desc: "Upside-down and mirrored text styles are fun attention-grabbers. Use them sparingly for surprise effects and creative social media posts.",
    tips_title: "Tips for Using Fancy Fonts on Social Media",
    tips_intro: "To get the most out of your fancy fonts and maintain readability across platforms, follow these best practices:",
    tip1_title: "Keep it readable",
    tip1_text: "Fancy fonts are eye-catching, but dense blocks of decorative text can be hard to read. Use fancy fonts for short phrases, headlines, and keywords — save plain text for longer paragraphs and important information like links and contact details.",
    tip2_title: "Match the style to the platform",
    tip2_text: "Instagram bios look great with cursive and elegant scripts. TikTok captions work well with bold and bubble styles. Gaming profiles on Discord and Twitch suit fraktur and gothic fonts. Choose a style that matches your content's tone and audience.",
    tip3_title: "Mix and match strategically",
    tip3_text: "Combine different font styles to create visual hierarchy. Use bold for your name or main message, cursive for a tagline, and monospace for technical details. This creates a polished, intentional look rather than random decoration.",
    tip4_title: "Test on multiple devices",
    tip4_text: "While Unicode fonts work on most modern devices, some older phones or apps may not render every character correctly. Always preview your fancy text on the platform where you plan to post it before publishing.",
    fc_nav: "Font Comparison",
    fc_title: "Font Comparison Tool — Compare Google Fonts Side by Side",
    fc_h1: "Font Comparison Tool",
    fc_subtitle: "Preview and compare Google Fonts side by side. Type your text, pick fonts, and find the perfect typeface for your project.",
    fc_input_label: "Your text:",
    fc_input_placeholder: "Type text to compare...",
    fc_size: "Size",
    fc_category: "Category",
    fc_all: "All",
    fc_serif: "Serif",
    fc_sans: "Sans-serif",
    fc_mono: "Monospace",
    fc_display: "Display",
    fc_select: "Select up to 4 fonts from the grid above to compare them side by side.",
    fc_selected: "Selected Fonts",
    fc_add: "Add",
    fc_remove: "Remove",
    fc_howto_title: "How to Use the Font Comparison Tool",
    fc_howto_text: "Type your text, pick fonts from the list, and compare them side by side. Adjust the size slider to preview at different scales.",
    // GEO
    tool_name: "Font Picker",
    geo_def: "is a free online tool that lets you browse, preview, and select fonts for your design projects. Perfect for web designers, graphic artists, and typography enthusiasts.",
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
    // Content sections
    about_title: "Pourquoi utiliser Font Picker pour vos réseaux sociaux ?",
    about_text: "Font Picker est un outil gratuit en ligne qui transforme votre texte ordinaire en polices Unicode attrayantes. Contrairement aux éditeurs de polices traditionnels qui nécessitent des téléchargements et des installations, Font Picker fonctionne entièrement dans votre navigateur — sans inscription, sans logiciel, sans complication. Tapez simplement votre message et prévisualisez instantanément des dizaines de styles de texte uniques : cursif, gras, fraktur, bulles, monospace et bien d'autres. Chaque style est généré à l'aide de caractères Unicode, ce qui signifie qu'ils s'affichent correctement sur pratiquement tous les appareils, sites web et applications du monde. Que vous créiez une bio Instagram, rédigiez une légende TikTok, conceviez un nom d'utilisateur Discord ou personnalisiez un statut WhatsApp, Font Picker vous donne l'avantage créatif pour vous démarquer. L'outil fonctionne sur tous les navigateurs modernes (ordinateur et mobile) et tout le texte généré peut être copié en un clic et collé partout où Unicode est accepté.",
    styles_guide_title: "Les styles de polices expliqués",
    styles_guide_intro: "Chaque style de police dans Font Picker a un usage différent et crée une impression visuelle distincte. Voici comment choisir le bon style pour votre contenu :",
    style_bold_desc: "Les styles gras avec ou sans sérif sont idéaux pour les titres, les annonces et tout ce qui doit attirer l'attention. Ils fonctionnent mieux pour les messages courts et percutants sur les stories Instagram ou les tweets.",
    style_cursive_desc: "Les styles cursifs et script ajoutent élégance et personnalité. Parfaits pour les noms d'utilisateur, les bios esthétiques, les citations romantiques et les profils créatifs sur TikTok ou Pinterest.",
    style_fraktur_desc: "Les styles fraktur et gothiques donnent un aspect médiéval, mystérieux ou vintage. Populaires pour les pseudos de jeux vidéo, le contenu fantastique et les publications d'Halloween.",
    style_bubble_desc: "Les styles bulles et cerclés sont ludiques et amicaux. Idéaux pour le contenu pour enfants, les messages décontractés et les interactions légères sur les réseaux sociaux.",
    style_mono_desc: "Les styles monospace et larges créent une esthétique technique, coding ou rétro. Populaires parmi les développeurs, les passionnés de technologie et les amateurs de design minimaliste.",
    style_upside_desc: "Les styles de texte retourné et miroir sont des accroche-regards amusants. À utiliser avec parcimonie pour des effets de surprise et des publications créatives.",
    tips_title: "Conseils pour utiliser les polices fantaisie sur les réseaux sociaux",
    tips_intro: "Pour tirer le meilleur parti de vos polices fantaisie tout en gardant une bonne lisibilité, suivez ces bonnes pratiques :",
    tip1_title: "Gardez-le lisible",
    tip1_text: "Les polices fantaisie attirent l'œil, mais des blocs denses de texte décoratif peuvent être difficiles à lire. Utilisez les polices fantaisie pour les phrases courtes, les titres et les mots-clés — réservez le texte simple pour les longs paragraphes et les informations importantes comme les liens.",
    tip2_title: "Adaptez le style à la plateforme",
    tip2_text: "Les bios Instagram sont superbes avec des écritures cursives et élégantes. Les légendes TikTok fonctionnent bien avec les styles gras et bulles. Les profils gaming sur Discord et Twitch conviennent aux polices fraktur et gothiques. Choisissez un style qui correspond au ton de votre contenu.",
    tip3_title: "Mélangez stratégiquement",
    tip3_text: "Combinez différents styles de polices pour créer une hiérarchie visuelle. Utilisez le gras pour votre nom ou message principal, le cursif pour un slogan, et le monospace pour les détails techniques. Cela crée un aspect soigné et intentionnel plutôt qu'une décoration aléatoire.",
    tip4_title: "Testez sur plusieurs appareils",
    tip4_text: "Bien que les polices Unicode fonctionnent sur la plupart des appareils modernes, certains téléphones plus anciens peuvent ne pas afficher correctement tous les caractères. Prévisualisez toujours votre texte fantaisie sur la plateforme où vous prévoyez de publier avant de le partager.",
    fc_nav: "Comparateur de Polices",
    fc_title: "Comparateur de Polices — Comparez les Polices Google",
    fc_h1: "Comparateur de Polices",
    fc_subtitle: "Prévisualisez et comparez les polices Google côte à côte. Tapez votre texte, choisissez des polices et trouvez la typographie parfaite pour votre projet.",
    fc_input_label: "Votre texte :",
    fc_input_placeholder: "Tapez un texte à comparer...",
    fc_size: "Taille",
    fc_category: "Catégorie",
    fc_all: "Toutes",
    fc_serif: "Serif",
    fc_sans: "Sans-serif",
    fc_mono: "Monospace",
    fc_display: "Display",
    fc_select: "Sélectionnez jusqu'à 4 polices dans la grille ci-dessus pour les comparer côte à côte.",
    fc_selected: "Polices sélectionnées",
    fc_add: "Ajouter",
    fc_remove: "Retirer",
    fc_howto_title: "Comment utiliser le comparateur",
    fc_howto_text: "Tapez votre texte, sélectionnez des polices dans la liste, et comparez-les côte à côte. Ajustez la taille pour voir le rendu à différentes échelles.",
    // GEO
    tool_name: "Font Picker",
    geo_def: "est un outil en ligne gratuit qui vous permet de parcourir, prévisualiser et sélectionner des polices pour vos projets de design. Parfait pour les web designers, les graphistes et les passionnés de typographie.",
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
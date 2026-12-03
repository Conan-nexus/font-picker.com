# Font Picker 🅰️✨

[![Live Site](https://img.shields.io/badge/Live-font--picker.com-4285F4?style=flat-square&logo=google-chrome&logoColor=white)](https://font-picker.com)
[![Product Hunt](https://img.shields.io/badge/Product%20Hunt-Vote-FF6154?style=flat-square&logo=producthunt&logoColor=white)](https://www.producthunt.com/posts/font-picker)
[![GitHub](https://img.shields.io/badge/GitHub-font--picker-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/your-username/font-picker)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](#license)
[![Built with](https://img.shields.io/badge/Built%20with-Vanilla%20JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![AdSense](https://img.shields.io/badge/Monetized-AdSense-FFC107?style=flat-square)](https://adsense.google.com)

> **Browse the full Google Fonts catalog — 1,961 fonts — and transform any text into fancy Unicode styles. Instant preview, instant copy.**

**Font Picker** is a free online tool that does two things beautifully:

1. **🎨 Fancy Text Generator** — Convert plain text into 18+ Unicode font styles (Bold, Italic, Cursive, Fraktur, Bubble, Double-Struck, Monospace, and more). Perfect for Instagram bios, TikTok captions, Discord profiles, and anywhere you want to stand out.
2. **🔤 Google Fonts Browser** — Search, filter, and preview all 1,961 Google Fonts in real time. Filter by category (Sans Serif, Serif, Display, Handwriting, Monospace), type a live preview, and copy the font name — no API key needed.

---

## ✨ Features

| Feature | Description |
|---|---|
| **Fancy Text Generator** | 18+ Unicode font styles — Bold Serif, Bold Sans, Italic, Cursive, Double-Struck, Monospace, Fraktur, Bubble, Sans Italic, and more |
| **Google Fonts Browser** | Full catalog of 1,961 fonts with live search, category filtering, and pagination |
| **Live Text Preview** | Type your own text and see it instantly rendered in every style |
| **One-Click Copy** | Click any font or fancy style to copy it to your clipboard |
| **Bilingual** | Full English and French interface with instant language toggle |
| **Dual Mode** | Switch between Fancy Text styles and Google Fonts browsing from a single interface |
| **No Installation** | 100% web-based — no downloads, no sign-ups, nothing to install |
| **SEO Optimized** | Schema.org FAQ, Open Graph tags, canonical URL, and semantic HTML |
| **Ad-Supported** | Free to use for everyone, monetized via Google AdSense |

## 🎯 Fancy Font Styles

All 18+ styles are generated using Unicode **Mathematical Alphanumeric Symbols** and other Unicode blocks — no fonts are installed on your device, and the output works everywhere Unicode is supported:

| Style | Example |
|---|---|
| **Bold Serif** | **𝐀𝐁𝐂 𝐚𝐛𝐜 𝟏𝟐𝟑** |
| **Bold Sans** | **𝗔𝗕𝗖 𝗮𝗯𝗰 𝟭𝟮𝟯** |
| **Italic Serif** | *𝐴𝐵𝐶 𝑎𝑏𝑐* |
| **Sans Italic** | *𝘈𝘉𝘊 𝘢𝘣𝘤* |
| **Cursive (Script)** | 𝒜ℬ𝒞 𝒶𝒷𝒸 |
| **Double-Struck** | 𝔸𝔹ℂ 𝕒𝕓𝕔 |
| **Monospace** | 𝙰𝙱𝙲 𝚊𝚋𝚌 |
| **Fraktur** | 𝔄𝔅ℭ 𝔞𝔟𝔠 |
| **Bold Fraktur** | 𝕬𝕭𝕮 𝖆𝖇𝖈 |
| **Bubble (Circled)** | ⒶⒷⒸ ⓐⓑⓒ |
| **Double Circled** | ⒶⒷⒸ ⓐⓑⓒ |
| **Sans Serif** | 𝖠𝖡𝖢 𝖺𝖻𝖼 |
| **Parenthesized** | ⒜⒝⒞ |
| **Squared** | 🄰🄱🄲 🄰🅂🄲 |
| **Negative Squared** | 🅰🅱🅲 |
| **Regional (fullwidth)** | ＡＢＣ ａｂｃ |
| **Superscript** | ᴬᴮᶜ ᵃᵇᶜ |
| **Subscript** | ₐₓ₃ |

## 🔤 Google Fonts Browser

- **1,961 fonts** loaded from a local JSON manifest
- **6 categories**: All, Sans Serif, Serif, Display, Handwriting, Monospace
- **Live preview** rendered via Google Fonts CSS API
- **Search by name** with real-time filtering
- **Pagination** — "Show more" loads additional fonts on demand
- **Click-to-copy** font names to clipboard

## 🧰 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Vanilla HTML5, CSS3, JavaScript (ES6+) — no frameworks |
| **Google Fonts API** | CSS API for live font preview rendering |
| **Unicode** | Mathematical Alphanumeric Symbols (U+1D400–U+1D7FF), Enclosed Alphanumerics, etc. |
| **Monetization** | Google AdSense |
| **SEO** | Schema.org structured data, Open Graph, i18n |
| **Internationalization** | Custom lightweight i18n engine (`translator.js`) |
| **Hosting** | Static site — deployable anywhere (Cloudflare Pages, Netlify, Vercel, GitHub Pages) |
| **Domain** | [font-picker.com](https://font-picker.com) |

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/your-username/font-picker.git
cd font-picker

# No build step needed — just open in a browser
open index.html

# Or serve locally
python3 -m http.server 8000
# Visit http://localhost:8000
```

The entire site is static. There's no build step, no package manager, no dependencies. Just open `index.html` in any modern browser and it works.

### Project Structure

```
font-picker.com/
├── index.html              # Main page (Fancy Text Generator)
├── 404.html                # Custom 404 page
├── css/
│   └── style.css           # All styles
├── js/
│   ├── translator.js       # i18n engine (EN/FR)
│   ├── google-fonts.js     # Google Fonts browser engine
│   └── font-generator.js   # Unicode fancy text generator
├── img/
│   └── logo.png            # Site logo
├── guide/                  # Guide pages
└── legal/                  # Legal pages (privacy, terms, mentions)
```

## 🧪 How It Works

### Fancy Text Generator
Each Unicode style is defined as a character map that replaces Latin letters `a-z`, `A-Z`, and `0-9` with their fancy Unicode counterparts. Unmapped characters (spaces, punctuation) pass through unchanged. When you type, the engine applies all 18+ maps in parallel and renders the results in a grid. Click any result to copy it via the [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API).

### Google Fonts Browser
A local JSON array holds metadata for all 1,961 Google Fonts (name, category). The browser renders a searchable, filterable, paginated grid. Each font card requests its CSS from `https://fonts.googleapis.com/css2?family=<Font+Name>&display=swap`, which injects the @font-face. The preview text is then rendered in that font via CSS.

## 🌍 Internationalization

Font Picker supports **English** and **French** out of the box. The custom `translator.js` engine handles attribute-level translations (`data-i18n`, `data-i18n-placeholder`) and persists the user's language choice across sessions via `localStorage`.

Adding a new language is as simple as adding a key to the `TRANSLATIONS` object.

## 🗺️ Roadmap

- [x] Fancy text generator with 18+ Unicode styles
- [x] Google Fonts browser with search and category filters
- [x] One-click copy to clipboard
- [x] Bilingual EN/FR interface
- [ ] Font comparison / side-by-side view
- [ ] Custom font size slider in the browser
- [ ] Dark mode
- [ ] Web Fonts API v2 with variable font axes

## 🆘 Support & Feedback

- 🌐 **Website**: [font-picker.com](https://font-picker.com)
- 🐙 **GitHub Issues**: [Open an issue](https://github.com/your-username/font-picker/issues)
- 🦾 **Product Hunt**: [Vote for Font Picker](https://www.producthunt.com/posts/font-picker)

If you find Font Picker useful, consider **upvoting it on Product Hunt** ⬆️ — it helps more people discover the tool!

## 📄 License

**MIT License**

Copyright © 2026 Conan Holding

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

---

<p align="center">Made with ❤️ — <a href="https://font-picker.com">font-picker.com</a></p>
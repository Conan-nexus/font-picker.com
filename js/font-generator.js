/,  {
    name: 'Old English',
    styleKey: 'old_english',
    map: (() => {
      const OLD_LOWER = '\ud835\udd04\ud835\udd05\ud835\udd06\ud835\udd07\ud835\udd08\ud835\udd09\ud835\udd0a\ud835\udd0b\ud835\udd0c\ud835\udd0d\ud835\udd0e\ud835\udd0f\ud835\udd10\ud835\udd11\ud835\udd12\ud835\udd13\ud835\udd14\ud835\udd15\ud835\udd16\ud835\udd17\ud835\udd18\ud835\udd19\ud835\udd1a\ud835\udd1b\ud835\udd1c\ud835\udd1d\ud835\udd1e';
      const OLD_UPPER = '\ud835\udd04\ud835\udd05\ud835\udd06\ud835\udd07\ud835\udd08\ud835\udd09\ud835\udd0a\ud835\udd0b\ud835\udd0c\ud835\udd0d\ud835\udd0e\ud835\udd0f\ud835\udd10\ud835\udd11\ud835\udd12\ud835\udd13\ud835\udd14\ud835\udd15\ud835\udd16\ud835\udd17\ud835\udd18\ud835\udd19\ud835\udd1a\ud835\udd1b\ud835\udd1c\ud835\udd1d\ud835\udd1e';
      return buildMapFromArrays(OLD_LOWER, OLD_UPPER, BASE_DIGIT.split(''));
    })()
  },
  {
    name: 'Wide Text',
    styleKey: 'wide',
    map: buildMapFromArrays(
      '\uff41\uff42\uff43\uff44\uff45\uff46\uff47\uff48\uff49\uff4a\uff4b\uff4c\uff4d\uff4e\uff4f\uff50\uff51\uff52\uff53\uff54\uff55\uff56\uff57\uff58\uff59\uff5a',
      '\uff21\uff22\uff23\uff24\uff25\uff26\uff27\uff28\uff29\uff2a\uff2b\uff2c\uff2d\uff2e\uff2f\uff30\uff31\uff32\uff33\uff34\uff35\uff36\uff37\uff38\uff39\uff3a',
      '\uff10\uff11\uff12\uff13\uff14\uff15\uff16\uff17\uff18\uff19'
    )
  },
  {
    name: 'Sans-Serif',
    styleKey: 'sans',
    map: (() => {
      const SANS = '\ud835\udfce\ud835\udfcf\ud835\udfd0\ud835\udfd1\ud835\udfd2\ud835\udfd3\ud835\udfd4\ud835\udfd5\ud835\udfd6\ud835\udfd7\ud835\udfd8\ud835\udfd9\ud835\udfda\ud835\udfdb\ud835\udfdc\ud835\udfdd\ud835\udfde\ud835\udfdf\ud835\udfe0\ud835\udfe1\ud835\udfe2\ud835\udfe3\ud835\udfe4\ud835\udfe5\ud835\udfe6\ud835\udfe7';
      const SANS_UPPER = '\ud835\udfce\ud835\udfcf\ud835\udfd0\ud835\udfd1\ud835\udfd2\ud835\udfd3\ud835\udfd4\ud835\udfd5\ud835\udfd6\ud835\udfd7\ud835\udfd8\ud835\udfd9\ud835\udfda\ud835\udfdb\ud835\udfdc\ud835\udfdd\ud835\udfde\ud835\udfdf\ud835\udfe0\ud835\udfe1\ud835\udfe2\ud835\udfe3\ud835\udfe4\ud835\udfe5\ud835\udfe6\ud835\udfe7';
      return buildMapFromArrays(SANS, SANS_UPPER, BASE_DIGIT.split(''));
    })()
  },
* ============================================================
   Font Picker — Font Generator Engine
   15+ Unicode font style mappings, pure JS, no API needed
   ============================================================ */

// ---- Unicode Mapping Tables ----
// Each style maps a-z, A-Z, 0-9 to their fancy Unicode counterparts.
// Unmapped characters pass through as-is.

const BASE_LOWER = 'abcdefghijklmnopqrstuvwxyz';
const BASE_UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const BASE_DIGIT = '0123456789';

function buildMap(lowerMap, upperMap, digitMap) {
  const map = {};
  for (let i = 0; i < 26; i++) {
    if (i < lowerMap.length) map[BASE_LOWER[i]] = lowerMap[i];
    if (i < upperMap.length) map[BASE_UPPER[i]] = upperMap[i];
  }
  for (let i = 0; i < 10; i++) {
    if (i < digitMap.length) map[BASE_DIGIT[i]] = digitMap[i];
  }
  return map;
}

const FONT_STYLES = [
  // 1. Bold Serif (Mathematical Bold)
  {
    id: 'bold-serif',
    styleKey: 'bold_serif',
    map: buildMap(
      '\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C', // placeholder
      '\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C',
      '\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C\uD55C'
    )
  }
];

// Unicode Mathematical Alphanumeric Symbols Block
// Bold Serif (MATHEMATICAL BOLD): U+1D400 – U+1D419 (A-Z), U+1D41A – U+1D433 (a-z)
// Bold Sans: U+1D5D4 – U+1D5ED (A-Z), U+1D5EE – U+1D607 (a-z)
// Italic Serif: U+1D434 – U+1D44D (A-Z), U+1D44E – U+1D467 (a-z)
// Bold Italic: U+1D468 – U+1D481 (A-Z), U+1D482 – U+1D49B (a-z) — not in our list but nice
// Script (cursive): U+1D49C – U+1D4B5 (A-Z) partial, U+1D4B6 – U+1D4CF (a-z) partial — use full script
// Actually let me use the proper full script mapping
// Double-struck: U+1D538 – U+1D551 (A-Z), U+1D552 – U+1D56B (a-z)
// Monospace: U+1D670 – U+1D689 (A-Z), U+1D68A – U+1D6A3 (a-z)
// Sans-serif italic: U+1D608 – U+1D621 (A-Z), U+1D622 – U+1D63B (a-z)

// Let me define proper mappings using code points

// Helper to convert a range start + 26/10 chars into array of chars
function range(start, count) {
  return Array.from({ length: count }, (_, i) => String.fromCodePoint(start + i));
}

// --- Build all maps ---

// 1. Bold Serif (U+1D400 – U+1D433)
const boldSerifUpper = range(0x1D400, 26);
const boldSerifLower = range(0x1D41A, 26);
const boldSerifDigit = range(0x1D7CE, 10);

// 2. Bold Sans (U+1D5D4 – U+1D607)
const boldSansUpper = range(0x1D5D4, 26);
const boldSansLower = range(0x1D5EE, 26);
const boldSansDigit = range(0x1D7EC, 10); // actually 1D7EC – 1D7F5 for bold digits

// 3. Italic Serif (U+1D434 – U+1D467)
const italicUpper = range(0x1D434, 26);
const italicLower = range(0x1D44E, 26);
const italicDigit = BASE_DIGIT.split(''); // italic has no digits, pass through

// 4. Sans Italic (U+1D608 – U+1D63B)
const sansItalicUpper = range(0x1D608, 26);
const sansItalicLower = range(0x1D622, 26);
const sansItalicDigit = BASE_DIGIT.split('');

// 5. Cursive / Script (U+1D4E2 – U+1D4FB for upper, U+1D4B6 – U+1D4CF for lower)
// Actually let me use the full Mathematical Script range properly
// Script A: 1D49C, B: 212C (script B), C: 1D49E, D: 1D49F ... this is fragmented.
// Better approach: use the full Mathematical Script Small (1D4B6-1D4CF) and use 
// a complete hand-mapped approach.

// Let me use a comprehensive approach — hand-map each letter for styles that
// don't have contiguous ranges.

// --- Hand-crafted mappings for complex styles ---

// 5. Cursive (Mathematical Script) — using known complete mapping
const CURSIVE_LOWER = [
  '\uD835\uDCB6', // a
  '\uD835\uDCB7', // b
  '\uD835\uDCB8', // c
  '\uD835\uDCB9', // d
  '\uD835\uDCBA', // e
  '\uD835\uDCBB', // f
  '\uD835\uDCBC', // g
  '\uD835\uDCBD', // h
  '\uD835\uDCBE', // i
  '\uD835\uDCBF', // j
  '\uD835\uDCC0', // k
  '\uD835\uDCC1', // l
  '\uD835\uDCC2', // m
  '\uD835\uDCC3', // n
  '\uD835\uDCC4', // o
  '\uD835\uDCC5', // p
  '\uD835\uDCC6', // q
  '\uD835\uDCC7', // r
  '\uD835\uDCC8', // s
  '\uD835\uDCC9', // t
  '\uD835\uDCCA', // u
  '\uD835\uDCCB', // v
  '\uD835\uDCCC', // w
  '\uD835\uDCCD', // x
  '\uD835\uDCCE', // y
  '\uD835\uDCCF'  // z
];

const CURSIVE_UPPER = [
  '\uD835\uDCE2', // A (1D4E2)
  '\u212C',       // B (script B)
  '\uD835\uDCE4', // C (1D4E4)
  '\uD835\uDCE5', // D (1D4E5)
  '\u2130',       // E (script E)
  '\u2131',       // F (script F)
  '\uD835\uDCE8', // G (1D4E8)
  '\u210B',       // H (script H)
  '\u2110',       // I (script I)
  '\uD835\uDCEB', // J (1D4EB)
  '\uD835\uDCEC', // K (1D4EC)
  '\uD835\uDCED', // L (1D4ED)
  '\uD835\uDCEE', // M (1D4EE)
  '\uD835\uDCEF', // N (1D4EF)
  '\uD835\uDCF0', // O (1D4F0)
  '\uD835\uDCF1', // P (1D4F1)
  '\uD835\uDCF2', // Q (1D4F2)
  '\u2111',       // R (script R)
  '\uD835\uDCF4', // S (1D4F4)
  '\uD835\uDCF5', // T (1D4F5)
  '\uD835\uDCF6', // U (1D4F6)
  '\uD835\uDCF7', // V (1D4F7)
  '\uD835\uDCF8', // W (1D4F8)
  '\uD835\uDCF9', // X (1D4F9)
  '\uD835\uDCFA', // Y (1D4FA)
  '\uD835\uDCFB'  // Z (1D4FB)
];

// 6. Double-Struck (U+1D538 – U+1D551 upper, U+1D552 – U+1D56B lower)
const doubleUpper = [
  '\uD835\uDD38', // A
  '\uD835\uDD39', // B
  '\u2102',       // C (ℂ)
  '\uD835\uDD3B', // D
  '\uD835\uDD3C', // E
  '\uD835\uDD3D', // F
  '\uD835\uDD3E', // G
  '\u210D',       // H (ℍ)
  '\uD835\uDD40', // I
  '\uD835\uDD41', // J
  '\uD835\uDD42', // K
  '\uD835\uDD43', // L
  '\uD835\uDD44', // M
  '\u2115',       // N (ℕ)
  '\uD835\uDD46', // O
  '\u2119',       // P (ℙ)
  '\u211A',       // Q (ℚ)
  '\u211D',       // R (ℝ)
  '\uD835\uDD4A', // S
  '\uD835\uDD4B', // T
  '\uD835\uDD4C', // U
  '\uD835\uDD4D', // V
  '\uD835\uDD4E', // W
  '\uD835\uDD4F', // X
  '\uD835\uDD50', // Y
  '\u2124'        // Z (ℤ)
];
const doubleLower = range(0x1D552, 26);
const doubleDigit = range(0x1D7D8, 10);

// 7. Monospace (U+1D670 – U+1D6A3)
const monoUpper = range(0x1D670, 26);
const monoLower = range(0x1D68A, 26);
const monoDigit = range(0x1D7F6, 10); // actually 1D7F6-1D7FF

// 8. Bubble Negative (Enclosed Alphanumeric Supplement)
// These are the negative circled letters 🅐🅑🅒...
const bubbleNegUpper = [
  '\uD83C\uDD50', '\uD83C\uDD51', '\uD83C\uDD52', '\uD83C\uDD53',
  '\uD83C\uDD54', '\uD83C\uDD55', '\uD83C\uDD56', '\uD83C\uDD57',
  '\uD83C\uDD58', '\uD83C\uDD59', '\uD83C\uDD5A', '\uD83C\uDD5B',
  '\uD83C\uDD5C', '\uD83C\uDD5D', '\uD83C\uDD5E', '\uD83C\uDD5F',
  '\uD83C\uDD60', '\uD83C\uDD61', '\uD83C\uDD62', '\uD83C\uDD63',
  '\uD83C\uDD64', '\uD83C\uDD65', '\uD83C\uDD66', '\uD83C\uDD67',
  '\uD83C\uDD68', '\uD83C\uDD69'
];
const bubbleNegLower = [
  '\uD83C\uDD70', '\uD83C\uDD71', '\uD83C\uDD72', '\uD83C\uDD73',
  '\uD83C\uDD74', '\uD83C\uDD75', '\uD83C\uDD76', '\uD83C\uDD77',
  '\uD83C\uDD78', '\uD83C\uDD79', '\uD83C\uDD7A', '\uD83C\uDD7B',
  '\uD83C\uDD7C', '\uD83C\uDD7D', '\uD83C\uDD7E', '\uD83C\uDD7F',
  '\uD83C\uDD80', '\uD83C\uDD81', '\uD83C\uDD82', '\uD83C\uDD83',
  '\uD83C\uDD84', '\uD83C\uDD85', '\uD83C\uDD86', '\uD83C\uDD87',
  '\uD83C\uDD88', '\uD83C\uDD89'
]; // These are the negative circled lowercase letters
const bubbleNegDigit = range(0x1F150, 10); // 🅐-🅙 dingbat digits... actually no, let me use the proper ones.

// Negative circled digits: ➊➋➌... (U+278A - U+2793) or ⓿➀➁... 
// Let me use the Dingbat Negative Circled digits
const bubbleNegDigitArr = [
  '\u24FF', // ⓿
  '\u278A', // ➊
  '\u278B', // ➋
  '\u278C', // ➌
  '\u278D', // ➍
  '\u278E', // ➎
  '\u278F', // ➏
  '\u2790', // ➐
  '\u2791', // ➑
  '\u2792'  // ➒
];

// 9. Upside Down — full manual mapping
const UPSIDE_LOWER = [
  '\u0250', // a → ɐ
  '\u0071', // b → q
  '\u0254', // c → ɔ
  '\u0070', // d → p
  '\u01DD', // e → ǝ
  '\u025F', // f → ɟ
  '\u0183', // g → ƃ
  '\u0265', // h → ɥ
  '\u0131', // i → ı
  '\u027E', // j → ɾ
  '\u029E', // k → ʞ
  '\u05DF', // l → ן — using a different one
  '\u026F', // m → ɯ
  '\u0075', // n → u
  '\u006F', // o → o
  '\u0064', // p → d
  '\u0062', // q → b
  '\u0279', // r → ɹ
  '\u0073', // s → s
  '\u0287', // t → ʇ
  '\u028C', // u → ʌ
  '\u028D', // v → ʍ
  '\u028E', // w → ʎ
  '\x78',   // x → x
  '\u028C', // y → ʌ — actually use proper: ⅄
  '\u007A'  // z → z
];

// Let me fix the upside-down mapping more carefully
const UPSIDE_LOWER_FIXED = [
  '\u0250', // a → ɐ
  '\u0071', // b → q  
  '\u0254', // c → ɔ
  '\u0070', // d → p
  '\u01DD', // e → ǝ
  '\u025F', // f → ɟ
  '\u0183', // g → ƃ
  '\u0265', // h → ɥ
  '\u0131', // i → ı
  '\u027E', // j → ɾ
  '\u029E', // k → ʞ
  '\u0285', // l → ʅ (turned l)
  '\u026F', // m → ɯ
  '\u0075', // n → u
  '\u006F', // o → o
  '\u0064', // p → d
  '\u0062', // q → b
  '\u0279', // r → ɹ
  '\u0073', // s → s
  '\u0287', // t → ʇ
  '\u028C', // u → ʌ
  '\u028D', // v → ʍ
  '\u028E', // w → ʎ
  '\x78',   // x → x
  '\u028C', // y → also ʌ... let me use a better mapping
  '\u007A'  // z → z
];

// Better upside down — using more established text flipper mappings
// Actually let me be precise. Here's the standard text flipper:
const UPSIDE_UPPER = [
  '∀', // A
  'ᗺ', // B — or ⅄? Use ⅄ for B? No, lowercase.
  'Ɔ', // C
  'ᗡ', // D ⅅ? 
  'Ǝ', // E
  'Ⅎ', // F
  '⅁', // G
  'H',  // H
  'I',  // I
  'ſ',  // J
  'ʞ', // K
  '˥', // L
  'W',  // M
  'N',  // N
  'O',  // O
  'Ԁ', // P
  'Q',  // Q
  'R',  // R
  'S',  // S
  '┴', // T
  '∩', // U
  'Λ', // V
  'M',  // W
  'X',  // X
  'ʎ', // Y — actually ⅄
  'Z'   // Z
];

// Let me just use a well-known complete text flipper table.
// I'll build it properly:

const FLIP_LOWER = {
  'a': '\u0250', 'b': 'q', 'c': '\u0254', 'd': 'p', 'e': '\u01DD',
  'f': '\u025F', 'g': '\u0183', 'h': '\u0265', 'i': '\u0131', 'j': '\u027E',
  'k': '\u029E', 'l': '\u0285', 'm': '\u026F', 'n': 'u', 'o': 'o',
  'p': 'd', 'q': 'b', 'r': '\u0279', 's': 's', 't': '\u0287',
  'u': '\u028C', 'v': '\u028D', 'w': '\u028E', 'x': 'x', 'y': 'ʎ',
  'z': 'z'
};

const FLIP_UPPER = {
  'A': '\u2200', 'B': '\u0298', 'C': '\u0186', 'D': '\u15E1', 'E': '\u018E',
  'F': '\u2132', 'G': '\u2141', 'H': 'H', 'I': 'I', 'J': '\u017F',
  'K': '\u029E', 'L': '\u02E5', 'M': 'W', 'N': 'N', 'O': 'O',
  'P': '\u0500', 'Q': 'Q', 'R': 'R', 'S': 'S', 'T': '\u2534',
  'U': '\u2229', 'V': '\u039B', 'W': 'M', 'X': 'X', 'Y': '\u2144',
  'Z': 'Z'
};

const FLIP_DIGIT = {
  '0': '0', '1': '\u0196', '2': '\u0197', '3': '\u0198', '4': '\u01A0',
  '5': '\u01A1', '6': '9', '7': '\u01A3', '8': '8', '9': '6'
};

// 10. Fraktur (U+1D504 – U+1D51B upper, U+1D51C – U+1D537 lower)
const FRAKTUR_UPPER = [
  '\uD835\uDD04', // A
  '\uD835\uDD05', // B
  '\u212D',       // C (ℭ)
  '\uD835\uDD07', // D
  '\uD835\uDD08', // E
  '\uD835\uDD09', // F
  '\uD835\uDD0A', // G
  '\u210C',       // H (ℌ)
  '\u2111',       // I (ℑ)
  '\uD835\uDD0D', // J
  '\uD835\uDD0E', // K
  '\uD835\uDD0F', // L
  '\uD835\uDD10', // M
  '\uD835\uDD11', // N
  '\uD835\uDD12', // O
  '\uD835\uDD13', // P
  '\uD835\uDD14', // Q
  '\u211C',       // R (ℜ)
  '\uD835\uDD16', // S
  '\uD835\uDD17', // T
  '\uD835\uDD18', // U
  '\uD835\uDD19', // V
  '\uD835\uDD1A', // W
  '\uD835\uDD1B', // X
  '\uD835\uDD1C', // Y
  '\u2128'        // Z (ℨ)
];
const frakturLower = range(0x1D51C, 26);
const frakturDigit = BASE_DIGIT.split('');

// 11. Fraktur Bold (U+1D56C – U+1D59F)
const fraktBoldUpper = range(0x1D56C, 26);
const fraktBoldLower = range(0x1D586, 26);
const fraktBoldDigit = BASE_DIGIT.split('');

// 12. Squared (Enclosed Alphanumeric)
const SQUARED_UPPER = [
  '\uD83C\uDD30', '\uD83C\uDD31', '\uD83C\uDD32', '\uD83C\uDD33',
  '\uD83C\uDD34', '\uD83C\uDD35', '\uD83C\uDD36', '\uD83C\uDD37',
  '\uD83C\uDD38', '\uD83C\uDD39', '\uD83C\uDD3A', '\uD83C\uDD3B',
  '\uD83C\uDD3C', '\uD83C\uDD3D', '\uD83C\uDD3E', '\uD83C\uDD3F',
  '\uD83C\uDD40', '\uD83C\uDD41', '\uD83C\uDD42', '\uD83C\uDD43',
  '\uD83C\uDD44', '\uD83C\uDD45', '\uD83C\uDD46', '\uD83C\uDD47',
  '\uD83C\uDD48', '\uD83C\uDD49'
];
const SQUARED_LOWER = [
  '\uD83C\uDD50', '\uD83C\uDD51', '\uD83C\uDD52', '\uD83C\uDD53',
  '\uD83C\uDD54', '\uD83C\uDD55', '\uD83C\uDD56', '\uD83C\uDD57',
  '\uD83C\uDD58', '\uD83C\uDD59', '\uD83C\uDD5A', '\uD83C\uDD5B',
  '\uD83C\uDD5C', '\uD83C\uDD5D', '\uD83C\uDD5E', '\uD83C\uDD5F',
  '\uD83C\uDD60', '\uD83C\uDD61', '\uD83C\uDD62', '\uD83C\uDD63',
  '\uD83C\uDD64', '\uD83C\uDD65', '\uD83C\uDD66', '\uD83C\uDD67',
  '\uD83C\uDD68', '\uD83C\uDD69'
]; // These are actually the NEGATIVE CIRCLED ones... 
// For SQUARED we want: 🄰🄱🄲...
// Squared Latin Capital: U+1F130 - U+1F149
const SQUARED_UPPER_FIXED = range(0x1F130, 26);
// Squared lowercase aren't in Unicode, so we use the same as upper for lowercase
const SQUARED_LOWER_FIXED = range(0x1F130, 26);
// Squared digits: 0x1F150 - 0x1F159 🅐 through 🅙
const squaredDigit = range(0x1F150, 10);

// 13. Small Caps — using actual small caps from IPA Extensions
const SMALL_CAPS_LOWER = [
  '\u1D41', // a
  '\u1D47', // b
  '\u1D9C', // c
  '\u1D48', // d
  '\u1D43', // e
  '\u1DA0', // f
  '\u1D4D', // g
  '\u02B0', // h — using modifier
  '\u1D62', // i — subscript
  '\u2C7C', // j
  '\u1D4F', // k
  '\u02E1', // l
  '\u1D50', // m
  '\u1D44', // n — turned
  '\u1D52', // o
  '\u1D56', // p
  '\u1D57', // q
  '\u02B3', // r
  '\u1DA2', // s — turned
  '\u1D57', // t — wait
  '\u1D58', // u
  '\u1D5B', // v
  '\u02B7', // w
  '\u02E3', // x
  '\u02B8', // y
  '\u1DBB'  // z
];

// Let me use the actual superscript/modifier small caps approach
// Better: use small capitals from the Phonetic Extensions block
const SC_UPPER = [
  '\u1D00', // A
  '\u0299', // B
  '\u1D04', // C
  '\u1D05', // D
  '\u1D07', // E
  '\uA730', // F
  '\u0262', // G
  '\u029C', // H
  '\u026A', // I
  '\u1D0A', // J
  '\u1D0B', // K
  '\u029F', // L
  '\u1D0D', // M
  '\u0274', // N
  '\u1D0F', // O
  '\u1D18', // P
  '\uA7B7', // Q
  '\u0280', // R
  '\uA731', // S
  '\u1D1B', // T
  '\u1D1C', // U
  '\u1D20', // V
  '\u1D21', // W
  '\u02E3', // X — actually not small cap
  '\u028F', // Y
  '\u1D22'  // Z
];
const SC_LOWER = SMALL_CAPS_LOWER;
const scDigit = BASE_DIGIT.split('');

// 14. SpongeBob (alternating caps) — algorithmic, no table needed

// 15. Bubble Style (BUBBLE) — using fullwidth or circled 
const BUBBLE_LOWER = [
  '\u24D0', '\u24D1', '\u24D2', '\u24D3', '\u24D4',
  '\u24D5', '\u24D6', '\u24D7', '\u24D8', '\u24D9',
  '\u24DA', '\u24DB', '\u24DC', '\u24DD', '\u24DE',
  '\u24DF', '\u24E0', '\u24E1', '\u24E2', '\u24E3',
  '\u24E4', '\u24E5', '\u24E6', '\u24E7', '\u24E8',
  '\u24E9'
];
const BUBBLE_UPPER = [
  '\u24B6', '\u24B7', '\u24B8', '\u24B9', '\u24BA',
  '\u24BB', '\u24BC', '\u24BD', '\u24BE', '\u24BF',
  '\u24C0', '\u24C1', '\u24C2', '\u24C3', '\u24C4',
  '\u24C5', '\u24C6', '\u24C7', '\u24C8', '\u24C9',
  '\u24CA', '\u24CB', '\u24CC', '\u24CD', '\u24CE',
  '\u24CF'
];
const BUBBLE_DIGIT = [
  '\u24EA', // 0
  '\u2460', // 1
  '\u2461', // 2
  '\u2462', // 3
  '\u2463', // 4
  '\u2464', // 5
  '\u2465', // 6
  '\u2466', // 7
  '\u2467', // 8
  '\u2468'  // 9
];

// ---- Build all style objects ----

function buildMapFromArrays(lowerArr, upperArr, digitArr) {
  const map = {};
  for (let i = 0; i < 26; i++) {
    if (i < lowerArr.length) map[BASE_LOWER[i]] = lowerArr[i];
    if (i < upperArr.length) map[BASE_UPPER[i]] = upperArr[i];
  }
  for (let i = 0; i < 10; i++) {
    if (i < digitArr.length) map[BASE_DIGIT[i]] = digitArr[i];
  }
  return map;
}

function buildMapFromObj(lowerObj, upperObj, digitObj) {
  // For styles like upside-down that use object mappings
  const map = {};
  for (const [k, v] of Object.entries(lowerObj)) map[k] = v;
  for (const [k, v] of Object.entries(upperObj)) map[k] = v;
  for (const [k, v] of Object.entries(digitObj || {})) map[k] = v;
  return map;
}

const STYLES_CONFIG = [
  {
    id: 'bold-serif',
    styleKey: 'bold_serif',
    map: buildMapFromArrays(boldSerifLower, boldSerifUpper, boldSerifDigit)
  },
  {
    id: 'bold-sans',
    styleKey: 'bold_sans',
    map: buildMapFromArrays(boldSansLower, boldSansUpper, boldSansDigit)
  },
  {
    id: 'italic-serif',
    styleKey: 'italic_serif',
    map: buildMapFromArrays(italicLower, italicUpper, italicDigit)
  },
  {
    id: 'sans-italic',
    styleKey: 'sans_italic',
    map: buildMapFromArrays(sansItalicLower, sansItalicUpper, sansItalicDigit)
  },
  {
    id: 'cursive',
    styleKey: 'cursive',
    map: buildMapFromArrays(CURSIVE_LOWER, CURSIVE_UPPER, BASE_DIGIT.split(''))
  },
  {
    id: 'double-struck',
    styleKey: 'double_struck',
    map: (() => {
      const m = buildMapFromArrays(doubleLower, doubleUpper, doubleDigit);
      return m;
    })()
  },
  {
    id: 'monospace',
    styleKey: 'monospace',
    map: buildMapFromArrays(monoLower, monoUpper, monoDigit)
  },
  {
    id: 'bubble-negative',
    styleKey: 'bubble_negative',
    map: buildMapFromArrays(bubbleNegLower, bubbleNegUpper, bubbleNegDigitArr)
  },
  {
    id: 'upside-down',
    styleKey: 'upside_down',
    map: buildMapFromObj(FLIP_LOWER, FLIP_UPPER, FLIP_DIGIT)
  },
  {
    id: 'fraktur',
    styleKey: 'fraktur',
    map: buildMapFromArrays(frakturLower, FRAKTUR_UPPER, BASE_DIGIT.split(''))
  },
  {
    id: 'fraktur-bold',
    styleKey: 'fraktur_bold',
    map: buildMapFromArrays(fraktBoldLower, fraktBoldUpper, BASE_DIGIT.split(''))
  },
  {
    id: 'squared',
    styleKey: 'squared',
    map: buildMapFromArrays(SQUARED_LOWER_FIXED, SQUARED_UPPER_FIXED, squaredDigit)
  },
  {
    id: 'small-caps',
    styleKey: 'small_caps',
    map: buildMapFromArrays(SC_LOWER, SC_UPPER, BASE_DIGIT.split(''))
  },
  {
    id: 'spongebob',
    styleKey: 'spongebob',
    map: null // handled specially
  },
  {
    id: 'bubble-style',
    styleKey: 'bubble_style',
    map: buildMapFromArrays(BUBBLE_LOWER, BUBBLE_UPPER, BUBBLE_DIGIT)
  }
];

// ---- Conversion Functions ----

function convertText(text, styleMap) {
  if (!text) return '';
  let result = '';
  for (const ch of text) {
    result += styleMap[ch] || ch;
  }
  return result;
}

function spongebobCase(text) {
  // Alternating caps starting with lowercase
  if (!text) return '';
  let result = '';
  let upper = false; // start lowercase
  for (const ch of text) {
    if (/[a-zA-Z]/.test(ch)) {
      result += upper ? ch.toUpperCase() : ch.toLowerCase();
      upper = !upper;
    } else {
      result += ch;
    }
  }
  return result;
}

function generateAllStyles(text) {
  const results = [];
  for (const style of STYLES_CONFIG) {
    let converted;
    if (style.id === 'spongebob') {
      converted = spongebobCase(text);
    } else {
      converted = convertText(text, style.map);
    }
    results.push({
      id: style.id,
      styleKey: style.styleKey,
      text: converted
    });
  }
  return results;
}

// ---- Clipboard ----

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      document.body.removeChild(ta);
      return true;
    } catch {
      document.body.removeChild(ta);
      return false;
    }
  }
}

// ---- Toast ----

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._hideTimeout);
  toast._hideTimeout = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ---- Render ----

function renderFontGrid(text) {
  const grid = document.getElementById('font-grid');
  if (!grid) return;

  const styles = generateAllStyles(text);
  
  grid.innerHTML = '';
  
  if (!text || text.trim() === '') {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'font-card';
    emptyMsg.style.gridColumn = '1 / -1';
    emptyMsg.style.cursor = 'default';
    emptyMsg.innerHTML = `
      <div class="font-card-preview empty" data-i18n="no_text" id="empty-msg">
        ${t('no_text')}
      </div>
    `;
    emptyMsg.querySelector('.font-card-preview').dataset.i18n = 'no_text';
    grid.appendChild(emptyMsg);
    return;
  }

  for (const style of styles) {
    const card = document.createElement('div');
    card.className = 'font-card';
    card.setAttribute('data-style-id', style.id);
    card.setAttribute('title', t('click_to_copy'));

    const label = t(`styles.${style.styleKey}`);

    card.innerHTML = `
      <div class="font-card-header">
        <span class="font-card-label">${label}</span>
        <span class="copy-badge" id="badge-${style.id}">${t('copied')}</span>
      </div>
      <div class="font-card-preview">${style.text || ''}</div>
    `;

    card.addEventListener('click', async () => {
      if (!style.text) return;
      const ok = await copyToClipboard(style.text);
      if (ok) {
        const badge = card.querySelector('.copy-badge');
        badge.classList.add('visible');
        setTimeout(() => badge.classList.remove('visible'), 1500);
        showToast(t('copied_to_clipboard'));
      }
    });

    grid.appendChild(card);
  }
}

// ---- Init ----

function initFontGenerator() {
  const input = document.getElementById('text-input');
  const clearBtn = document.getElementById('clear-btn');
  const copyAllBtn = document.getElementById('copy-all-btn');
  const charCount = document.getElementById('char-count');

  if (!input) return;

  function update() {
    const text = input.value;
    if (charCount) {
      charCount.textContent = `${text.length} ${t('chars')}`;
    }
    renderFontGrid(text);
  }

  input.addEventListener('input', update);

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.focus();
      update();
    });
  }

  if (copyAllBtn) {
    copyAllBtn.addEventListener('click', async () => {
      const text = input.value;
      if (!text) return;
      const styles = generateAllStyles(text);
      const allText = styles
        .filter(s => s.text)
        .map(s => `${t('styles.' + s.styleKey)}:\n${s.text}`)
        .join('\n\n');
      const ok = await copyToClipboard(allText);
      if (ok) {
        showToast(t('copied_all'));
      }
    });
  }

  // Re-render labels on language change
  document.addEventListener('langchange', () => {
    update();
  });

  // Initial render
  update();
}

document.addEventListener('DOMContentLoaded', initFontGenerator);
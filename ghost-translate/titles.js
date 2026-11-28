const TITLE_FIELDS = ['title', 'meta_title', 'og_title', 'twitter_title'];
// English words that stay capitalized even when their Spanish counterpart is lowercase.
const ALWAYS = new Set(['I', 'English', 'Spanish']);

// DeepL capitalizes English headlines word by word; a word keeps its capital only when the Spanish source has it too.
function sentenceCase(text, source) {
  if (!text) return text;
  const proper = new Set((String(source || '').match(/\p{Lu}[\p{Ll}\p{M}]+/gu) || []).map((w) => w.toLowerCase()));
  let start = true;
  return String(text).replace(/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*|[.!?]+/gu, (w) => {
    if (/^[.!?]+$/.test(w)) { start = true; return w; }
    const first = start;
    start = false;
    if (first || ALWAYS.has(w) || !/^\p{Lu}[\p{Ll}\p{M}'’]+$/u.test(w) || proper.has(w.toLowerCase())) return w;
    return w.toLowerCase();
  });
}

// Hand edits made on the English site are left as they are.
function titleFixes(fields, source, kept) {
  const out = {};
  for (const k of TITLE_FIELDS) if (fields[k] && !(kept[k] && kept[k].kept)) out[k] = sentenceCase(fields[k], source[k] || source.title);
  return out;
}
Object.assign(module.exports, { sentenceCase, titleFixes, TITLE_FIELDS }); // export

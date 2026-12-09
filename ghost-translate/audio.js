const START = '<div class="kg-card kg-audio-card"';

// Ghost renders an audio card as one top-level div, so balanced div counting finds where it ends.
function audioCard(html) {
  const from = String(html || '').indexOf(START);
  if (from < 0) return null;
  const re = /<(\/?)div\b[^>]*>/g;
  re.lastIndex = from;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return html.slice(from, re.lastIndex);
  }
  return null;
}

// The English site narrates its own text, so a Spanish card never crosses over and the English one survives every rewrite.
function keepOwnAudio(html, enHtml) {
  let out = String(html || '');
  for (let card = audioCard(out); card; card = audioCard(out)) out = out.split(card).join('');
  const ours = audioCard(enHtml);
  return (ours ? ours + '\n' : '') + out.replace(/^\s+/, '');
}
Object.assign(module.exports, { audioCard, keepOwnAudio }); // export

// lib: titles
const ctx = $('Context').first().json;
const src = $('Fetch Source').first().json[ctx.type][0];
const enRes = $('Get English').first().json;
const en = enRes && enRes[ctx.type] && enRes[ctx.type][0] ? enRes[ctx.type][0] : null;
const fixes = titleFixes($('Finish Translation').first().json.fields, src, $('Prepare Translation').first().json.prepared.fields);
// Fixing the casing changes no translation, so it needs its own reason to write.
return [{ json: { changed: Boolean(en) && Object.entries(fixes).some(([k, v]) => (en[k] || '') !== v) } }];

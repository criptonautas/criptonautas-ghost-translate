// lib: titles
const ctx = $('Context').first().json;
const src = $('Fetch Source').first().json[ctx.type][0];
const json = $input.first().json;
const body = json.body[ctx.type][0];
Object.assign(body, titleFixes(body, src, $('Prepare Translation').first().json.prepared.fields));
return [{ json }];

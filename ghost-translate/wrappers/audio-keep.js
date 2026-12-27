// lib: audio
const ctx = $('Context').first().json;
const enRes = $('Get English').first().json;
const en = enRes && enRes[ctx.type] && enRes[ctx.type][0] ? enRes[ctx.type][0] : null;
const json = $input.first().json;
const body = json.body[ctx.type][0];
body.html = keepOwnAudio(body.html, en && en.html);
return [{ json }];

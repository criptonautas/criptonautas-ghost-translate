const test = require('node:test');
const assert = require('node:assert/strict');
const t = require('./titles');
const { emit } = require('./emit-node');

test('sentenceCase undoes headline capitals but keeps names from the source', () => {
  assert.equal(t.sentenceCase('[1/3] What Is a Wallet and Why Should We Keep Our Keys Safe?', '[1/3] ¿Qué es una wallet y por qué cuidar nuestras llaves?'), '[1/3] What is a wallet and why should we keep our keys safe?');
  assert.equal(t.sentenceCase('Why We Trade Gold Instead of Saving It (PAXG)', 'Por qué tradeamos oro en lugar de ahorrarlo (PAXG)'), 'Why we trade gold instead of saving it (PAXG)');
  assert.equal(t.sentenceCase('How to Use Tor and Browse Privately', 'Cómo usar Tor y navegar en privado'), 'How to use Tor and browse privately');
  assert.equal(t.sentenceCase('What Is AI? How I Use It in English', 'Qué es la IA'), 'What is AI? How I use it in English');
  assert.equal(t.sentenceCase("Why We Don't Use Social Media", 'Por qué no usamos redes'), "Why we don't use social media");
  assert.equal(t.sentenceCase('Self-Custody With Monero', 'Autocustodia con Monero'), 'Self-custody with Monero');
  assert.equal(t.sentenceCase('', 'x'), '');
});

test('titleFixes leaves hand edits and other fields alone', () => {
  const fields = { title: 'The Big Title', og_title: 'The Big Title', custom_excerpt: 'Some Text Here' };
  assert.deepEqual(t.titleFixes(fields, { title: 'El gran título' }, { og_title: { kept: true } }), { title: 'The big title' });
});

test('the title nodes run as emitted', () => {
  const nodes = {
    Context: { type: 'posts' }, 'Fetch Source': { posts: [{ title: 'Qué es Monero' }] },
    'Get English': { posts: [{ title: 'What Is Monero' }] },
    'Finish Translation': { fields: { title: 'What Is Monero' } },
    'Prepare Translation': { prepared: { fields: { title: { kept: false } } } },
  };
  const $ = (n) => ({ first: () => ({ json: nodes[n] }) });
  const run = (name, input) => new Function('$', '$input', 'module', emit(name))($, { first: () => ({ json: input }) }, { exports: {} })[0].json;
  assert.equal(run('titles-check').changed, true);
  assert.equal(run('titles-apply', { body: { posts: [{ title: 'What Is Monero' }] } }).body.posts[0].title, 'What is Monero');
});

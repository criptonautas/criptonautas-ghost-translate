const test = require('node:test');
const assert = require('node:assert/strict');
const a = require('./audio');
const { emit } = require('./emit-node');

const card = (src) => '<div class="kg-card kg-audio-card"><img src=""><div class="kg-audio-thumbnail placeholder"><svg></svg></div><div class="kg-audio-player-container"><audio src="' + src + '"></audio><div class="kg-audio-title">t</div><div class="kg-audio-player"><button></button></div></div></div>';

test('audioCard returns the whole nested card and nothing after it', () => {
  assert.equal(a.audioCard(card('es.mp3') + '<p>Hola</p>'), card('es.mp3'));
  assert.equal(a.audioCard('<p>none</p>'), null);
  assert.equal(a.audioCard(''), null);
});

test('keepOwnAudio swaps the Spanish card for the English one, drops it, or keeps the English one', () => {
  assert.equal(a.keepOwnAudio(card('es.mp3') + '\n<p>Hi</p>', card('en.mp3') + '<p>Old</p>'), card('en.mp3') + '\n<p>Hi</p>');
  assert.equal(a.keepOwnAudio(card('es.mp3') + '\n<p>Hi</p>', '<p>Old</p>'), '<p>Hi</p>');
  assert.equal(a.keepOwnAudio('<p>Hi</p>', card('en.mp3')), card('en.mp3') + '\n<p>Hi</p>');
  assert.equal(a.keepOwnAudio('<p>Hi</p>', null), '<p>Hi</p>');
});

test('the audio node runs as emitted', () => {
  const nodes = { Context: { type: 'posts' }, 'Get English': { posts: [{ html: card('en.mp3') }] } };
  const $ = (n) => ({ first: () => ({ json: nodes[n] }) });
  const out = new Function('$', '$input', 'module', emit('audio-keep'))($, { first: () => ({ json: { body: { posts: [{ html: card('es.mp3') + '\n<p>x</p>' }] } } }) }, { exports: {} })[0].json;
  assert.equal(out.body.posts[0].html, card('en.mp3') + '\n<p>x</p>');
});

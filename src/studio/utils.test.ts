import test from 'node:test';
import assert from 'node:assert/strict';
import {
  fmt,
  tcs,
  parseTime,
  safeName,
  isHex,
  validPal,
  normPal,
  nearAsp,
  aspL,
  lvlOf,
  vlq,
  PAL,
} from './utils';

test('fmt formats seconds as m:ss', () => {
  assert.equal(fmt(0), '0:00');
  assert.equal(fmt(65), '1:05');
  assert.equal(fmt(-4), '0:00');
});

test('tcs formats timecodes at 30 fps', () => {
  assert.equal(tcs(0), '0:00:00');
  assert.equal(tcs(61.5), '1:01:15');
  assert.equal(tcs(125.1), '2:05:03');
});

test('parseTime handles mm:ss, mm:ss:ff, and raw seconds', () => {
  assert.equal(parseTime('1:30'), 90);
  assert.equal(parseTime('1:01:15'), 61.5);
  assert.equal(parseTime('83.5'), 83.5);
  assert.equal(parseTime(''), null);
  assert.equal(parseTime('bad'), null);
  assert.equal(parseTime('-5'), null);
});

test('safeName strips unsafe punctuation and keeps fallback', () => {
  assert.equal(safeName('My Beat / #1!!', 'beat'), 'My Beat  1');
  assert.equal(safeName('***', 'fallback'), 'fallback');
  assert.equal(safeName('بیت جدید', 'beat'), 'بیت جدید');
});

test('palette helpers validate and normalize palettes', () => {
  assert.equal(isHex('#a1b2c3'), true);
  assert.equal(isHex('#fff'), false);
  assert.equal(validPal('aero'), true);
  assert.equal(validPal('missing'), false);
  assert.equal(normPal('metro').a, PAL.metro.a);
  assert.equal(normPal({ bg: '#111111', a: '#222222', b: '#333333', d: '#444444', ink: '#555555', card: 'invalid', op: 5 }).card, '255,255,255');
  assert.equal(normPal({ bg: '#111111', a: '#222222', b: '#333333', d: '#444444', ink: '#555555', op: 5 }).op, 1);
  assert.equal(normPal(null).bg, PAL.pink.bg);
});

test('aspect ratio helpers classify standard video formats', () => {
  assert.equal(nearAsp(16 / 9), '1.7778');
  assert.equal(aspL(16 / 9), '9:16');
  assert.equal(nearAsp(1.25), '1.25');
  assert.equal(aspL(1.25), '4:5');
  assert.equal(nearAsp(1), '1');
  assert.equal(aspL(1), '1:1');
  assert.equal(nearAsp(9 / 16), '0.5625');
  assert.equal(aspL(9 / 16), '16:9');
});

test('lvlOf computes H.264 level accurately', () => {
  assert.equal(lvlOf(1080, 1920, 30), 40);
  assert.equal(lvlOf(1080, 1920, 60), 50);
  assert.equal(lvlOf(1440, 2560, 60), 51);
  assert.equal(lvlOf(2160, 3840, 30), 51);
  assert.equal(lvlOf(2160, 3840, 60), 52);
});

test('vlq encodes MIDI variable-length quantities', () => {
  assert.deepEqual(vlq(0), [0x00]);
  assert.deepEqual(vlq(127), [0x7f]);
  assert.deepEqual(vlq(128), [0x81, 0x00]);
  assert.deepEqual(vlq(0x001fffff), [0xff, 0xff, 0x7f]);
  assert.deepEqual(vlq(0x00200000), [0x81, 0x80, 0x80, 0x00]);
});

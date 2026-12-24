import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/site.css', import.meta.url), 'utf8');
const token = (name) => css.match(new RegExp(`--${name}: #(\\w{6});`))[1];
function luminance(hex) {
  const rgb = hex.match(/../g).map((channel) => parseInt(channel, 16) / 255)
    .map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

test('bento body-text palette meets WCAG AA contrast', () => {
  for (const [foreground, background] of [['cream', 'brown'], ['ink', 'orange'], ['ink', 'cream'], ['ink', 'mint'], ['cream', 'night'], ['mint', 'night'], ['paper', 'night'], ['mute', 'night']]) {
    const [dark, light] = [luminance(token(foreground)), luminance(token(background))].sort((a, b) => a - b);
    const ratio = (light + 0.05) / (dark + 0.05);
    assert.ok(ratio >= 4.5, `${foreground}/${background}: ${ratio.toFixed(2)}:1 must reach 4.5:1`);
  }
});

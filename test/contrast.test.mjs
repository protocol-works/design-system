import assert from "node:assert/strict";
import test from "node:test";

function rgb(hex) {
  return [1, 3, 5].map((index) =>
    Number.parseInt(hex.slice(index, index + 2), 16),
  );
}

function composite(foreground, background, alpha) {
  return foreground.map(
    (channel, index) => channel * alpha + background[index] * (1 - alpha),
  );
}

function luminance(color) {
  const linear = color.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrast(foreground, background) {
  const values = [luminance(foreground), luminance(background)].sort(
    (a, b) => b - a,
  );
  return (values[0] + 0.05) / (values[1] + 0.05);
}

test("general foreground, muted text, and accent meet normal-text AA", () => {
  const lightBackground = rgb("#fafaf5");
  const lightForeground = rgb("#1a1814");
  const darkBackground = rgb("#0e0c0a");
  const darkForeground = rgb("#f1ece1");

  const cases = [
    ["light foreground", lightForeground, lightBackground],
    [
      "light muted",
      composite(lightForeground, lightBackground, 0.65),
      lightBackground,
    ],
    ["light accent", rgb("#8b3838"), lightBackground],
    ["dark foreground", darkForeground, darkBackground],
    [
      "dark muted",
      composite(darkForeground, darkBackground, 0.62),
      darkBackground,
    ],
    ["dark accent", rgb("#c06a6a"), darkBackground],
  ];

  for (const [name, foreground, background] of cases) {
    assert.ok(
      contrast(foreground, background) >= 4.5,
      `${name} must have at least 4.5:1 contrast`,
    );
  }
});

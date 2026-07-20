import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compile } from "tailwindcss";

const [tokensCss, tailwindCss, packageJson] = await Promise.all([
  readFile(new URL("../tokens.css", import.meta.url), "utf8"),
  readFile(new URL("../tailwind.css", import.meta.url), "utf8"),
  readFile(new URL("../package.json", import.meta.url), "utf8").then(
    JSON.parse,
  ),
]);

test("publishes the supported CSS entry points", () => {
  assert.deepEqual(packageJson.exports, {
    ".": "./index.css",
    "./fonts.css": "./fonts.css",
    "./tokens.css": "./tokens.css",
    "./tailwind.css": "./tailwind.css",
    "./package.json": "./package.json",
  });
});

test("defines every referenced namespaced token", () => {
  const definitions = new Set(
    [...tokensCss.matchAll(/(--pw-[a-z0-9-]+)\s*:/g)].map((match) => match[1]),
  );
  const references = new Set(
    [...`${tokensCss}\n${tailwindCss}`.matchAll(/var\((--pw-[a-z0-9-]+)/g)].map(
      (match) => match[1],
    ),
  );

  assert.deepEqual(
    [...references].filter((token) => !definitions.has(token)),
    [],
  );
});

test("keeps light and dark themes explicit", () => {
  assert.match(tokensCss, /:root\[data-theme="light"\]/);
  assert.match(tokensCss, /:root\[data-theme="dark"\]/);
  assert.match(tokensCss, /--pw-palette-night:\s*#0e0c0a/);
  assert.match(tokensCss, /--pw-palette-cream:\s*#f1ece1/);
  assert.match(tokensCss, /--pw-color-accent:\s*#c06a6a/);
});

test("defines the semantic reveal motion curve", () => {
  assert.match(
    tokensCss,
    /--pw-ease-reveal:\s*cubic-bezier\(0\.16, 1, 0\.3, 1\)/,
  );
});

test("generates the public Tailwind utility vocabulary", async () => {
  const compiler = await compile(`${tailwindCss}\n@tailwind utilities;`);
  const output = compiler.build([
    "bg-background",
    "text-brand-signal",
    "text-foreground-muted",
    "text-signal",
    "border-rule",
    "bg-accent-clay",
    "font-sans",
    "text-body",
    "leading-body",
    "rounded-tight",
    "border-hairline",
    "duration-quick",
    "ease-edit",
    "ease-reveal",
    "size-hit-target",
    "size-control-compact",
    "size-control-default",
    "size-icon-sm",
    "aspect-hero",
  ]);

  for (const className of [
    "bg-background",
    "text-brand-signal",
    "text-foreground-muted",
    "text-signal",
    "border-rule",
    "bg-accent-clay",
    "font-sans",
    "text-body",
    "leading-body",
    "rounded-tight",
    "border-hairline",
    "duration-quick",
    "ease-edit",
    "ease-reveal",
    "size-hit-target",
    "size-control-compact",
    "size-control-default",
    "size-icon-sm",
    "aspect-hero",
  ]) {
    assert.match(
      output,
      new RegExp(`\\.${className.replaceAll("-", "\\-")}\\s*\\{`),
    );
  }

  assert.match(
    output,
    /\.text-signal\s*\{[^}]*font-size:\s*var\(--pw-text-signal\)/,
  );
  assert.doesNotMatch(
    output,
    /\.text-signal\s*\{[^}]*color:\s*var\(--pw-color-signal\)/,
  );
  assert.match(
    output,
    /\.text-brand-signal\s*\{[^}]*color:\s*var\(--pw-color-signal\)/,
  );
});

import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const packageDirectory = new URL("../", import.meta.url);
const sourceDirectory = new URL("../src/", import.meta.url);
const packageJson = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);

const componentSubpaths = [
  "body",
  "button",
  "caption",
  "card",
  "checkbox",
  "cluster",
  "code",
  "display",
  "divider",
  "empty-state",
  "field",
  "grid",
  "heading",
  "icon-button",
  "input",
  "lead",
  "list",
  "modal",
  "note",
  "number-field",
  "popover",
  "quote",
  "section",
  "section-header",
  "segmented-control",
  "signal",
  "skip-link",
  "slider",
  "spinner",
  "stack",
  "status",
  "surface",
  "switch",
  "tag",
  "textarea",
  "tooltip",
  "visually-hidden",
  "wordmark",
];

async function sourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const url = new URL(
        `${entry.name}${entry.isDirectory() ? "/" : ""}`,
        directory,
      );
      return entry.isDirectory() ? sourceFiles(url) : [url];
    }),
  );
  return files.flat();
}

test("publishes direct component subpaths without a JavaScript barrel", () => {
  assert.equal(packageJson.exports["."], undefined);
  assert.deepEqual(
    componentSubpaths,
    Object.keys(packageJson.exports)
      .filter(
        (subpath) =>
          subpath !== "./tailwind.css" && subpath !== "./package.json",
      )
      .map((subpath) => subpath.slice(2))
      .sort(),
  );

  for (const subpath of componentSubpaths) {
    const contract = packageJson.exports[`./${subpath}`];
    assert.match(contract.import, /^\.\/dist\/.+\.js$/);
    assert.match(contract.types, /^\.\/dist\/.+\.d\.ts$/);
  }
});

test("registers compiled package sources with Tailwind v4", async () => {
  const tailwind = await readFile(
    new URL("tailwind.css", packageDirectory),
    "utf8",
  );
  assert.match(tailwind, /@source "\.\/dist";/);
  assert.match(tailwind, /\.pw-surface-light/);
  assert.match(tailwind, /\.pw-surface-dark/);
  assert.match(tailwind, /\.pw-surface-accent/);
  assert.match(tailwind, /\.pw-surface-signal/);
});

test("keeps shared components independent from product runtimes and raw palette values", async () => {
  const files = (await sourceFiles(sourceDirectory)).filter((url) =>
    /\.(ts|tsx)$/.test(url.pathname),
  );
  const source = (
    await Promise.all(files.map((url) => readFile(url, "utf8")))
  ).join("\n");

  assert.doesNotMatch(source, /(?:from|import)\s+["'](?:next|@tauri-apps)\//);
  assert.doesNotMatch(source, /#[\da-f]{3,8}\b/i);
  assert.doesNotMatch(
    source,
    /(?:bg|border|fill|outline|ring|stroke|text)-(?:black|white|zinc|gray|slate|neutral|stone|red|orange|amber|yellow|green|blue|indigo|violet|purple|pink)(?:-|\/|\b)/,
  );
});

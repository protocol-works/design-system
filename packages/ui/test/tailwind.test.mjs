import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const testDirectory = dirname(fileURLToPath(import.meta.url));

test("Tailwind discovers utilities used by the installed component package", () => {
  const outputDirectory = mkdtempSync(join(tmpdir(), "protocol-works-ui-"));
  const outputPath = join(outputDirectory, "consumer.css");

  try {
    execFileSync(
      "tailwindcss",
      ["--input", join(testDirectory, "consumer.css"), "--output", outputPath],
      { stdio: "pipe" },
    );

    const output = readFileSync(outputPath, "utf8");

    assert.match(output, /\.pw-surface-dark/);
    assert.match(output, /\.font-display/);
    assert.match(output, /\.border-state-error/);
    assert.match(output, /\.text-caption/);
    assert.match(
      output,
      /\.text-signal\s*\{[^}]*font-size:\s*var\(--pw-text-signal\)/,
    );
    assert.doesNotMatch(
      output,
      /\.text-signal\s*\{[^}]*color:\s*var\(--pw-color-signal\)/,
    );
    assert.match(output, /\.min-h-control-compact/);
    assert.match(output, /\.w-control-compact/);
    assert.match(output, /var\(--pw-width-narrow\)/);
  } finally {
    rmSync(outputDirectory, { force: true, recursive: true });
  }
});

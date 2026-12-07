import assert from "node:assert/strict";
import test from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Body } from "../dist/components/typography/Body.js";
import { Caption } from "../dist/components/typography/Caption.js";
import { Code } from "../dist/components/typography/Code.js";
import { Display } from "../dist/components/typography/Display.js";
import { Heading } from "../dist/components/typography/Heading.js";
import { Lead } from "../dist/components/typography/Lead.js";
import { Signal } from "../dist/components/typography/Signal.js";
import { Button } from "../dist/components/Button.js";
import { Card } from "../dist/components/Card.js";
import { Checkbox } from "../dist/components/Checkbox.js";
import { Cluster } from "../dist/components/Cluster.js";
import { Divider } from "../dist/components/Divider.js";
import { EmptyState } from "../dist/components/EmptyState.js";
import { Field } from "../dist/components/Field.js";
import { Grid } from "../dist/components/Grid.js";
import { IconButton } from "../dist/components/IconButton.js";
import { Input } from "../dist/components/Input.js";
import { List, ListItem } from "../dist/components/List.js";
import { Modal } from "../dist/components/Modal.js";
import { Note } from "../dist/components/Note.js";
import { NumberField } from "../dist/components/NumberField.js";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../dist/components/Popover.js";
import { Quote } from "../dist/components/Quote.js";
import { Section } from "../dist/components/Section.js";
import { SectionHeader } from "../dist/components/SectionHeader.js";
import { SegmentedControl } from "../dist/components/SegmentedControl.js";
import { SkipLink } from "../dist/components/SkipLink.js";
import { Slider } from "../dist/components/Slider.js";
import { Spinner } from "../dist/components/Spinner.js";
import { Stack } from "../dist/components/Stack.js";
import { Status } from "../dist/components/Status.js";
import { Surface } from "../dist/components/Surface.js";
import { Switch } from "../dist/components/Switch.js";
import { Tag } from "../dist/components/Tag.js";
import { Textarea } from "../dist/components/Textarea.js";
import { Tooltip, TooltipProvider } from "../dist/components/Tooltip.js";
import { VisuallyHidden } from "../dist/components/VisuallyHidden.js";
import { Wordmark } from "../dist/components/Wordmark.js";

function gallery(theme) {
  const noop = () => {};
  return h(
    "div",
    { "data-theme": theme },
    h(SkipLink, null),
    h(
      Section,
      null,
      h(
        Stack,
        null,
        h(Display, null, "Protocol works"),
        h(Heading, { level: 2 }, "Shared primitives"),
        h(Lead, null, "Established across products."),
        h(Body, null, "Body"),
        h(Caption, null, "Caption"),
        h(Signal, null, "SIGNAL"),
        h(Code, null, "code"),
        h(
          Cluster,
          null,
          h(Button, { variant: "primary" }, "Primary"),
          h(Button, { variant: "outline" }, "Outline"),
          h(Button, { variant: "ghost" }, "Ghost"),
          h(Button, { variant: "outline", size: "sm" }, "Compact"),
          h(
            IconButton,
            { "aria-label": "Close", size: "sm" },
            h("span", { "aria-hidden": true }, "×"),
          ),
        ),
        h(SectionHeader, {
          title: "Controls",
          description: "Portable interaction primitives.",
        }),
        h(
          Grid,
          { cols: 2 },
          h(Card, null, "Flat"),
          h(Card, { variant: "raised" }, "Raised"),
        ),
        h(
          Field,
          {
            label: "Name",
            helper: "Public label",
            required: true,
            size: "sm",
          },
          h(Input, {
            defaultValue: "Rabbithole",
            size: "sm",
            "aria-describedby": "existing-description",
          }),
        ),
        h(Textarea, { defaultValue: "Description", size: "sm" }),
        h(Checkbox, {
          label: "Enabled",
          description: "Available to both products",
          defaultChecked: true,
          size: "sm",
        }),
        h(Switch, {
          label: "Listening",
          checked: true,
          onCheckedChange: noop,
          size: "sm",
        }),
        h(Slider, {
          label: "Volume",
          value: 50,
          onValueChange: noop,
          size: "sm",
        }),
        h(NumberField, {
          label: "Agents",
          value: 2,
          onValueChange: noop,
          size: "sm",
        }),
        h(SegmentedControl, {
          label: "View",
          value: "one",
          options: [
            { value: "one", label: "One" },
            { value: "two", label: "Two" },
          ],
          onValueChange: noop,
          size: "sm",
        }),
        h(Divider, null),
        h(List, null, h(ListItem, null, "One"), h(ListItem, null, "Two")),
        h(
          Note,
          { tone: "warning", title: "Check", onDismiss: noop },
          "Configuration",
        ),
        h(EmptyState, {
          title: "No sessions",
          description: "Create one to begin.",
        }),
        h(
          Quote,
          { attribution: "protocol.works" },
          "The work is the protocol.",
        ),
        h(Status, { tone: "success" }, "Ready"),
        h(Tag, { tone: "accent" }, "Shared"),
        h(
          TooltipProvider,
          null,
          h(
            Tooltip,
            { content: "Run task", shortcut: "⌘↵" },
            h("button", null, "Run"),
          ),
        ),
        h(
          Popover,
          null,
          h(
            PopoverTrigger,
            { asChild: true },
            h("button", { type: "button" }, "Details"),
          ),
          h(PopoverContent, { "aria-label": "Details" }, "Content"),
        ),
        h(
          Modal,
          { open: false, onClose: noop, title: "Hidden modal" },
          "Hidden",
        ),
        h(Spinner, { label: "Loading components" }),
        h(VisuallyHidden, null, "Hidden context"),
        h(Wordmark, { variant: "primary", size: 20 }),
        h(Surface, { variant: "dark" }, "Dark surface"),
      ),
    ),
  );
}

for (const theme of ["light", "dark"]) {
  test(`server-renders the established primitive catalogue in the ${theme} theme`, () => {
    const markup = renderToStaticMarkup(gallery(theme));

    assert.match(markup, new RegExp(`data-theme="${theme}"`));
    assert.match(markup, /Shared primitives/);
    assert.match(markup, /aria-describedby=/);
    assert.match(markup, /aria-live="polite"/);
    assert.match(markup, /role="switch"/);
    assert.match(markup, /role="radiogroup"/);
    assert.match(markup, /type="checkbox"/);
    assert.match(markup, /pw-surface-dark/);
    assert.match(markup, /Loading components/);
    assert.match(markup, /protocol/);
  });
}

test("server-renders Wordmark variants, surfaces, and span passthrough", () => {
  const primary = renderToStaticMarkup(h(Wordmark, null));
  const compact = renderToStaticMarkup(
    h(Wordmark, {
      variant: "compact",
      surface: "dark",
      size: 24,
      "aria-label": "[protocol]works",
      style: { "--wordmark-bracket-color": "var(--pw-color-accent)" },
    }),
  );
  const mark = renderToStaticMarkup(
    h(Wordmark, {
      variant: "mark",
      surface: "accent",
      serifVar: "--custom-serif",
      sansVar: "--custom-sans",
    }),
  );
  const signal = renderToStaticMarkup(
    h(Wordmark, { variant: "primary", surface: "signal", "aria-hidden": true }),
  );

  assert.match(primary, /\[.*protocol.*\].*works/);
  assert.match(primary, /--pw-color-accent/);
  assert.doesNotMatch(primary, /font-size:/);

  assert.match(compact, /\[.*p.*\].*works/);
  assert.match(compact, /--pw-surface-dark-accent/);
  assert.match(compact, /--pw-surface-dark-foreground/);
  assert.match(compact, /font-size:24px/);
  assert.match(compact, /aria-label="\[protocol\]works"/);
  assert.match(compact, /--wordmark-bracket-color:var\(--pw-color-accent\)/);

  assert.match(mark, /\[.*p.*\].*w/);
  assert.match(mark, /--pw-surface-accent-accent/);
  assert.match(mark, /--pw-surface-accent-foreground/);
  assert.match(mark, /font-family:var\(--custom-serif\)/);
  assert.match(mark, /font-family:var\(--custom-sans\)/);

  assert.match(signal, /--pw-surface-signal-accent/);
  assert.match(signal, /--pw-surface-signal-foreground/);
  assert.match(signal, /aria-hidden="true"/);
});

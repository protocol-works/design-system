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
import { Cluster } from "../dist/components/Cluster.js";
import { Divider } from "../dist/components/Divider.js";
import { Field } from "../dist/components/Field.js";
import { Grid } from "../dist/components/Grid.js";
import { Input } from "../dist/components/Input.js";
import { List, ListItem } from "../dist/components/List.js";
import { Note } from "../dist/components/Note.js";
import { Quote } from "../dist/components/Quote.js";
import { Section } from "../dist/components/Section.js";
import { SkipLink } from "../dist/components/SkipLink.js";
import { Spinner } from "../dist/components/Spinner.js";
import { Stack } from "../dist/components/Stack.js";
import { Status } from "../dist/components/Status.js";
import { Surface } from "../dist/components/Surface.js";
import { Tag } from "../dist/components/Tag.js";
import { Textarea } from "../dist/components/Textarea.js";
import { VisuallyHidden } from "../dist/components/VisuallyHidden.js";

function gallery(theme) {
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
        ),
        h(
          Grid,
          { cols: 2 },
          h(Card, null, "Flat"),
          h(Card, { variant: "raised" }, "Raised"),
        ),
        h(
          Field,
          { label: "Name", helper: "Public label", required: true },
          h(Input, { defaultValue: "Rabbithole" }),
        ),
        h(Textarea, { defaultValue: "Description" }),
        h(Divider, null),
        h(List, null, h(ListItem, null, "One"), h(ListItem, null, "Two")),
        h(Note, { tone: "warning", title: "Check" }, "Configuration"),
        h(
          Quote,
          { attribution: "protocol.works" },
          "The work is the protocol.",
        ),
        h(Status, { tone: "success" }, "Ready"),
        h(Tag, { tone: "accent" }, "Shared"),
        h(Spinner, { label: "Loading components" }),
        h(VisuallyHidden, null, "Hidden context"),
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
    assert.match(markup, /pw-surface-dark/);
    assert.match(markup, /Loading components/);
  });
}

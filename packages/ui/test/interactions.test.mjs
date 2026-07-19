import assert from "node:assert/strict";
import test, { afterEach } from "node:test";
import { JSDOM } from "jsdom";
import { createElement as h, createRef, useState } from "react";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost",
});

for (const key of [
  "CustomEvent",
  "Document",
  "Element",
  "Event",
  "FocusEvent",
  "HTMLElement",
  "HTMLInputElement",
  "HTMLSelectElement",
  "HTMLTextAreaElement",
  "KeyboardEvent",
  "MouseEvent",
  "MutationObserver",
  "Node",
  "NodeFilter",
]) {
  Object.defineProperty(globalThis, key, {
    configurable: true,
    value: dom.window[key],
  });
}

Object.defineProperties(globalThis, {
  document: { configurable: true, value: dom.window.document },
  getComputedStyle: {
    configurable: true,
    value: dom.window.getComputedStyle.bind(dom.window),
  },
  navigator: { configurable: true, value: dom.window.navigator },
  window: { configurable: true, value: dom.window },
});

globalThis.PointerEvent = dom.window.MouseEvent;
globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
dom.window.PointerEvent = dom.window.MouseEvent;
dom.window.ResizeObserver = globalThis.ResizeObserver;
dom.window.requestAnimationFrame = (callback) =>
  dom.window.setTimeout(callback, 0);
dom.window.cancelAnimationFrame = (id) => dom.window.clearTimeout(id);
dom.window.matchMedia = () => ({
  matches: false,
  addEventListener() {},
  removeEventListener() {},
});

const { cleanup, render, screen, waitFor } =
  await import("@testing-library/react");
const userEvent = (await import("@testing-library/user-event")).default;
const { Checkbox } = await import("../dist/components/Checkbox.js");
const { Field } = await import("../dist/components/Field.js");
const { IconButton } = await import("../dist/components/IconButton.js");
const { Input } = await import("../dist/components/Input.js");
const { Modal } = await import("../dist/components/Modal.js");
const { Popover, PopoverContent, PopoverTrigger } =
  await import("../dist/components/Popover.js");

afterEach(() => {
  cleanup();
  document.body.innerHTML = "";
});

test("compact controls preserve labels and existing descriptions", () => {
  render(
    h(
      Field,
      {
        label: "Host",
        helper: "Local or remote hostname",
        size: "sm",
      },
      h(Input, {
        size: "sm",
        defaultValue: "localhost",
        "aria-describedby": "consumer-description",
      }),
    ),
  );

  const input = screen.getByRole("textbox", { name: "Host" });
  const descriptions = input
    .getAttribute("aria-describedby")
    ?.split(/\s+/)
    .filter(Boolean);

  assert.match(input.className, /min-h-control-compact/);
  assert.ok(descriptions?.includes("consumer-description"));
  assert.ok(
    descriptions?.includes(
      screen.getByText("Local or remote hostname").getAttribute("id"),
    ),
  );
});

test("IconButton requires an accessible name and uses square compact sizing", () => {
  render(
    h(
      IconButton,
      { "aria-label": "Close inspector", size: "sm" },
      h("span", { "aria-hidden": true }, "×"),
    ),
  );

  const button = screen.getByRole("button", { name: "Close inspector" });
  assert.equal(button.getAttribute("type"), "button");
  assert.match(button.className, /min-h-control-compact/);
  assert.match(button.className, /w-control-compact/);
});

test("Checkbox preserves consumer descriptions alongside its own", () => {
  render(
    h(Checkbox, {
      label: "Enabled",
      description: "Available to both products",
      "aria-describedby": "consumer-description",
    }),
  );

  const checkbox = screen.getByRole("checkbox", { name: "Enabled" });
  const descriptions = checkbox
    .getAttribute("aria-describedby")
    ?.split(/\s+/)
    .filter(Boolean);

  assert.ok(descriptions?.includes("consumer-description"));
  assert.ok(
    descriptions?.includes(
      screen.getByText("Available to both products").getAttribute("id"),
    ),
  );
});

test("Popover opens from an as-child trigger and restores focus on Escape", async () => {
  const user = userEvent.setup({ document });
  render(
    h(
      Popover,
      null,
      h(
        PopoverTrigger,
        { asChild: true },
        h("button", { type: "button" }, "Show details"),
      ),
      h(
        PopoverContent,
        { "aria-label": "Details", side: "bottom", align: "start" },
        h("button", { type: "button" }, "Inside action"),
      ),
    ),
  );

  const trigger = screen.getByRole("button", { name: "Show details" });
  await user.click(trigger);
  assert.ok(await screen.findByRole("dialog", { name: "Details" }));

  await user.keyboard("{Escape}");
  await waitFor(() => {
    assert.equal(screen.queryByRole("dialog", { name: "Details" }), null);
  });
  assert.equal(document.activeElement, trigger);
});

test("Modal focuses the requested control and blocks dismissal while busy", async () => {
  const user = userEvent.setup({ document });
  const initialFocusRef = createRef();
  let closeCount = 0;
  const view = render(
    h(
      Modal,
      {
        open: true,
        onClose: () => {
          closeCount += 1;
        },
        title: "Connection",
        description: "Configure the endpoint",
        initialFocusRef,
      },
      h("input", { ref: initialFocusRef, "aria-label": "Endpoint" }),
    ),
  );

  assert.ok(screen.getByRole("dialog", { name: "Connection" }));
  await waitFor(() => {
    assert.equal(document.activeElement, initialFocusRef.current);
  });

  view.rerender(
    h(
      Modal,
      {
        open: true,
        busy: true,
        onClose: () => {
          closeCount += 1;
        },
        title: "Connection",
      },
      h("input", { "aria-label": "Endpoint" }),
    ),
  );
  await user.keyboard("{Escape}");
  assert.equal(closeCount, 0);
});

test("controlled Modal restores focus to its external opener", async () => {
  const user = userEvent.setup({ document });

  function ModalHarness() {
    const [open, setOpen] = useState(false);
    return h(
      "div",
      null,
      h(
        "button",
        { type: "button", onClick: () => setOpen(true) },
        "Open modal",
      ),
      h(
        Modal,
        {
          open,
          onClose: () => setOpen(false),
          title: "Save holon",
        },
        h("input", { "aria-label": "File name" }),
      ),
    );
  }

  render(h(ModalHarness));

  const opener = screen.getByRole("button", { name: "Open modal" });
  await user.click(opener);
  assert.ok(await screen.findByRole("dialog", { name: "Save holon" }));

  await user.keyboard("{Escape}");
  await waitFor(() => {
    assert.equal(screen.queryByRole("dialog", { name: "Save holon" }), null);
  });
  assert.equal(document.activeElement, opener);
});

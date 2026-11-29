import { h } from "./dom";

/** Reusable form controls. Each returns its root element and calls `onChange`. */

export interface Option {
  value: string;
  label: string;
}

export function select(options: Option[], value: string, onChange: (v: string) => void): HTMLSelectElement {
  const el = h("select", { class: "select" });
  for (const opt of options) {
    el.append(h("option", { value: opt.value, selected: opt.value === value }, opt.label));
  }
  el.addEventListener("change", () => onChange(el.value));
  return el;
}

export function segmented(
  options: (Option & { content?: Node })[],
  value: string,
  onChange: (v: string) => void,
  extraClass = "",
): HTMLElement {
  const root = h("div", { class: `segmented ${extraClass}`, role: "radiogroup" });
  const buttons = options.map((opt) => {
    const btn = h(
      "button",
      { type: "button", class: "segment", role: "radio", "aria-checked": String(opt.value === value), title: opt.label },
      opt.content ?? opt.label,
    );
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
      onChange(opt.value);
    });
    return btn;
  });
  root.append(...buttons);
  return root;
}

export function toggle(label: string, checked: boolean, onChange: (v: boolean) => void): HTMLElement {
  const input = h("input", { type: "checkbox", class: "toggle-input", checked });
  input.addEventListener("change", () => onChange(input.checked));
  return h("label", { class: "toggle" }, h("span", {}, label), input, h("span", { class: "toggle-track" }));
}

export function range(
  min: number,
  max: number,
  step: number,
  value: number,
  format: (v: number) => string,
  onChange: (v: number) => void,
): HTMLElement {
  const output = h("span", { class: "range-value" }, format(value));
  const input = h("input", { type: "range", class: "range", min, max, step, value });
  input.addEventListener("input", () => {
    const v = Number(input.value);
    output.textContent = format(v);
    onChange(v);
  });
  return h("div", { class: "range-row" }, input, output);
}

export function field(label: string, control: Node): HTMLElement {
  return h("div", { class: "field" }, h("div", { class: "field-label" }, label), control);
}

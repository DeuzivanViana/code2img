import type { ThemeDefinition, TokenType } from "../core/types";

/** Compact palette description; `createTheme` fills in sensible defaults. */
export interface Palette {
  id: string;
  name: string;
  appearance?: "dark" | "light";
  background: string;
  foreground: string;
  lineNumber: string;
  titleBar?: string;
  border?: string;
  comment: string;
  keyword: string;
  string: string;
  number: string;
  function: string;
  type: string;
  constant?: string;
  builtin?: string;
  operator?: string;
  punctuation?: string;
  property?: string;
  decorator?: string;
  preprocessor?: string;
  styles?: ThemeDefinition["styles"];
}

/** Mixes two #rrggbb colors; `t` is the weight of `b`. */
export function mix(a: string, b: string, t: number): string {
  const pa = parseInt(a.slice(1, 7), 16);
  const pb = parseInt(b.slice(1, 7), 16);
  const channel = (shift: number) =>
    Math.round(((pa >> shift) & 255) * (1 - t) + ((pb >> shift) & 255) * t);
  return "#" + [16, 8, 0].map((s) => channel(s).toString(16).padStart(2, "0")).join("");
}

export function createTheme(p: Palette): ThemeDefinition {
  const appearance = p.appearance ?? "dark";
  const contrast = appearance === "dark" ? "#ffffff" : "#000000";
  const tokens: Partial<Record<TokenType, string>> = {
    comment: p.comment,
    keyword: p.keyword,
    string: p.string,
    number: p.number,
    function: p.function,
    type: p.type,
    constant: p.constant ?? p.number,
    builtin: p.builtin ?? p.function,
    operator: p.operator ?? p.keyword,
    punctuation: p.punctuation ?? mix(p.foreground, p.background, 0.3),
    property: p.property ?? p.foreground,
    decorator: p.decorator ?? p.keyword,
    preprocessor: p.preprocessor ?? p.keyword,
  };
  return {
    id: p.id,
    name: p.name,
    appearance,
    editor: {
      background: p.background,
      foreground: p.foreground,
      lineNumber: p.lineNumber,
      border: p.border ?? (appearance === "dark" ? "#ffffff14" : "#0000001a"),
    },
    chrome: {
      titleBar: p.titleBar ?? mix(p.background, contrast, 0.035),
      title: mix(p.foreground, p.background, 0.35),
      icon: mix(p.foreground, p.background, 0.35),
    },
    tokens,
    styles: p.styles ?? { comment: "italic" },
  };
}

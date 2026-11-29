import type { Registrable } from "./registry";

/* ------------------------------------------------------------------ */
/* Tokens                                                              */
/* ------------------------------------------------------------------ */

export type TokenType =
  | "plain"
  | "keyword"
  | "type"
  | "builtin"
  | "constant"
  | "function"
  | "string"
  | "number"
  | "comment"
  | "operator"
  | "punctuation"
  | "preprocessor"
  | "decorator"
  | "property";

export interface Token {
  type: TokenType;
  text: string;
}

/** One rendered line is a list of tokens that never contain a newline. */
export type TokenLine = Token[];

/* ------------------------------------------------------------------ */
/* Languages                                                           */
/* ------------------------------------------------------------------ */

/**
 * A lexical rule. The pattern is matched at the current position.
 * - `type` colors the whole match.
 * - `groups` colors each capture group (groups must cover the full match).
 * - `type: "identifier"` sends the match through keyword classification.
 */
export interface LexRule {
  pattern: RegExp;
  type?: TokenType | "identifier";
  groups?: TokenType[];
}

export interface LanguageDefinition extends Registrable {
  /** File extension used for the default window title, e.g. "py". */
  extension: string;
  rules: LexRule[];
  keywords?: Iterable<string>;
  types?: Iterable<string>;
  builtins?: Iterable<string>;
  constants?: Iterable<string>;
  /** Treat identifiers starting with an uppercase letter as types. */
  capitalizedAsType?: boolean;
  /** Sample snippet shown when the language is selected on an empty editor. */
  sample: string;
}

/* ------------------------------------------------------------------ */
/* Themes                                                              */
/* ------------------------------------------------------------------ */

export interface ThemeDefinition extends Registrable {
  /** Whether the theme is light, so UI elements can adapt. */
  appearance: "dark" | "light";
  editor: {
    background: string;
    foreground: string;
    lineNumber: string;
    border: string;
  };
  chrome: {
    titleBar: string;
    title: string;
    icon: string;
  };
  tokens: Partial<Record<TokenType, string>> & { plain?: string };
  /** Optional font style per token type, e.g. italic comments. */
  styles?: Partial<Record<TokenType, "italic" | "bold" | "bold italic">>;
}

/* ------------------------------------------------------------------ */
/* Fonts                                                               */
/* ------------------------------------------------------------------ */

export interface FontDefinition extends Registrable {
  /** CSS font-family name. */
  family: string;
  /** Google Fonts family to load on demand; omit for system fonts. */
  google?: { italic: boolean; weights: number[] };
}

/* ------------------------------------------------------------------ */
/* Backgrounds                                                         */
/* ------------------------------------------------------------------ */

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface BackgroundDefinition extends Registrable {
  /** CSS value used for the swatch in the UI. */
  swatch: string;
  paint(ctx: CanvasRenderingContext2D, rect: Rect): void;
}

/* ------------------------------------------------------------------ */
/* Frames                                                              */
/* ------------------------------------------------------------------ */

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export interface FrameContext {
  ctx: CanvasRenderingContext2D;
  /** Outer rectangle of the whole window, including chrome. */
  window: Rect;
  theme: ThemeDefinition;
  title: string;
  uiFont: string;
  dropShadow: boolean;
}

export interface FrameDefinition extends Registrable {
  /** Space the frame's chrome needs around the code area. */
  insets: Insets;
  /** Corner radius of the window. */
  radius: number;
  /** Whether a window title can be shown (UI hides the input otherwise). */
  hasTitle: boolean;
  /** Draws the window body and chrome. Code is drawn afterwards by the renderer. */
  draw(frame: FrameContext): void;
}

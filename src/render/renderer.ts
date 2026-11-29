import { highlight } from "../core/tokenizer";
import type {
  BackgroundDefinition,
  FrameDefinition,
  LanguageDefinition,
  Rect,
  ThemeDefinition,
  TokenLine,
} from "../core/types";

export interface RenderOptions {
  code: string;
  language: LanguageDefinition;
  theme: ThemeDefinition;
  frame: FrameDefinition;
  background: BackgroundDefinition;
  title: string;
  fontSize: number;
  lineHeight: number;
  /** Space between the canvas edge and the window. */
  padding: number;
  lineNumbers: boolean;
  dropShadow: boolean;
  /** Pixel ratio of the output (2 = retina-quality export). */
  scale: number;
  codeFont: string;
  uiFont: string;
  /**
   * Fixed width of the window in CSS pixels, chrome included. 0 = grow to fit
   * the longest line. When set, long lines wrap onto extra rows.
   */
  windowWidth: number;
  /**
   * Finds where each line wraps for a given text width: one array per line with
   * the offsets at which a new visual row starts (0 excluded). The editor passes
   * a DOM-based measurer so the canvas wraps exactly like the editing textarea;
   * without one, lines wrap at the last column (character wrap).
   */
  measureWraps?: WrapMeasurer;
}

export type WrapMeasurer = (lines: string[], textWidth: number, charWidth: number) => number[][];

/** Geometry of the rendered image, in CSS pixels (before `scale`). */
export interface RenderLayout {
  width: number;
  height: number;
  /** Where the code text starts (after the line-number gutter). */
  text: Rect;
  lineHeight: number;
  charWidth: number;
  /** True when a fixed width is set, i.e. long lines wrap. */
  wrapped: boolean;
}

export const TAB_WIDTH = 4;
const MIN_CODE_WIDTH = 320;
const LINE_NUMBER_GAP = 22;
/** Narrowest text column a fixed-width window can shrink to, in characters. */
const MIN_WRAP_COLUMNS = 12;

/** Fallback wrapping: break every line at the last column that fits. */
export const characterWraps: WrapMeasurer = (lines, textWidth, charWidth) => {
  const columns = Math.max(1, Math.floor(textWidth / charWidth + 0.001));
  return lines.map((line) => {
    const breaks: number[] = [];
    for (let i = columns; i < line.length; i += columns) breaks.push(i);
    return breaks;
  });
};

export function normalizeSource(code: string): string {
  return code.replace(/\r\n?/g, "\n").replace(/\t/g, " ".repeat(TAB_WIDTH));
}

/**
 * Draws the whole picture into `canvas`, resizing it to fit the content.
 * The same function powers both the live preview and the PNG export,
 * so what you see is exactly what you download.
 */
export function render(canvas: HTMLCanvasElement, opts: RenderOptions): RenderLayout {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const source = normalizeSource(opts.code);
  const lines: TokenLine[] = highlight(source, opts.language);
  const baseFont = `${opts.fontSize}px ${opts.codeFont}`;
  const lineHeight = Math.round(opts.fontSize * opts.lineHeight);

  // ---- Measure -------------------------------------------------------
  ctx.font = baseFont;
  const charWidth = ctx.measureText("M").width;
  const gutterWidth = opts.lineNumbers
    ? ctx.measureText(String(lines.length)).width + LINE_NUMBER_GAP
    : 0;
  const { insets } = opts.frame;
  const rawLines = source.split("\n");
  const wrapped = opts.windowWidth > 0;
  let textWidth: number;
  let codeWidth: number;
  let breaks: number[][];
  if (wrapped) {
    // Keep one column free on the right so the caret stays inside the window.
    const minCode = gutterWidth + charWidth * (MIN_WRAP_COLUMNS + 1);
    codeWidth = Math.max(Math.round(opts.windowWidth - insets.left - insets.right), Math.ceil(minCode));
    textWidth = codeWidth - gutterWidth - charWidth;
    breaks = (opts.measureWraps ?? characterWraps)(rawLines, textWidth, charWidth);
  } else {
    const longest = Math.max(0, ...rawLines.map((line) => line.length)) * charWidth;
    textWidth = Math.ceil(longest + charWidth * 2);
    codeWidth = Math.max(MIN_CODE_WIDTH, Math.ceil(gutterWidth + textWidth));
    breaks = rawLines.map(() => []);
  }
  const rowCount = breaks.reduce((sum, b) => sum + b.length + 1, 0);
  const codeHeight = rowCount * lineHeight;

  const windowWidth = insets.left + codeWidth + insets.right;
  const windowHeight = insets.top + codeHeight + insets.bottom;
  const width = Math.ceil(windowWidth + opts.padding * 2);
  const height = Math.ceil(windowHeight + opts.padding * 2);

  // ---- Resize & paint background ------------------------------------
  canvas.width = Math.round(width * opts.scale);
  canvas.height = Math.round(height * opts.scale);
  ctx.setTransform(opts.scale, 0, 0, opts.scale, 0, 0);
  ctx.clearRect(0, 0, width, height);
  opts.background.paint(ctx, { x: 0, y: 0, width, height });

  // ---- Frame ---------------------------------------------------------
  const windowRect = { x: opts.padding, y: opts.padding, width: windowWidth, height: windowHeight };
  opts.frame.draw({
    ctx,
    window: windowRect,
    theme: opts.theme,
    title: opts.title,
    uiFont: opts.uiFont,
    dropShadow: opts.dropShadow,
  });

  // ---- Code ----------------------------------------------------------
  const originX = windowRect.x + insets.left;
  const originY = windowRect.y + insets.top;
  const textX = originX + gutterWidth;
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const styles = opts.theme.styles ?? {};

  let row = 0;
  lines.forEach((line, index) => {
    // Visual rows of this line start at these offsets.
    const starts = [0, ...(breaks[index] ?? [])];
    const rowY = (r: number) => originY + (row + r) * lineHeight + lineHeight / 2;
    const y = rowY(0);

    if (opts.lineNumbers) {
      ctx.font = baseFont;
      ctx.fillStyle = opts.theme.editor.lineNumber;
      ctx.textAlign = "right";
      ctx.fillText(String(index + 1), textX - LINE_NUMBER_GAP, y);
      ctx.textAlign = "left";
    }

    // Monospace: advance by character count so text never drifts from the
    // editable overlay, even when italic glyphs have different widths.
    // Tokens crossing a wrap point are split across rows.
    let offset = 0;
    let r = 0;
    for (const token of line) {
      const style = styles[token.type];
      ctx.font = style ? `${style} ${baseFont}` : baseFont;
      ctx.fillStyle = opts.theme.tokens[token.type] ?? opts.theme.editor.foreground;
      let i = 0;
      while (i < token.text.length) {
        while (r + 1 < starts.length && offset + i >= starts[r + 1]) r++;
        const rowEnd = r + 1 < starts.length ? starts[r + 1] - offset : token.text.length;
        const end = Math.min(token.text.length, rowEnd);
        ctx.fillText(token.text.slice(i, end), textX + (offset + i - starts[r]) * charWidth, rowY(r));
        i = end;
      }
      offset += token.text.length;
    }
    row += starts.length;
  });

  return {
    width,
    height,
    text: { x: textX, y: originY, width: textWidth, height: codeHeight },
    lineHeight,
    charWidth,
    wrapped,
  };
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Export failed"))), "image/png"),
  );
}

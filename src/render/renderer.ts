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
}

/** Geometry of the rendered image, in CSS pixels (before `scale`). */
export interface RenderLayout {
  width: number;
  height: number;
  /** Where the code text starts (after the line-number gutter). */
  text: Rect;
  lineHeight: number;
  charWidth: number;
}

export const TAB_WIDTH = 4;
const MIN_CODE_WIDTH = 320;
const LINE_NUMBER_GAP = 22;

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
  const longest = Math.max(0, ...source.split("\n").map((line) => line.length)) * charWidth;
  const textWidth = Math.ceil(longest + charWidth * 2);
  const codeWidth = Math.max(MIN_CODE_WIDTH, Math.ceil(gutterWidth + textWidth));
  const codeHeight = lines.length * lineHeight;

  const { insets } = opts.frame;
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

  lines.forEach((line, index) => {
    const y = originY + index * lineHeight + lineHeight / 2;

    if (opts.lineNumbers) {
      ctx.font = baseFont;
      ctx.fillStyle = opts.theme.editor.lineNumber;
      ctx.textAlign = "right";
      ctx.fillText(String(index + 1), textX - LINE_NUMBER_GAP, y);
      ctx.textAlign = "left";
    }

    // Monospace: advance by character count so text never drifts from the
    // editable overlay, even when italic glyphs have different widths.
    let column = 0;
    for (const token of line) {
      const style = styles[token.type];
      ctx.font = style ? `${style} ${baseFont}` : baseFont;
      ctx.fillStyle = opts.theme.tokens[token.type] ?? opts.theme.editor.foreground;
      ctx.fillText(token.text, textX + column * charWidth, y);
      column += token.text.length;
    }
  });

  return {
    width,
    height,
    text: { x: textX, y: originY, width: textWidth, height: codeHeight },
    lineHeight,
    charWidth,
  };
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Export failed"))), "image/png"),
  );
}

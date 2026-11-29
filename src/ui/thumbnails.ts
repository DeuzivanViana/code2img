import type { BackgroundDefinition, FrameDefinition, ThemeDefinition } from "../core/types";

const UI_FONT = "system-ui, sans-serif";

/**
 * Draws a miniature of a frame by calling the frame's own `draw`,
 * so every registered frame gets an accurate thumbnail for free.
 */
export function frameThumbnail(frame: FrameDefinition, theme: ThemeDefinition, bg: BackgroundDefinition): HTMLCanvasElement {
  const W = 260;
  const H = 160;
  const scale = 0.4;
  const ratio = Math.max(2, window.devicePixelRatio || 1);
  const canvas = document.createElement("canvas");
  canvas.width = W * scale * ratio;
  canvas.height = H * scale * ratio;
  canvas.className = "thumb";
  const ctx = canvas.getContext("2d")!;
  ctx.scale(scale * ratio, scale * ratio);

  bg.paint(ctx, { x: 0, y: 0, width: W, height: H });
  const pad = 22;
  const win = { x: pad, y: pad, width: W - pad * 2, height: H - pad * 2 + 30 };
  frame.draw({ ctx, window: win, theme, title: "", uiFont: UI_FONT, dropShadow: false });

  const colors = [theme.tokens.keyword, theme.tokens.function, theme.tokens.string, theme.tokens.comment];
  const widths = [0.55, 0.75, 0.4, 0.62];
  const left = win.x + frame.insets.left;
  const top = win.y + frame.insets.top;
  widths.forEach((w, i) => {
    ctx.fillStyle = colors[i] ?? theme.editor.foreground;
    ctx.beginPath();
    ctx.roundRect(left + (i === 1 || i === 2 ? 18 : 0), top + i * 18, (win.width - 60) * w, 8, 4);
    ctx.fill();
  });
  return canvas;
}

/** A small card previewing a theme's palette. */
export function themeSwatch(theme: ThemeDefinition): HTMLElement {
  const el = document.createElement("span");
  el.className = "theme-swatch";
  el.style.background = theme.editor.background;
  el.style.borderColor = theme.editor.border;
  for (const key of ["keyword", "function", "string"] as const) {
    const bar = document.createElement("i");
    bar.style.background = theme.tokens[key] ?? theme.editor.foreground;
    el.append(bar);
  }
  return el;
}

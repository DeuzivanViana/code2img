import type { FrameContext, Rect } from "../core/types";

/** Helpers shared by frame implementations. */

export function roundedRect(ctx: CanvasRenderingContext2D, r: Rect, radius: number): void {
  ctx.beginPath();
  ctx.roundRect(r.x, r.y, r.width, r.height, radius);
}

/** Paints the window body (with optional shadow), title bar strip and hairline border. */
export function drawWindowBody(f: FrameContext, radius: number, titleBarHeight: number): void {
  const { ctx, window: w, theme } = f;

  ctx.save();
  if (f.dropShadow) {
    ctx.shadowColor = "rgba(0, 0, 0, 0.45)";
    ctx.shadowBlur = 48;
    ctx.shadowOffsetY = 20;
  }
  roundedRect(ctx, w, radius);
  ctx.fillStyle = theme.editor.background;
  ctx.fill();
  ctx.restore();

  if (titleBarHeight > 0) {
    ctx.save();
    roundedRect(ctx, w, radius);
    ctx.clip();
    ctx.fillStyle = theme.chrome.titleBar;
    ctx.fillRect(w.x, w.y, w.width, titleBarHeight);
    ctx.fillStyle = theme.editor.border;
    ctx.fillRect(w.x, w.y + titleBarHeight - 1, w.width, 1);
    ctx.restore();
  }

  ctx.save();
  roundedRect(ctx, { x: w.x + 0.5, y: w.y + 0.5, width: w.width - 1, height: w.height - 1 }, radius);
  ctx.strokeStyle = theme.editor.border;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.restore();
}

/** Small stroked glyphs used by window controls, centered on (cx, cy). */
export const glyph = {
  minimize(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, _radius = 0) {
    ctx.beginPath();
    ctx.moveTo(cx - size / 2, cy);
    ctx.lineTo(cx + size / 2, cy);
    ctx.stroke();
  },
  maximize(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, radius = 0) {
    ctx.beginPath();
    ctx.roundRect(cx - size / 2, cy - size / 2, size, size, radius);
    ctx.stroke();
  },
  close(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, _radius = 0) {
    const h = size / 2;
    ctx.beginPath();
    ctx.moveTo(cx - h, cy - h);
    ctx.lineTo(cx + h, cy + h);
    ctx.moveTo(cx + h, cy - h);
    ctx.lineTo(cx - h, cy + h);
    ctx.stroke();
  },
};

/** Draws text truncated with an ellipsis to fit `maxWidth`. */
export function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let out = text;
  while (out.length > 0 && ctx.measureText(out + "…").width > maxWidth) out = out.slice(0, -1);
  return out + "…";
}

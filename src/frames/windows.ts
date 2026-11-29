import type { FrameDefinition } from "../core/types";
import { drawWindowBody, fitText, glyph } from "./draw";

const TITLE_BAR = 36;
const BUTTON_WIDTH = 46;

/** A window inspired by the general look of desktop Windows apps. */
export const windowsFrame: FrameDefinition = {
  id: "windows",
  name: "Windows",
  insets: { top: TITLE_BAR + 18, right: 24, bottom: 22, left: 24 },
  radius: 8,
  hasTitle: true,
  draw(f) {
    const { ctx, window: w, theme } = f;
    drawWindowBody(f, this.radius, TITLE_BAR);

    const cy = w.y + TITLE_BAR / 2;

    // App icon: a tiny rounded square with angle brackets.
    ctx.save();
    ctx.strokeStyle = theme.chrome.icon;
    ctx.lineWidth = 1.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const ix = w.x + 18;
    ctx.beginPath();
    ctx.moveTo(ix + 3, cy - 4);
    ctx.lineTo(ix, cy);
    ctx.lineTo(ix + 3, cy + 4);
    ctx.moveTo(ix + 9, cy - 4);
    ctx.lineTo(ix + 12, cy);
    ctx.lineTo(ix + 9, cy + 4);
    ctx.stroke();

    // Title, left aligned.
    const controlsWidth = BUTTON_WIDTH * 3;
    ctx.font = `400 12px ${f.uiFont}`;
    ctx.fillStyle = theme.chrome.title;
    ctx.textBaseline = "middle";
    const titleX = ix + 22;
    ctx.fillText(fitText(ctx, f.title, w.width - controlsWidth - (titleX - w.x) - 8), titleX, cy);

    // Controls: minimize, maximize, close.
    ctx.lineWidth = 1;
    ctx.lineCap = "butt";
    const right = w.x + w.width;
    glyph.minimize(ctx, right - BUTTON_WIDTH * 2.5, cy + 0.5, 10);
    glyph.maximize(ctx, right - BUTTON_WIDTH * 1.5 + 0.5, cy + 0.5, 9, 1);
    glyph.close(ctx, right - BUTTON_WIDTH * 0.5, cy, 9);
    ctx.restore();
  },
};

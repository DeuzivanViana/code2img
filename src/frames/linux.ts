import type { FrameDefinition } from "../core/types";
import { drawWindowBody, fitText, glyph } from "./draw";

const HEADER = 46;
const BUTTON = 24;
const GAP = 10;

/** A window inspired by modern Linux desktop header bars. */
export const linuxFrame: FrameDefinition = {
  id: "linux",
  name: "Linux",
  insets: { top: HEADER + 18, right: 24, bottom: 22, left: 24 },
  radius: 12,
  hasTitle: true,
  draw(f) {
    const { ctx, window: w, theme } = f;
    drawWindowBody(f, this.radius, HEADER);

    const cy = w.y + HEADER / 2;
    const controlsWidth = BUTTON * 3 + GAP * 2 + 14;

    ctx.save();
    // Centered, bold title.
    ctx.font = `600 13px ${f.uiFont}`;
    ctx.fillStyle = theme.chrome.title;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fitText(ctx, f.title, w.width - controlsWidth * 2), w.x + w.width / 2, cy);

    // Circular controls on the right.
    const icons = [glyph.minimize, glyph.maximize, glyph.close];
    icons.forEach((draw, i) => {
      const cx = w.x + w.width - 14 - BUTTON / 2 - (2 - i) * (BUTTON + GAP);
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = theme.chrome.icon;
      ctx.beginPath();
      ctx.arc(cx, cy, BUTTON / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = theme.chrome.icon;
      ctx.lineWidth = 1.5;
      ctx.lineCap = "round";
      draw(ctx, cx, cy, 8, 1.5);
    });
    ctx.restore();
  },
};

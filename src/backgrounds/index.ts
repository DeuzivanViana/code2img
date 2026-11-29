import { Registry } from "../core/registry";
import type { BackgroundDefinition, Rect } from "../core/types";

function solid(id: string, name: string, color: string): BackgroundDefinition {
  return {
    id,
    name,
    swatch: color,
    paint(ctx, rect) {
      ctx.fillStyle = color;
      ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    },
  };
}

/** Diagonal linear gradient from top-left to bottom-right. */
function gradient(id: string, name: string, stops: string[]): BackgroundDefinition {
  return {
    id,
    name,
    swatch: `linear-gradient(135deg, ${stops.join(", ")})`,
    paint(ctx, rect: Rect) {
      const g = ctx.createLinearGradient(rect.x, rect.y, rect.x + rect.width, rect.y + rect.height);
      stops.forEach((color, i) => g.addColorStop(i / (stops.length - 1), color));
      ctx.fillStyle = g;
      ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    },
  };
}

export const TRANSPARENT_ID = "transparent";

/** To add a background preset: register a `BackgroundDefinition` here. */
export const backgrounds = new Registry<BackgroundDefinition>("background")
  .register(gradient("dusk", "Dusk", ["#3a3f58", "#6b5b7b", "#c08b8b"]))
  .register(gradient("steel", "Steel", ["#2b3440", "#56677a", "#9fb0c0"]))
  .register(gradient("sand", "Sand", ["#c9b79c", "#e8dcc8"]))
  .register(gradient("sage", "Sage", ["#4a5d52", "#8fa89a"]))
  .register(gradient("ink", "Ink", ["#111827", "#334155"]))
  .register(solid("charcoal", "Charcoal", "#27272a"))
  .register(solid("stone", "Stone", "#a8a29e"))
  .register(solid("snow", "Snow", "#f4f4f5"))
  .register({
    id: TRANSPARENT_ID,
    name: "Transparent",
    swatch: "repeating-conic-gradient(#3f3f46 0 25%, #27272a 0 50%) 0 0 / 10px 10px",
    paint() {
      /* nothing: keeps the PNG alpha channel */
    },
  });

/** Builds an ad-hoc background from a user-picked color. */
export function customColorBackground(color: string): BackgroundDefinition {
  return solid("custom", "Custom", color);
}

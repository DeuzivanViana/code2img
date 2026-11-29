import type { FrameDefinition } from "../core/types";
import { drawWindowBody } from "./draw";

/** No window chrome: the code sits in a clean rounded panel on the background. */
export const plainFrame: FrameDefinition = {
  id: "plain",
  name: "Code only",
  insets: { top: 22, right: 26, bottom: 22, left: 24 },
  radius: 12,
  hasTitle: false,
  draw(f) {
    drawWindowBody(f, this.radius, 0);
  },
};

import { Registry } from "../core/registry";
import type { FrameDefinition } from "../core/types";
import { linuxFrame } from "./linux";
import { plainFrame } from "./plain";
import { windowsFrame } from "./windows";

/** To add a frame: implement `FrameDefinition` in its own file and register it here. */
export const frames = new Registry<FrameDefinition>("frame")
  .register(windowsFrame)
  .register(linuxFrame)
  .register(plainFrame);

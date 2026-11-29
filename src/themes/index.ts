import { Registry } from "../core/registry";
import type { ThemeDefinition } from "../core/types";
import { all } from "./definitions";

/**
 * To add a theme: define it in `definitions.ts` with `createTheme(...)`
 * (or write a full `ThemeDefinition`) and append it to `all`.
 */
export const themes = new Registry<ThemeDefinition>("theme");
all.forEach((theme) => themes.register(theme));

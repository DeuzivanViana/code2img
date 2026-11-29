import { Registry } from "../core/registry";
import type { LanguageDefinition } from "../core/types";
import { c } from "./c";
import { cpp } from "./cpp";
import { javascript } from "./javascript";
import { lua } from "./lua";
import { python } from "./python";

/**
 * To add a language: create `languages/<name>.ts` exporting a
 * `LanguageDefinition`, then register it here.
 */
export const languages = new Registry<LanguageDefinition>("language")
  .register(python)
  .register(javascript)
  .register(c)
  .register(cpp)
  .register(lua);

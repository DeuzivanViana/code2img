import { Registry } from "../core/registry";
import type { LanguageDefinition } from "../core/types";
import { bash } from "./bash";
import { c } from "./c";
import { cpp } from "./cpp";
import { csharp } from "./csharp";
import { css } from "./css";
import { dart } from "./dart";
import { go } from "./go";
import { html } from "./html";
import { java } from "./java";
import { javascript } from "./javascript";
import { json } from "./json";
import { kotlin } from "./kotlin";
import { lua } from "./lua";
import { php } from "./php";
import { python } from "./python";
import { r } from "./r";
import { ruby } from "./ruby";
import { rust } from "./rust";
import { scala } from "./scala";
import { sql } from "./sql";
import { swift } from "./swift";
import { typescript } from "./typescript";
import { yaml } from "./yaml";

/**
 * To add a language: create `languages/<name>.ts` exporting a
 * `LanguageDefinition`, then register it here. The order below is the order
 * of the language picker.
 */
export const languages = new Registry<LanguageDefinition>("language")
  .register(python)
  .register(javascript)
  .register(typescript)
  .register(java)
  .register(c)
  .register(cpp)
  .register(csharp)
  .register(go)
  .register(rust)
  .register(php)
  .register(ruby)
  .register(kotlin)
  .register(swift)
  .register(dart)
  .register(scala)
  .register(r)
  .register(lua)
  .register(sql)
  .register(bash)
  .register(html)
  .register(css)
  .register(json)
  .register(yaml);

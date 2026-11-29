import type { LanguageDefinition } from "../core/types";
import { words } from "./common";

export const json: LanguageDefinition = {
  id: "json",
  name: "JSON",
  extension: "json",
  rules: [
    { pattern: /\s+/, type: "plain" },
    { pattern: /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/, type: "comment" },
    { pattern: /("(?:\\.|[^"\\\n])*")(\s*)(:)/, groups: ["property", "plain", "punctuation"] },
    { pattern: /"(?:\\.|[^"\\\n])*"?/, type: "string" },
    { pattern: /-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/, type: "number" },
    { pattern: /[A-Za-z_]\w*/, type: "identifier" },
    { pattern: /[{}[\],:]/, type: "punctuation" },
  ],
  constants: words("true false null"),
  sample: `{
  "name": "code2img",
  "version": "1.0.0",
  "private": true,
  "description": "Turn source code into beautiful images",
  "scripts": {
    "dev": "vite",
    "build": "tsc --noEmit && vite build"
  },
  "keywords": ["code", "image", "syntax-highlighting"],
  "settings": {
    "theme": "nanquim",
    "fontSize": 14,
    "lineHeight": 1.6,
    "showLineNumbers": true,
    "background": null
  }
}`,
};

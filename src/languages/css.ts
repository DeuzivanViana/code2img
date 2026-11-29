import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const css: LanguageDefinition = {
  id: "css",
  name: "CSS",
  extension: "css",
  rules: [
    rules.whitespace,
    rules.blockComment,
    rules.doubleQuoted,
    rules.singleQuoted,
    { pattern: /@[\w-]+/, type: "keyword" },
    { pattern: /!important/, type: "keyword" },
    // Declarations: `color: red;` (a colon followed by a value that ends in ; or })
    { pattern: /(--[\w-]+|-?[A-Za-z][\w-]*)(\s*)(:)(?=[^{};]*[;}])/, groups: ["property", "plain", "punctuation"] },
    // Selectors: .class, #id, :hover, ::before (anything before a `{`)
    { pattern: /[.#][A-Za-z_-][\w-]*(?=[^{};]*\{)/, type: "type" },
    { pattern: /::?[A-Za-z-]+(?=[^{};]*\{)/, type: "decorator" },
    { pattern: /#[\da-fA-F]{3,8}\b/, type: "number" },
    { pattern: /-?(?:\d+\.?\d*|\.\d+)(?:%|[A-Za-z]+)?/, type: "number" },
    { pattern: /--[\w-]+/, type: "property" },
    { pattern: /-?[A-Za-z_][\w-]*/, type: "identifier" },
    { pattern: /[>+~*=|^$]/, type: "operator" },
    { pattern: /[{}()[\];,.:]/, type: "punctuation" },
  ],
  keywords: words("and not only from to"),
  types: words(`
    html body main header footer nav section article aside div span a p ul ol li img
    button input form label table tr td th h1 h2 h3 h4 h5 h6 pre code
  `),
  constants: words("inherit initial unset auto none transparent currentColor"),
  sample: `:root {
  --accent: #7c3aed;
  --radius: 12px;
}

@media (prefers-color-scheme: dark) {
  :root { --accent: #a78bfa; }
}

.card {
  display: grid;
  gap: 1rem;
  padding: 24px;
  border-radius: var(--radius);
  background: linear-gradient(135deg, #1e1b4b, #312e81);
  box-shadow: 0 10px 30px rgb(0 0 0 / 0.25);
  transition: transform 200ms ease;
}

.card:hover {
  transform: translateY(-4px) scale(1.02);
}

.card > h2::after {
  content: " →";
  color: var(--accent) !important;
}`,
};

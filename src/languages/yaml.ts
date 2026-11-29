import type { LanguageDefinition } from "../core/types";

export const yaml: LanguageDefinition = {
  id: "yaml",
  name: "YAML",
  extension: "yml",
  rules: [
    { pattern: /\s+/, type: "plain" },
    { pattern: /#[^\n]*/, type: "comment" },
    { pattern: /^(?:---|\.\.\.)(?=\s|$)/m, type: "punctuation" },
    // Keys: `name:` / `"quoted key":` followed by a space or end of line
    {
      pattern: /(<<|[A-Za-z_][\w.\/-]*?|"[^"\n]*"|'[^'\n]*')(\s*)(:)(?=\s|$)/,
      groups: ["property", "plain", "punctuation"],
    },
    { pattern: /"(?:\\.|[^"\\\n])*"?|'(?:''|[^'\n])*'?/, type: "string" },
    { pattern: /[&*][\w-]+|![\w!\/.-]*/, type: "decorator" },
    { pattern: /[|>][+-]?(?=\s*$)/m, type: "operator" },
    { pattern: /[-+]?(?:0[xo][\da-fA-F]+|\d[\d_]*\.?\d*(?:[eE][+-]?\d+)?|\.inf|\.nan)(?=\s*(?:$|#|,|\]|\}))/m, type: "number" },
    {
      pattern: /(?:true|false|null|yes|no|on|off|True|False|Null|~)(?=\s*(?:$|#|,|\]|\}))/m,
      type: "constant",
    },
    { pattern: /[-?:](?=\s)|[,[\]{}]/, type: "punctuation" },
    // Unquoted scalars (words, URLs, paths, block text) read as strings.
    { pattern: /[^\s#,[\]{}]+/, type: "string" },
  ],
  sample: `# GitHub Actions: build and deploy to Pages
name: Deploy

on:
  push:
    branches: [main]
  workflow_dispatch:

defaults: &defaults
  runs-on: ubuntu-latest
  timeout-minutes: 10

jobs:
  build:
    <<: *defaults
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v2
      - name: Build
        run: |
          bun install --frozen-lockfile
          bun run build
        env:
          NODE_ENV: production
          RETRIES: 3
          VERBOSE: false`,
};

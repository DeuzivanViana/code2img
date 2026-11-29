import type { LanguageDefinition } from "../core/types";
import { rules, words } from "./common";

export const bash: LanguageDefinition = {
  id: "bash",
  name: "Bash",
  extension: "sh",
  rules: [
    rules.whitespace,
    { pattern: /\$(?:\{[^}\n]*\}?|[A-Za-z_]\w*|[@*#?$!0-9-])/, type: "property" },
    { pattern: /#[^\n]*/, type: "comment" },
    rules.doubleQuoted,
    { pattern: /'[^']*'?/, type: "string" },
    { pattern: /(?<=\s)--?[A-Za-z][\w-]*/, type: "constant" },
    { pattern: /\d+(?![\w.])/, type: "number" },
    { pattern: /[A-Za-z_][\w-]*(?==)/, type: "property" },
    { pattern: /[A-Za-z_][\w.-]*/, type: "identifier" },
    { pattern: /&&|\|\||;;|\$\(|[|&;<>=!]+/, type: "operator" },
    { pattern: /[{}()[\]]/, type: "punctuation" },
  ],
  keywords: words(`
    if then else elif fi for in do done while until case esac function return select
    local export readonly declare break continue time
  `),
  constants: words("true false"),
  builtins: words(`
    echo printf read cd pwd source exit set unset shift test eval exec trap wait kill
    mkdir rm cp mv ls cat grep sed awk find curl git sudo chmod
  `),
  sample: `#!/usr/bin/env bash
set -euo pipefail

# Back up a directory into a timestamped archive.
SRC="\${1:-$HOME/projects}"
DEST="/tmp/backups"
STAMP=$(date +%Y%m%d-%H%M%S)

backup() {
  local name
  name="$(basename "$1")-$STAMP.tar.gz"
  mkdir -p "$DEST"
  tar -czf "$DEST/$name" -C "$(dirname "$1")" "$(basename "$1")"
  echo "Created $DEST/$name"
}

if [[ -d "$SRC" ]]; then
  backup "$SRC"
else
  echo "Directory not found: $SRC" >&2
  exit 1
fi

# Keep only the 5 most recent backups
ls -t "$DEST"/*.tar.gz | tail -n +6 | xargs -r rm --`,
};

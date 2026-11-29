import type { LanguageDefinition, LexRule, Token, TokenLine, TokenType } from "./types";

interface CompiledLanguage {
  rules: { rule: LexRule; regex: RegExp }[];
  keywords: Set<string>;
  types: Set<string>;
  builtins: Set<string>;
  constants: Set<string>;
}

const cache = new WeakMap<LanguageDefinition, CompiledLanguage>();

function compile(lang: LanguageDefinition): CompiledLanguage {
  let compiled = cache.get(lang);
  if (compiled) return compiled;
  compiled = {
    // Sticky flag makes each regex match only at `lastIndex`.
    rules: lang.rules.map((rule) => ({
      rule,
      regex: new RegExp(rule.pattern.source, rule.pattern.flags.replace(/[gy]/g, "") + "y"),
    })),
    keywords: new Set(lang.keywords ?? []),
    types: new Set(lang.types ?? []),
    builtins: new Set(lang.builtins ?? []),
    constants: new Set(lang.constants ?? []),
  };
  cache.set(lang, compiled);
  return compiled;
}

function classifyIdentifier(
  word: string,
  source: string,
  end: number,
  lang: LanguageDefinition,
  c: CompiledLanguage,
): TokenType {
  if (c.keywords.has(word)) return "keyword";
  if (c.constants.has(word)) return "constant";
  if (c.types.has(word)) return "type";
  if (c.builtins.has(word)) return "builtin";
  // An identifier directly followed by "(" is a call or declaration.
  let i = end;
  while (source[i] === " " || source[i] === "\t") i++;
  if (source[i] === "(") return "function";
  if (lang.capitalizedAsType && /^[A-Z][a-z0-9]/.test(word)) return "type";
  return "plain";
}

/** Tokenizes the whole source (so multi-line constructs work), as a flat list. */
export function tokenize(source: string, lang: LanguageDefinition): Token[] {
  const c = compile(lang);
  const tokens: Token[] = [];
  let pos = 0;
  let plainStart = -1;

  const flushPlain = (until: number) => {
    if (plainStart >= 0) {
      tokens.push({ type: "plain", text: source.slice(plainStart, until) });
      plainStart = -1;
    }
  };

  outer: while (pos < source.length) {
    for (const { rule, regex } of c.rules) {
      regex.lastIndex = pos;
      const m = regex.exec(source);
      if (!m || m[0].length === 0) continue;

      flushPlain(pos);
      if (rule.groups) {
        rule.groups.forEach((type, idx) => {
          const text = m[idx + 1];
          if (text) tokens.push({ type, text });
        });
      } else if (rule.type === "identifier") {
        tokens.push({
          type: classifyIdentifier(m[0], source, pos + m[0].length, lang, c),
          text: m[0],
        });
      } else {
        tokens.push({ type: rule.type ?? "plain", text: m[0] });
      }
      pos += m[0].length;
      continue outer;
    }
    if (plainStart < 0) plainStart = pos;
    pos++;
  }
  flushPlain(pos);
  return tokens;
}

/** Splits a flat token list into lines, breaking tokens that span newlines. */
export function splitLines(tokens: Token[]): TokenLine[] {
  const lines: TokenLine[] = [[]];
  for (const token of tokens) {
    const parts = token.text.split("\n");
    parts.forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1].push({ type: token.type, text: part });
    });
  }
  return lines;
}

export function highlight(source: string, lang: LanguageDefinition): TokenLine[] {
  return splitLines(tokenize(source, lang));
}

import type { LexRule } from "../core/types";

/** Reusable rules shared by several C-like languages. */
export const rules = {
  whitespace: { pattern: /\s+/, type: "plain" } as LexRule,
  lineComment: (prefix: string): LexRule => ({
    pattern: new RegExp(`${escape(prefix)}[^\\n]*`),
    type: "comment",
  }),
  blockComment: { pattern: /\/\*[\s\S]*?(?:\*\/|$)/, type: "comment" } as LexRule,
  doubleQuoted: { pattern: /"(?:\\.|[^"\\\n])*"?/, type: "string" } as LexRule,
  singleQuoted: { pattern: /'(?:\\.|[^'\\\n])*'?/, type: "string" } as LexRule,
  number: {
    pattern: /(?:0[xX][\da-fA-F_']+|0[bB][01_']+|(?:\d[\d_']*\.?[\d_']*|\.\d[\d_']*)(?:[eE][+-]?\d+)?)[a-zA-Z]*/,
    type: "number",
  } as LexRule,
  identifier: { pattern: /[A-Za-z_$][\w$]*/, type: "identifier" } as LexRule,
  operator: { pattern: /[+\-*/%=<>!&|^~?:]+/, type: "operator" } as LexRule,
  punctuation: { pattern: /[{}()[\];,.]/, type: "punctuation" } as LexRule,
};

function escape(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&");
}

export const words = (list: string): string[] => list.trim().split(/\s+/);

/** Property access after `.` or `?.`, e.g. `user.name` (not method calls). */
export const propertyAccess: LexRule = {
  pattern: /(\??\.)([A-Za-z_$][\w$]*)(?![\w$]|\s*\()/,
  groups: ["punctuation", "property"],
};

export interface CFamilyOptions {
  /** Rules tried right after comments (annotations, preprocessor, raw strings...). */
  before?: LexRule[];
  /** String rules; defaults to double- and single-quoted strings. */
  strings?: LexRule[];
  operator?: RegExp;
}

/** The usual rule set of a brace language with `//` and block comments. */
export function cFamily(options: CFamilyOptions = {}): LexRule[] {
  return [
    rules.whitespace,
    rules.lineComment("//"),
    rules.blockComment,
    ...(options.before ?? []),
    ...(options.strings ?? [rules.doubleQuoted, rules.singleQuoted]),
    rules.number,
    propertyAccess,
    rules.identifier,
    { pattern: options.operator ?? /=>|->|\?\?=?|\?\.|::|\.\.\.?|[+\-*/%=<>!&|^~?:]+/, type: "operator" },
    rules.punctuation,
  ];
}

/** `@Annotation` / `@decorator(...)` → decorator. */
export const annotation: LexRule = { pattern: /@[A-Za-z_][\w.]*/, type: "decorator" };

/** Triple-quoted strings, e.g. `"""..."""`. */
export const tripleQuoted = (quote: string): LexRule => ({
  pattern: new RegExp(`${quote}{3}[\\s\\S]*?(?:${quote}{3}|$)`),
  type: "string",
});
